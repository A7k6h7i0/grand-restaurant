import { MapPin, Phone, Clock, Mail } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ReservationCTA } from "@/components/home/ReservationCTA";
import { siteConfig, openingHours } from "@/lib/data";
import { images } from "@/lib/images";

export const metadata = {
  title: "Find Us | Grand Restaurant",
  description: "Visit Grand Restaurant in London. View our location, hours, and contact info.",
};

export default function FindUsPage() {
  return (
    <>
      <PageHero image={images.findUsHero} title="Find Us" subtitle="Visit" />
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <AnimateOnScroll>
              <SectionTitle subtitle="Our" title="Location" align="left" />
              <div className="space-y-6 -mt-6">
                <div className="flex items-start gap-4">
                  <MapPin className="mt-1 shrink-0 text-gold" size={20} />
                  <div>
                    <p className="font-medium text-charcoal">
                      {siteConfig.address}
                    </p>
                    <p className="text-charcoal/70">{siteConfig.addressLine2}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="shrink-0 text-gold" size={20} />
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="text-charcoal hover:text-gold"
                  >
                    {siteConfig.phone}
                  </a>
                </div>
                <div className="flex items-center gap-4">
                  <Mail className="shrink-0 text-gold" size={20} />
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-charcoal hover:text-gold"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>

              <div className="mt-10">
                <h4 className="mb-4 font-serif text-xl text-charcoal">
                  Opening Hours
                </h4>
                {openingHours.map((slot) => (
                  <div key={slot.title} className="mb-4">
                    <div className="flex items-center gap-2 text-gold">
                      <Clock size={14} />
                      <span className="text-sm font-semibold">{slot.title}</span>
                    </div>
                    <p className="mt-1 text-sm text-charcoal/60">{slot.days}</p>
                    <p className="text-sm font-medium">{slot.time}</p>
                  </div>
                ))}
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll delay={0.15}>
              <div className="relative aspect-[4/3] overflow-hidden bg-charcoal/10 lg:aspect-auto lg:min-h-[450px]">
                <iframe
                  title="Grand Restaurant Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2483.028742783!2d-0.127758!3d51.507351!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604b4c4c4c4c4%3A0x0!2sLondon!5e0!3m2!1sen!2suk!4v1"
                  className="absolute inset-0 h-full w-full border-0 grayscale"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>
      <ReservationCTA />
    </>
  );
}
