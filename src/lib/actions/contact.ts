"use server";

import { headers } from "next/headers";
import { contactFormSchema, type ContactFormValues } from "@/lib/validation/contact";
import { createSupabaseServiceClient } from "@/lib/supabase/server";

export type ContactActionResult = {
  status: "success" | "error";
  message: string;
  fieldErrors?: Partial<Record<keyof ContactFormValues, string>>;
};

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_SUBMISSIONS = 3;

// Rudimentary in-memory rate limit. Resets on server restart/redeploy and is
// per-instance in serverless environments — sufficient as a basic deterrent,
// not a substitute for a durable rate limiter behind heavy abuse.
const submissionLog = new Map<string, number[]>();

function isRateLimited(identifier: string): boolean {
  const now = Date.now();
  const recent = (submissionLog.get(identifier) ?? []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS
  );

  if (recent.length >= RATE_LIMIT_MAX_SUBMISSIONS) {
    submissionLog.set(identifier, recent);
    return true;
  }

  recent.push(now);
  submissionLog.set(identifier, recent);
  return false;
}

export async function submitContactForm(values: ContactFormValues): Promise<ContactActionResult> {
  // Honeypot: a real visitor never fills this hidden field. Report success
  // without writing anything, so bots get no signal their submission failed.
  if (values.company) {
    return { status: "success", message: "Thanks, your inquiry has been sent." };
  }

  const parsed = contactFormSchema.safeParse(values);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<keyof ContactFormValues, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !(key in fieldErrors)) {
        fieldErrors[key as keyof ContactFormValues] = issue.message;
      }
    }
    return { status: "error", message: "Please fix the highlighted fields.", fieldErrors };
  }

  const headerList = await headers();
  const identifier =
    headerList.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    headerList.get("x-real-ip") ??
    "unknown";

  if (isRateLimited(identifier)) {
    return {
      status: "error",
      message: "Too many submissions. Please try again in a few minutes.",
    };
  }

  try {
    const supabase = createSupabaseServiceClient();
    const { error } = await supabase.from("contacts").insert({
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone || null,
      service: parsed.data.service,
      details: parsed.data.details,
    });

    if (error) throw error;

    return {
      status: "success",
      message: "Thanks, your inquiry has been sent. I'll be in touch soon.",
    };
  } catch {
    return {
      status: "error",
      message: "Something went wrong sending your inquiry. Please try again or email directly.",
    };
  }
}
