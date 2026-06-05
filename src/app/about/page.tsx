import Image from "next/image";
import { PageHero } from "@/components/ui/PageHero";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ReservationCTA } from "@/components/home/ReservationCTA";
import { images } from "@/lib/images";

export const metadata = {
  title: "About Us | Grand Restaurant",
  description: "Discover the story behind Grand Restaurant and meet our founder.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero image={images.aboutHero} title="About Us" subtitle="Know" />
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <AnimateOnScroll>
              <SectionTitle subtitle="Our" title="Story" align="left" />
              <p className="-mt-6 text-charcoal/70 leading-relaxed">
                Lorem ipsum dosectetur adipisicing elit, sed do.Lorem ipsum dolor
                sit amet, consectetur Nulla fringilla purus at leo dignissim
                congue. Mauris elementum accumsan leo vel tempor. Sit amet cursus
                nisl aliquam. Aliquam et elit eu nunc rhoncus viverra quis at
                felis.
              </p>
              <p className="mt-4 text-charcoal/70 leading-relaxed">
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
                quae ab illo inventore veritatis et quasi architecto beatae vitae
                dicta sunt explicabo.
              </p>
            </AnimateOnScroll>
            <AnimateOnScroll delay={0.15}>
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={images.ourStory}
                  alt="Restaurant dining area"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <AnimateOnScroll>
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={images.founder}
                  alt="John Phillipe - Founder"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </AnimateOnScroll>
            <AnimateOnScroll delay={0.15}>
              <SectionTitle subtitle="Meet" title="Our Founder" align="left" />
              <h3 className="-mt-4 font-serif text-2xl text-charcoal">
                John Phillipe
              </h3>
              <p className="mt-4 text-charcoal/70 leading-relaxed">
                Until I discovered cooking I was never really interested in
                anything. What started as a passion in a small kitchen has grown
                into Grand Restaurant — a place where every dish tells a story
                of dedication, quality, and love for food.
              </p>
              <p className="mt-4 text-charcoal/70 leading-relaxed">
                With over three decades of culinary experience, John has crafted
                a dining experience that blends traditional techniques with modern
                innovation, earning Grand Restaurant its reputation for excellence.
              </p>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      <section className="bg-charcoal py-20 text-center text-white md:py-28">
        <div className="mx-auto max-w-3xl px-6">
          <AnimateOnScroll>
            <SectionTitle
              subtitle="Making The Delicious Premium Food since"
              title="• 1990 •"
              light
            />
            <p className="-mt-6 text-white/60 leading-relaxed">
              For over three decades, Grand Restaurant has been serving
              exceptional cuisine in an atmosphere of warmth and elegance. Our
              commitment to quality ingredients and masterful preparation remains
              unchanged.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      <ReservationCTA />
    </>
  );
}
