"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { contactFormSchema, type ContactFormValues } from "@/lib/validation/contact";
import { submitContactForm } from "@/lib/actions/contact";
import { SERVICES } from "@/lib/data/services";
import { EASE_EDITORIAL } from "@/lib/motion";

const fieldClasses =
  "w-full rounded-sm border border-border bg-bg px-4 py-3 text-sm text-text-primary placeholder:text-text-faint transition-colors duration-base ease-editorial focus:border-accent focus:outline-none";

export function ContactForm({ defaultService = "" }: { defaultService?: string }) {
  const [submitState, setSubmitState] = useState<{
    status: "idle" | "success" | "error";
    message?: string;
  }>({ status: "idle" });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: defaultService,
      details: "",
      company: "",
    },
  });

  async function onSubmit(values: ContactFormValues) {
    setSubmitState({ status: "idle" });
    const result = await submitContactForm(values);

    if (result.status === "success") {
      setSubmitState({ status: "success", message: result.message });
      reset({ name: "", email: "", phone: "", service: "", details: "", company: "" });
    } else {
      setSubmitState({ status: "error", message: result.message });
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-text-primary text-sm font-medium">
            Name
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            aria-invalid={errors.name ? "true" : "false"}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={fieldClasses}
            {...register("name")}
          />
          {errors.name ? (
            <p id="name-error" className="text-xs text-red-400">
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-text-primary text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={fieldClasses}
            {...register("email")}
          />
          {errors.email ? (
            <p id="email-error" className="text-xs text-red-400">
              {errors.email.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="phone" className="text-text-primary text-sm font-medium">
            Phone <span className="text-text-faint">(optional)</span>
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            aria-invalid={errors.phone ? "true" : "false"}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className={fieldClasses}
            {...register("phone")}
          />
          {errors.phone ? (
            <p id="phone-error" className="text-xs text-red-400">
              {errors.phone.message}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="service" className="text-text-primary text-sm font-medium">
            Service Required
          </label>
          <select
            id="service"
            aria-invalid={errors.service ? "true" : "false"}
            aria-describedby={errors.service ? "service-error" : undefined}
            className={`${fieldClasses} appearance-none`}
            defaultValue={defaultService}
            {...register("service")}
          >
            <option value="" disabled>
              Select a service&hellip;
            </option>
            {SERVICES.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.title}
              </option>
            ))}
          </select>
          {errors.service ? (
            <p id="service-error" className="text-xs text-red-400">
              {errors.service.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="details" className="text-text-primary text-sm font-medium">
          Project Details
        </label>
        <textarea
          id="details"
          rows={5}
          aria-invalid={errors.details ? "true" : "false"}
          aria-describedby={errors.details ? "details-error" : undefined}
          className={`${fieldClasses} resize-none`}
          {...register("details")}
        />
        {errors.details ? (
          <p id="details-error" className="text-xs text-red-400">
            {errors.details.message}
          </p>
        ) : null}
      </div>

      {/* Honeypot — hidden from sighted and assistive-tech users, bots fill it. */}
      <div className="h-0 w-0 overflow-hidden opacity-0" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" type="text" tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <Button type="submit" variant="primary" disabled={isSubmitting} className="sm:w-fit">
          {isSubmitting ? (
            <>
              <Loader2 size={16} strokeWidth={1.5} className="animate-spin" />
              Sending&hellip;
            </>
          ) : (
            "Send Inquiry"
          )}
        </Button>

        <AnimatePresence mode="wait">
          {submitState.status !== "idle" ? (
            <motion.p
              key={submitState.status}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
              role="status"
              className={`flex items-center gap-2 text-sm ${
                submitState.status === "success" ? "text-accent" : "text-red-400"
              }`}
            >
              {submitState.status === "success" ? (
                <CheckCircle2 size={16} strokeWidth={1.5} />
              ) : (
                <AlertCircle size={16} strokeWidth={1.5} />
              )}
              {submitState.message}
            </motion.p>
          ) : null}
        </AnimatePresence>
      </div>
    </form>
  );
}
