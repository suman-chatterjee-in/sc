"use client";

import { motion } from "framer-motion";
import type { ReactNode, MouseEventHandler } from "react";
import { hoverLift, tapPress } from "@/lib/motion";

type ButtonVariant = "primary" | "secondary" | "ghost";

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-accent text-bg border border-accent hover:bg-accent-hover hover:border-accent-hover",
  secondary: "bg-transparent text-text-primary border border-border-strong hover:border-accent",
  ghost: "bg-transparent text-text-primary border border-transparent hover:border-border",
};

type CommonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
};

type ButtonAsButton = CommonProps & {
  href?: undefined;
  type?: "button" | "submit" | "reset";
  onClick?: MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
};

type ButtonAsLink = CommonProps & {
  href: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const { children, variant = "primary", className = "" } = props;

  const base = `magic-border relative inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3.5 text-sm font-medium tracking-wide transition-colors duration-base ease-editorial disabled:pointer-events-none disabled:opacity-40 ${variantClasses[variant]} ${className}`;

  if ("href" in props && props.href) {
    return (
      <motion.a
        href={props.href}
        onClick={props.onClick}
        whileHover={hoverLift}
        whileTap={tapPress}
        className={base}
      >
        {children}
      </motion.a>
    );
  }

  const buttonProps = props as ButtonAsButton;

  return (
    <motion.button
      type={buttonProps.type ?? "button"}
      onClick={buttonProps.onClick}
      disabled={buttonProps.disabled}
      whileHover={buttonProps.disabled ? undefined : hoverLift}
      whileTap={buttonProps.disabled ? undefined : tapPress}
      className={base}
    >
      {children}
    </motion.button>
  );
}
