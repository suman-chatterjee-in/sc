"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionGrid } from "@/components/ui/SectionGrid";
import { fadeUp, staggerContainer } from "@/lib/motion";

const DISCIPLINES = [
  "Business Consultant",
  "Career Strategist",
  "Professional Resume Writer",
  "Graphic & Logo Designer",
  "Web Designer",
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex items-center overflow-hidden pt-32 pb-24"
    >
      <SectionGrid fadeTop={false} />

      <div
        aria-hidden="true"
        className="bg-accent/[0.12] pointer-events-none absolute -top-40 right-[-10%] h-[560px] w-[560px] rounded-full blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="bg-accent/[0.06] pointer-events-none absolute bottom-[-20%] left-[-10%] h-[420px] w-[420px] rounded-full blur-[140px]"
      />

      <Container className="grid gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-8"
        >
          <motion.p variants={fadeUp} className="text-text-muted text-base">
            👋 Hi there, I&rsquo;m Suman
          </motion.p>

          <motion.span
            variants={fadeUp}
            className="text-accent text-xs font-medium tracking-[0.32em] uppercase"
          >
            Multidisciplinary Professional
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="text-text-primary text-4xl leading-[1.08] font-semibold text-balance sm:text-5xl lg:text-6xl"
          >
            Strategic Solutions. Building Careers. Creating Brands.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-text-muted max-w-xl text-base leading-relaxed"
          >
            {DISCIPLINES.join(" | ")}.
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="text-text-muted max-w-xl text-base leading-relaxed"
          >
            I combine sharp business strategy, career development expertise, and creative digital
            design to help businesses grow, professionals reach their career goals, and brands build
            a compelling online presence.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-2 flex flex-wrap items-center gap-4">
            <MagneticButton>
              <Button href="#contact" variant="primary">
                Let&rsquo;s Connect
                <ArrowRight size={16} strokeWidth={1.5} />
              </Button>
            </MagneticButton>
            <Button href="#portfolio" variant="secondary">
              View My Work
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="relative mx-auto aspect-[735/1406] w-[56%] max-w-[240px] sm:w-[42%] sm:max-w-[300px] lg:hidden"
        >
          <div
            aria-hidden="true"
            className="bg-accent/25 absolute top-[8%] right-[4%] h-[58%] w-[70%] rotate-6 rounded-[60%_40%_55%_45%/45%_55%_40%_60%] blur-2xl"
          />
          <Image
            src="/images/suman-portrait.png"
            alt="Portrait of Suman"
            fill
            priority
            sizes="(min-width: 640px) 300px, 56vw"
            className="relative object-contain object-bottom"
          />
        </motion.div>
      </Container>

      {/* Desktop portrait, anchored to a Container-width box (not the raw
          viewport) so it scales in lockstep with the text column instead of
          growing past it on very wide or heavily zoomed-out viewports. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
        <Container className="relative h-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="absolute right-0 bottom-0 aspect-[735/1406] w-[30%]"
          >
            <div
              aria-hidden="true"
              className="bg-accent/25 absolute top-[8%] right-[4%] h-[58%] w-[70%] rotate-6 rounded-[60%_40%_55%_45%/45%_55%_40%_60%] blur-2xl"
            />
            <Image
              src="/images/suman-portrait.png"
              alt=""
              fill
              sizes="34vw"
              className="relative object-contain object-bottom"
            />
          </motion.div>
        </Container>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="text-text-faint duration-base ease-editorial hover:text-accent absolute bottom-10 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 transition-colors sm:flex"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <ArrowDown size={16} strokeWidth={1.5} />
      </motion.a>
    </section>
  );
}
