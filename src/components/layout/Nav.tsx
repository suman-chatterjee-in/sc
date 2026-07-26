"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Button } from "@/components/ui/Button";
import { EASE_EDITORIAL } from "@/lib/motion";
import { NAV_LINKS, SECTION_IDS } from "@/lib/data/nav";
import { useActiveSection } from "@/lib/hooks/useActiveSection";

export function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const activeId = useActiveSection(SECTION_IDS);

  return (
    <header className="border-border bg-bg/70 fixed inset-x-0 top-0 z-40 border-b backdrop-blur-md">
      <Container className="flex h-20 items-center justify-between">
        <a
          href="#home"
          className="font-display text-text-primary text-lg font-semibold tracking-tight"
        >
          Suman<span className="text-accent">.</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "true" : undefined}
                className={`duration-base ease-editorial hover:text-text-primary relative py-1 text-sm font-medium transition-colors ${
                  isActive ? "text-text-primary" : "text-text-muted"
                }`}
              >
                {link.label}
                <span
                  className={`bg-accent duration-base ease-editorial absolute -bottom-1 left-0 h-px transition-all ${
                    isActive ? "w-full" : "w-0"
                  }`}
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <MagneticButton>
            <Button href="#contact" variant="primary">
              Let&rsquo;s Connect
            </Button>
          </MagneticButton>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="magic-border border-border text-text-primary flex h-10 w-10 items-center justify-center rounded-sm border md:hidden"
        >
          {isMenuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
        </button>
      </Container>

      <AnimatePresence>
        {isMenuOpen ? (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
            className="border-border bg-bg/95 overflow-hidden border-t backdrop-blur-md md:hidden"
          >
            <Container className="flex flex-col gap-1 py-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-text-muted duration-base ease-editorial hover:text-text-primary rounded-sm px-2 py-3 text-base font-medium transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-3">
                <Button
                  href="#contact"
                  variant="primary"
                  className="w-full"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Let&rsquo;s Connect
                </Button>
              </div>
            </Container>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
