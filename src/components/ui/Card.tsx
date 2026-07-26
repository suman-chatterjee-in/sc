"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { hoverLift } from "@/lib/motion";

type CardProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "li";
  padded?: boolean;
};

function cardClasses(padded: boolean, className: string) {
  return `magic-border group relative flex flex-col rounded-md border border-border bg-surface shadow-elevate transition-colors duration-base ease-editorial hover:border-border-strong ${padded ? "p-8" : ""} ${className}`;
}

export function Card({ children, className = "", as = "div", padded = true }: CardProps) {
  const classes = cardClasses(padded, className);

  if (as === "article") {
    return (
      <motion.article whileHover={hoverLift} className={classes}>
        {children}
      </motion.article>
    );
  }

  if (as === "li") {
    return (
      <motion.li whileHover={hoverLift} className={classes}>
        {children}
      </motion.li>
    );
  }

  return (
    <motion.div whileHover={hoverLift} className={classes}>
      {children}
    </motion.div>
  );
}
