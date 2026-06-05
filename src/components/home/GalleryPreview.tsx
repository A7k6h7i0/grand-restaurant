"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { images } from "@/lib/images";

export function GalleryPreview() {
  return (
    <section className="bg-charcoal py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle subtitle="Our" title="Gallery" light />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {images.gallery.slice(0, 8).map((src, i) => (
            <motion.div
              key={src}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className={`group relative overflow-hidden ${
                i === 0 || i === 5 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"
              }`}
            >
              <Image
                src={src}
                alt={`Gallery image ${i + 1}`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/30" />
            </motion.div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/gallery"
            className="inline-block border border-gold px-8 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold transition-all hover:bg-gold hover:text-white"
          >
            View Full Gallery
          </Link>
        </div>
      </div>
    </section>
  );
}
