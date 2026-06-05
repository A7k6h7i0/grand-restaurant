import Link from "next/link";
import { MapPin } from "lucide-react";
import { siteConfig } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-charcoal text-white/70">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <h4 className="mb-6 font-serif text-lg text-white">Overview</h4>
            <p className="text-sm leading-relaxed">
              Dolor church-key veniam, fap Bushwick mumblecore irure Vice
              consectetur 3 wolf moon sapiente literally quinoa.
            </p>
          </div>
          <div>
            <h4 className="mb-6 font-serif text-lg text-white">Resources</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="#" className="transition-colors hover:text-gold">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="#" className="transition-colors hover:text-gold">
                  Terms of use
                </Link>
              </li>
              <li>
                <Link href="#" className="transition-colors hover:text-gold">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-6 font-serif text-lg text-white">Contact Info</h4>
            <h5 className="mb-3 text-xs uppercase tracking-wider text-gold">
              Location
            </h5>
            <p className="flex items-start gap-2 text-sm">
              <MapPin size={14} className="mt-0.5 shrink-0 text-gold" />
              <span>
                {siteConfig.address}, {siteConfig.addressLine2}
              </span>
            </p>
            <p className="mt-4 text-sm">
              Tel:{" "}
              <a href={`tel:${siteConfig.phone}`} className="hover:text-gold">
                {siteConfig.phone}
              </a>
            </p>
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-8 text-center text-xs">
          © Copyright Grand Restaurant Theme Demo - Theme by ThemeGoods
        </div>
      </div>
    </footer>
  );
}
