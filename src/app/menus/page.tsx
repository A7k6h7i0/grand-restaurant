import { PageHero } from "@/components/ui/PageHero";
import { MenuCategorySection } from "@/components/menu/MenuCategorySection";
import { ReservationCTA } from "@/components/home/ReservationCTA";
import { menuCategories } from "@/lib/data";
import { images } from "@/lib/images";

export const metadata = {
  title: "Menus | Grand Restaurant",
  description: "Explore our starters, seafood, and main course menus.",
};

export default function MenusPage() {
  return (
    <>
      <PageHero image={images.menuHero} title="Menus" subtitle="Our" />
      {menuCategories.map((category, i) => (
        <MenuCategorySection
          key={category.id}
          category={category}
          dark={i % 2 === 1}
        />
      ))}
      <ReservationCTA />
    </>
  );
}
