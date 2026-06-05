"use client";

import { MapPin, Phone, Clock } from "lucide-react";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { siteConfig, openingHours } from "@/lib/data";
import { useReservation } from "@/context/ReservationContext";
import { Button } from "@/components/ui/Button";

export function ContactSection() {
  const { openReservation } = useReservation();

  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-3">
          <AnimateOnScroll>
            <SectionTitle subtitle="Branch" title="London" align="left" />
            <div className="flex items-start gap-3 text-charcoal/70">
              <MapPin size={18} className="mt-1 shrink-0 text-gold" />
              <div>
                <p>{siteConfig.address}</p>
                <p>{siteConfig.addressLine2}</p>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="mt-3 flex items-center gap-2 text-gold hover:underline"
                >
                  <Phone size={14} />
                  {siteConfig.phone}
                </a>
              </div>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={0.1}>
            <SectionTitle subtitle="" title="Contact" align="left" />
            <div className="text-charcoal/70">
              <p>
                {siteConfig.address}
                {siteConfig.addressLine2}
              </p>
              <p className="mt-3">
                Tel:{" "}
                <a href={`tel:${siteConfig.phone}`} className="text-gold">
                  {siteConfig.phone}
                </a>
              </p>
              <Button
                onClick={openReservation}
                className="mt-6"
                variant="outline"
              >
                Book a Table
              </Button>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={0.2}>
            <SectionTitle subtitle="" title="Opening Hours" align="left" />
            <div className="space-y-6">
              {openingHours.map((slot) => (
                <div key={slot.title}>
                  <div className="flex items-center gap-2 text-gold">
                    <Clock size={14} />
                    <h5 className="text-sm font-semibold">{slot.title}</h5>
                  </div>
                  <p className="mt-1 text-sm text-charcoal/60">{slot.days}</p>
                  <p className="text-sm font-medium text-charcoal">
                    {slot.time}
                  </p>
                </div>
              ))}
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
