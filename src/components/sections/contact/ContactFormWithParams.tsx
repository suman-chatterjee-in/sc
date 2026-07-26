"use client";

import { useSearchParams } from "next/navigation";
import { ContactForm } from "@/components/sections/contact/ContactForm";
import { SERVICES } from "@/lib/data/services";

export function ContactFormWithParams() {
  const searchParams = useSearchParams();
  const requestedService = searchParams.get("service") ?? "";
  const defaultService = SERVICES.some((service) => service.slug === requestedService)
    ? requestedService
    : "";

  return <ContactForm defaultService={defaultService} />;
}
