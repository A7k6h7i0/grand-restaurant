import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "outline" | "ghost";
  children: ReactNode;
};

export function Button({
  variant = "primary",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center px-8 py-3 text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300",
        variant === "primary" &&
          "bg-gold text-white hover:bg-gold-dark hover:shadow-lg",
        variant === "outline" &&
          "border border-gold bg-transparent text-gold hover:bg-gold hover:text-white",
        variant === "ghost" &&
          "bg-transparent text-white hover:text-gold",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
