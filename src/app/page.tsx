import { HeroSection } from "@/components/home/HeroSection";
import { FounderQuote } from "@/components/home/FounderQuote";
import { OurStory } from "@/components/home/OurStory";
import { EventCatering } from "@/components/home/EventCatering";
import { MenuCategorySection } from "@/components/menu/MenuCategorySection";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { BlogPreview } from "@/components/home/BlogPreview";
import { ContactSection } from "@/components/home/ContactSection";
import { ReservationCTA } from "@/components/home/ReservationCTA";
import { menuCategories } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FounderQuote />
      <OurStory />
      <EventCatering />
      {menuCategories.map((category, i) => (
        <MenuCategorySection
          key={category.id}
          category={category}
          dark={i % 2 === 1}
        />
      ))}
      <GalleryPreview />
      <BlogPreview />
      <ContactSection />
      <ReservationCTA />
    </>
  );
}
