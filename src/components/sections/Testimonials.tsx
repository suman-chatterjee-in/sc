"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { StarRating } from "@/components/ui/StarRating";
import { fadeUp, revealViewport, staggerContainer } from "@/lib/motion";
import { TESTIMONIALS } from "@/lib/data/testimonials";

export function Testimonials() {
  return (
    <section id="testimonials" className="border-border bg-bg-raised border-t py-28 lg:py-36">
      <Container className="flex flex-col gap-14">
        <SectionHeading
          eyebrow="Testimonials"
          title="Trusted across business, career, and creative work"
          description="Feedback spanning business advisory, career coaching, resume writing, branding, and web design."
        />

        <motion.ul
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {TESTIMONIALS.map((testimonial) => (
            <motion.li key={testimonial.name} variants={fadeUp}>
              <Card className="h-full justify-between gap-8">
                <div className="flex flex-col gap-5">
                  <Quote size={22} strokeWidth={1.5} className="text-accent" />
                  <p className="text-text-muted text-sm leading-relaxed">
                    &ldquo;{testimonial.review}&rdquo;
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="border-border-strong bg-bg text-accent flex h-11 w-11 shrink-0 items-center justify-center rounded-full border text-sm font-semibold">
                    {testimonial.initials}
                  </span>
                  <div className="flex flex-col gap-1">
                    <span className="text-text-primary text-sm font-semibold">
                      {testimonial.name}
                    </span>
                    <span className="text-text-muted text-xs">{testimonial.designation}</span>
                    <StarRating rating={testimonial.rating} />
                  </div>
                </div>
              </Card>
            </motion.li>
          ))}
        </motion.ul>
      </Container>
    </section>
  );
}
