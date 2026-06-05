"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { navLinks, siteConfig } from "@/lib/data";
import { useReservation } from "@/context/ReservationContext";
import { cn } from "@/lib/utils";
import { TopBar } from "./TopBar";

export function Header() {
  const pathname = usePathname();
  const { openReservation } = useReservation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isHome = pathname === "/";

  return (
    <header
      className={cn(
        "fixed left-0 right-0 top-0 z-50 transition-all duration-500",
        isScrolled || !isHome
          ? "bg-charcoal/95 shadow-lg backdrop-blur-md"
          : "bg-transparent",
      )}
    >
      <TopBar />
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:py-5">
        <Link href="/" className="group flex flex-col">
          <span className="font-serif text-xl tracking-[0.15em] text-white transition-colors group-hover:text-gold md:text-2xl">
            GRAND
          </span>
          <span className="text-[10px] uppercase tracking-[0.4em] text-gold">
            Restaurant
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "relative text-xs font-medium uppercase tracking-[0.15em] text-white/80 transition-colors hover:text-gold",
                pathname === link.href && "text-gold",
              )}
            >
              {link.label}
              {pathname === link.href && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute -bottom-1 left-0 right-0 h-px bg-gold"
                />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button
            onClick={openReservation}
            className="hidden border border-gold px-5 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-gold transition-all hover:bg-gold hover:text-white md:block"
          >
            Reservation
          </button>
          <button
            onClick={() => setMobileOpen(true)}
            className="text-white lg:hidden"
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-charcoal/98 lg:hidden"
          >
            <div className="flex items-center justify-between px-6 py-5">
              <Link href="/" className="flex flex-col">
                <span className="font-serif text-xl tracking-[0.15em] text-white">
                  GRAND
                </span>
                <span className="text-[10px] uppercase tracking-[0.4em] text-gold">
                  Restaurant
                </span>
              </Link>
              <button
                onClick={() => setMobileOpen(false)}
                className="text-white"
                aria-label="Close menu"
              >
                <X size={24} />
              </button>
            </div>
            <nav className="flex flex-col items-center gap-8 px-6 py-12">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Link
                    href={link.href}
                    className={cn(
                      "font-serif text-2xl text-white transition-colors hover:text-gold",
                      pathname === link.href && "text-gold",
                    )}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.08 }}
                onClick={() => {
                  setMobileOpen(false);
                  openReservation();
                }}
                className="mt-4 border border-gold px-8 py-3 text-sm uppercase tracking-[0.15em] text-gold"
              >
                Reservation
              </motion.button>
              <p className="mt-8 text-sm text-white/50">{siteConfig.phone}</p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
