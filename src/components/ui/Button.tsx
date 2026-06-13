import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const variantClasses = {
  primary: "bg-gold-verified text-bg-void hover:bg-gold-verified/90 active:bg-gold-verified/80 shadow-[0_0_24px_rgba(232,184,84,0.15)] hover:shadow-[0_0_32px_rgba(232,184,84,0.25)]",
  secondary:
    "bg-transparent border border-gold-verified text-gold-verified hover:bg-gold-verified/10 active:bg-gold-verified/20",
  ghost:
    "bg-transparent text-muted hover:text-text-primary hover:bg-bg-surface active:bg-bg-surface-2",
};

const sizeClasses = {
  sm: "px-4 py-2 text-xs tracking-ultra-wide",
  md: "px-6 py-3 text-sm tracking-ultra-wide",
  lg: "px-8 py-4 text-base tracking-ultra-wide",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center font-mono uppercase rounded-md transition-all duration-300 cursor-pointer",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
