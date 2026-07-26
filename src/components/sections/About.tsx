"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { fadeUp, revealViewport, staggerContainer } from "@/lib/motion";
import { PRINCIPLES, SKILL_GROUPS } from "@/lib/data/about";

export function About() {
  return (
    <section id="about" className="border-border border-t py-28 lg:py-36">
      <Container className="flex flex-col gap-16">
        <SectionHeading
          eyebrow="About"
          title="A cross-disciplinary approach to solving problems"
          description="Philosophy and execution principles that carry across every engagement, from strategy to creative execution."
        />

        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <motion.ul
            variants={staggerContainer(0.08)}
            initial="hidden"
            whileInView="visible"
            viewport={revealViewport}
            className="divide-border border-border flex flex-col divide-y border-y"
          >
            {PRINCIPLES.map((principle) => {
              const Icon = principle.icon;
              return (
                <motion.li key={principle.title} variants={fadeUp} className="flex gap-5 py-6">
                  <span className="border-border bg-surface text-accent mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border">
                    <Icon size={18} strokeWidth={1.5} />
                  </span>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-text-primary text-base font-semibold">{principle.title}</h3>
                    <p className="text-text-muted text-sm leading-relaxed">
                      {principle.description}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </motion.ul>

          <motion.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={revealViewport}
            className="flex flex-col gap-10"
          >
            {SKILL_GROUPS.map((group) => (
              <motion.div key={group.category} variants={fadeUp} className="flex flex-col gap-4">
                <h3 className="text-accent text-xs font-medium tracking-[0.28em] uppercase">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {group.skills.map((skill) => (
                    <Tag key={skill}>{skill}</Tag>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
