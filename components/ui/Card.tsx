import type { HTMLAttributes, ReactNode } from "react";

type CardVariant = "default" | "glass" | "neon";
type CardPadding = "none" | "sm" | "md" | "lg";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padding?: CardPadding;
  hover?: boolean;
  children: ReactNode;
}

const variantClasses: Record<CardVariant, string> = {
  default:
    "border border-slate-700/70 bg-slate-900",
  glass:
    "border border-white/10 bg-slate-900/60 backdrop-blur-xl shadow-xl shadow-black/10",
  neon:
    "border border-purple-500/40 bg-slate-900/80 shadow-lg shadow-purple-500/10",
};

const paddingClasses: Record<CardPadding, string> = {
  none: "p-0",
  sm: "p-3",
  md: "p-5",
  lg: "p-7",
};

export default function Card({
  variant = "default",
  padding = "md",
  hover = false,
  children,
  className = "",
  ...props
}: CardProps) {
  return (
    <div
      className={[
        "rounded-2xl",
        "transition-all duration-300 ease-out",
        variantClasses[variant],
        paddingClasses[padding],
        hover
          ? "hover:-translate-y-1 hover:border-purple-400/50 hover:shadow-xl hover:shadow-purple-500/10"
          : "",
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}
