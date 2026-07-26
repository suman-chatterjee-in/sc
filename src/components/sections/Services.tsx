"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { fadeUp, revealViewport, staggerContainer } from "@/lib/motion";
import { SERVICES } from "@/lib/data/services";

export function Services() {
  return (
    <section id="services" className="border-border bg-bg-raised border-t py-28 lg:py-36">
      <Container className="flex flex-col gap-16">
        <SectionHeading
          eyebrow="Services"
          title="Where strategic thinking meets creative craft"
          description="Six disciplines, one standard of precision. Select a service to start a scoped conversation."
        />

        <motion.ul
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <motion.li key={service.slug} variants={fadeUp}>
                <Card className="h-full justify-between gap-8">
                  <div className="flex flex-col gap-5">
                    <span className="border-border bg-bg text-accent flex h-12 w-12 items-center justify-center rounded-sm border">
                      <Icon size={20} strokeWidth={1.5} />
                    </span>
                    <h3 className="text-text-primary text-lg font-semibold">{service.title}</h3>
                    <p className="text-text-muted text-sm leading-relaxed">{service.description}</p>
                  </div>
                  <Link
                    href={`/?service=${encodeURIComponent(service.slug)}#contact`}
                    className="magic-border border-border text-text-primary duration-base ease-editorial hover:border-accent inline-flex w-fit items-center gap-2 rounded-sm border px-4 py-2.5 text-sm font-medium transition-all hover:scale-[1.03]"
                  >
                    Enquire
                    <ArrowUpRight size={15} strokeWidth={1.5} />
                  </Link>
                </Card>
              </motion.li>
            );
          })}
        </motion.ul>
      </Container>
    </section>
  );
}
