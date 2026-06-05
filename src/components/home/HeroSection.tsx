"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { images } from "@/lib/images";
import { siteConfig } from "@/lib/data";
import { useReservation } from "@/context/ReservationContext";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { openReservation } = useReservation();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <motion.div style={{ y }} className="absolute inset-0">
        <Image
          src={images.hero}
          alt="Grand Restaurant interior"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 px-6 text-center text-white"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <span className="mb-2 block font-serif text-2xl italic text-gold md:text-3xl lg:text-4xl">
            Welcome to
          </span>
          <h1 className="font-serif text-6xl font-normal tracking-wide md:text-7xl lg:text-8xl xl:text-9xl">
            Grand
          </h1>
          <h1 className="mt-1 font-serif text-6xl font-normal tracking-wide md:text-7xl lg:text-8xl xl:text-9xl">
            Restaurant
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-10"
        >
          <p className="mb-6 font-serif text-lg md:text-xl">
            Book Online Or Call ({siteConfig.phone})
          </p>
          <Button onClick={openReservation}>Make a Reservation</Button>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-white/50 p-1"
        >
          <div className="h-2 w-1 rounded-full bg-white/80" />
        </motion.div>
      </motion.div>
    </section>
  );
}
