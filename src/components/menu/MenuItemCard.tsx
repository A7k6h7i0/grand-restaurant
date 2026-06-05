"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import type { MenuItem } from "@/lib/data";
import { nutritionInfo } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { cn } from "@/lib/utils";

type MenuItemCardProps = {
  item: MenuItem;
  index?: number;
};

export function MenuItemCard({ item, index = 0 }: MenuItemCardProps) {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group relative"
      onMouseEnter={() => setShowInfo(true)}
      onMouseLeave={() => setShowInfo(false)}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        {item.badge && (
          <span
            className={cn(
              "absolute left-3 top-3 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white",
              item.badge === "Healthy" && "bg-green-600",
              item.badge === "New" && "bg-gold",
              item.badge === "Recommended" && "bg-charcoal",
            )}
          >
            {item.badge}
          </span>
        )}
        <motion.div
          initial={false}
          animate={{ opacity: showInfo ? 1 : 0 }}
          className="absolute inset-0 flex items-center justify-center bg-black/70 p-4"
        >
          <div className="text-center text-white">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gold">
              Menu Information
            </p>
            <ul className="space-y-1 text-xs">
              <li>Calories {nutritionInfo.calories}</li>
              <li>Total Fat {nutritionInfo.totalFat}</li>
              <li>Cholesterol {nutritionInfo.cholesterol}</li>
              <li>Sodium {nutritionInfo.sodium}</li>
              <li>Total Carbohydrates {nutritionInfo.totalCarbohydrates}</li>
              <li>Protein {nutritionInfo.protein}</li>
            </ul>
            <p className="mt-2 text-[10px] text-white/60">
              * 2,000 calories a day is used for general nutrition advice, but
              calorie needs vary.
            </p>
          </div>
        </motion.div>
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h4 className="font-serif text-lg text-charcoal transition-colors group-hover:text-gold md:text-xl">
            {item.name}
          </h4>
          <p className="mt-1 text-sm text-charcoal/50">{item.ingredients}</p>
        </div>
        <span className="shrink-0 font-serif text-lg text-gold md:text-xl">
          {formatPrice(item.price)}
        </span>
      </div>
    </motion.div>
  );
}
