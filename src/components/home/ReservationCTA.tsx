"use client";

import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { siteConfig } from "@/lib/data";
import { useReservation } from "@/context/ReservationContext";
import { Button } from "@/components/ui/Button";

export function ReservationCTA() {
  const { openReservation } = useReservation();

  return (
    <section className="bg-charcoal py-20 text-center text-white md:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <AnimateOnScroll>
          <Button onClick={openReservation} className="mb-6">
            Make an Online Reservation
          </Button>
          <p className="font-serif text-xl md:text-2xl">
            or call us {siteConfig.phoneDisplay}
          </p>
          <p className="mt-6 text-sm text-white/50">
            Dolor church-key veniam, fap Bushwick mumblecore irure Vice
            consectetur 3 wolf moon sapiente literally quinoa.
          </p>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
