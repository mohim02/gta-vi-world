import type { HTMLAttributes, ReactNode } from "react";

interface GlassPanelProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  hover?: boolean;
  intensity?: "light" | "medium" | "strong";
}

const intensityClasses = {
  light: "bg-white/[0.03] backdrop-blur-sm",
  medium: "bg-slate-900/60 backdrop-blur-xl",
  strong: "bg-slate-950/80 backdrop-blur-2xl",
};

export default function GlassPanel({
  children,
  hover = false,
  intensity = "medium",
  className = "",
  ...props
}: GlassPanelProps) {
  return (
    <div
      className={[
        "rounded-2xl border border-white/10",
        "shadow-xl shadow-black/10",
        "transition-all duration-300 ease-out",
        intensityClasses[intensity],
        hover
          ? "hover:border-purple-400/30 hover:shadow-purple-500/10"
          : "",
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}
