"use client";

import Image from "next/image";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { images } from "@/lib/images";

export function FounderQuote() {
  return (
    <section className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <AnimateOnScroll>
            <blockquote className="font-serif text-2xl leading-relaxed text-charcoal md:text-3xl lg:text-4xl">
              &ldquo;Until I discovered cooking I was never really interested in
              anything&rdquo;
            </blockquote>
            <div className="mt-8">
              <p className="text-sm uppercase tracking-[0.2em] text-gold">
                Our Founder John Phillipe
              </p>
              <p className="mt-2 font-serif text-xl text-charcoal">
                John Phillipe
              </p>
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.2}>
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={images.founder}
                alt="Chef John Phillipe"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
