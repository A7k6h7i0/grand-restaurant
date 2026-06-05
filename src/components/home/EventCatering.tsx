"use client";

import Image from "next/image";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { images } from "@/lib/images";

export function EventCatering() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div className="absolute inset-0">
        <Image
          src={images.catering}
          alt="Event catering"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-charcoal/80" />
      </div>
      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <AnimateOnScroll>
          <SectionTitle subtitle="Event" title="Catering" light />
          <p className="-mt-6 text-white/70 leading-relaxed">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
            quae ab illo inventore veritatis et quasi.
          </p>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
