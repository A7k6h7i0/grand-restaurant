"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Grid3X3, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { demoSites } from "@/lib/data";
import { images } from "@/lib/images";

export function DemoSwitcher() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gold text-white shadow-xl transition-transform hover:scale-105"
        aria-label="View demo sites"
      >
        <Grid3X3 size={22} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70 p-4"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85vh] w-full max-w-4xl overflow-y-auto bg-white p-8"
            >
              <button
                onClick={() => setIsOpen(false)}
                className="absolute right-4 top-4 text-charcoal/50 hover:text-charcoal"
                aria-label="Close demo switcher"
              >
                <X size={20} />
              </button>

              <h5 className="mb-2 text-center font-serif text-2xl text-charcoal">
                Ready to use Demos
              </h5>
              <p className="mb-8 text-center text-sm text-charcoal/60">
                Here are example of predefined demo sites that can be imported
                within one click.
              </p>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                {demoSites.map((demo, i) => (
                  <motion.div
                    key={demo.name}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03 }}
                    className="group cursor-pointer overflow-hidden"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={images.demos[i % images.demos.length]}
                        alt={demo.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        sizes="200px"
                      />
                      <div className="absolute inset-0 bg-black/30 transition-colors group-hover:bg-black/10" />
                      {demo.tag && (
                        <span className="absolute left-2 top-2 bg-gold px-2 py-0.5 text-[10px] font-semibold uppercase text-white">
                          {demo.tag}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-center text-xs font-medium text-charcoal group-hover:text-gold">
                      {demo.name}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
