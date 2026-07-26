import { Suspense } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactFormWithParams } from "@/components/sections/contact/ContactFormWithParams";
import { ContactForm } from "@/components/sections/contact/ContactForm";
import { ContactInfo } from "@/components/sections/contact/ContactInfo";
import { SectionGrid } from "@/components/ui/SectionGrid";

export function Contact() {
  return (
    <section id="contact" className="border-border relative isolate border-t py-28 lg:py-36">
      <SectionGrid />
      <Container className="flex flex-col gap-16">
        <SectionHeading
          eyebrow="Contact"
          title="Start a conversation about your next project"
          description="Share a few details and I'll follow up to scope the work, whether that's a career pivot, a business strategy session, or a full brand refresh."
        />

        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div className="border-border bg-surface shadow-elevate rounded-md border p-8 sm:p-10">
            <Suspense fallback={<ContactForm />}>
              <ContactFormWithParams />
            </Suspense>
          </div>
          <ContactInfo />
        </div>
      </Container>
    </section>
  );
}
