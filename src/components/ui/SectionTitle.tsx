"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type SectionTitleProps = {
  subtitle?: string;
  title: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
};

export function SectionTitle({
  subtitle,
  title,
  align = "center",
  light = false,
  className,
}: SectionTitleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={cn(
        "mb-12",
        align === "center" ? "text-center" : "text-left",
        className,
      )}
    >
      {subtitle && (
        <span
          className={cn(
            "mb-2 block font-serif text-2xl italic md:text-3xl",
            light ? "text-gold" : "text-gold",
          )}
        >
          {subtitle}
        </span>
      )}
      <h2
        className={cn(
          "font-serif text-4xl font-normal tracking-wide md:text-5xl lg:text-6xl",
          light ? "text-white" : "text-charcoal",
        )}
      >
        {title}
      </h2>
    </motion.div>
  );
}
