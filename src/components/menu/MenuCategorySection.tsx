"use client";

import type { MenuCategory } from "@/lib/data";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { MenuItemCard } from "./MenuItemCard";

type MenuCategorySectionProps = {
  category: MenuCategory;
  dark?: boolean;
};

export function MenuCategorySection({
  category,
  dark = false,
}: MenuCategorySectionProps) {
  return (
    <section
      className={dark ? "bg-charcoal py-20 md:py-28" : "bg-cream py-20 md:py-28"}
    >
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle
          title={category.title}
          light={dark}
        />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {category.items.map((item, i) => (
            <MenuItemCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
