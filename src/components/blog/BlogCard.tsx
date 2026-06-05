"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

type BlogCardProps = {
  title: string;
  excerpt: string;
  day: string;
  month: string;
  image: string;
  slug: string;
  index?: number;
};

export function BlogCard({
  title,
  excerpt,
  day,
  month,
  image,
  slug,
  index = 0,
}: BlogCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <Link href={`/blog/${slug}`}>
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute left-4 top-4 flex h-16 w-16 flex-col items-center justify-center bg-gold text-white">
            <span className="text-xl font-bold leading-none">{day}</span>
            <span className="text-[10px] uppercase tracking-wider">{month}</span>
          </div>
        </div>
        <h3 className="mt-5 font-serif text-xl text-charcoal transition-colors group-hover:text-gold md:text-2xl">
          {title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-charcoal/60">
          {excerpt}
        </p>
      </Link>
    </motion.article>
  );
}
