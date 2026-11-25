import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "gold" | "ghost";
type Size = "md" | "lg";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "bg-emerald-500 text-white shadow-[0_10px_30px_-10px_rgb(16_185_129/0.7)] hover:bg-emerald-600 hover:-translate-y-0.5",
  secondary:
    "border border-navy-900/15 bg-white text-navy-900 hover:border-emerald-500 hover:text-emerald-700 hover:-translate-y-0.5",
  gold:
    "bg-gradient-to-r from-gold-400 to-gold-500 text-navy-950 shadow-[0_10px_30px_-10px_rgb(212_167_58/0.7)] hover:-translate-y-0.5 hover:from-gold-300 hover:to-gold-400",
  ghost:
    "border border-white/20 bg-white/5 text-white backdrop-blur hover:bg-white/10 hover:border-white/40",
};

const sizes: Record<Size, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", className = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${className}`;
}

export function ButtonLink({
  href,
  variant,
  size,
  className,
  children,
  ...rest
}: CommonProps & Omit<ComponentProps<typeof Link>, "className" | "children">) {
  return (
    <Link href={href} className={buttonClass(variant, size, className)} {...rest}>
      {children}
    </Link>
  );
}

export function Button({
  variant,
  size,
  className,
  children,
  ...rest
}: CommonProps & Omit<ComponentProps<"button">, "className" | "children">) {
  return (
    <button className={buttonClass(variant, size, className)} {...rest}>
      {children}
    </button>
  );
}
