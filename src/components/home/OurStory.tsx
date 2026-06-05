"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { images } from "@/lib/images";

export function OurStory() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <AnimateOnScroll>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={images.ourStory}
                alt="Our restaurant story"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.15}>
            <SectionTitle subtitle="Discover" title="Our Story" align="left" />
            <p className="-mt-6 text-charcoal/70 leading-relaxed">
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem
              accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
              quae ab illo inventore veritatis et quasi architecto beatae vitae
              dicta sunt explicabo.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-block border-b border-gold pb-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold transition-colors hover:text-gold-dark"
            >
              Read More
            </Link>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
