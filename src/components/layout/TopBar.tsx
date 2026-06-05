"use client";

import { MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/lib/data";

export function TopBar() {
  return (
    <div className="hidden border-b border-white/10 bg-charcoal text-xs text-white/70 lg:block">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2.5">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-2">
            <MapPin size={12} className="text-gold" />
            {siteConfig.address}, {siteConfig.addressLine2}
          </span>
          <span className="flex items-center gap-2">
            <Phone size={12} className="text-gold" />
            {siteConfig.phoneDisplay}
          </span>
        </div>
      </div>
    </div>
  );
}
