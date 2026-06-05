"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useReservation } from "@/context/ReservationContext";
import { Button } from "@/components/ui/Button";

const seatOptions = Array.from({ length: 19 }, (_, i) => i + 1);

export function ReservationModal() {
  const { isOpen, closeReservation } = useReservation();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-end justify-center bg-black/60 p-4 sm:items-center"
          onClick={closeReservation}
        >
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 60 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg bg-white p-8 shadow-2xl"
          >
            <button
              onClick={closeReservation}
              className="absolute right-4 top-4 text-charcoal/50 transition-colors hover:text-charcoal"
              aria-label="Close reservation form"
            >
              <X size={20} />
            </button>

            <h3 className="mb-8 font-serif text-3xl text-charcoal">
              TableBooking
            </h3>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                closeReservation();
              }}
              className="space-y-5"
            >
              <div>
                <label className="mb-1.5 block text-xs uppercase tracking-wider text-charcoal/60">
                  Name*
                </label>
                <input
                  required
                  type="text"
                  className="w-full border border-charcoal/20 px-4 py-3 text-sm outline-none transition-colors focus:border-gold"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs uppercase tracking-wider text-charcoal/60">
                  Email*
                </label>
                <input
                  required
                  type="email"
                  className="w-full border border-charcoal/20 px-4 py-3 text-sm outline-none transition-colors focus:border-gold"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs uppercase tracking-wider text-charcoal/60">
                  Phone*
                </label>
                <input
                  required
                  type="tel"
                  className="w-full border border-charcoal/20 px-4 py-3 text-sm outline-none transition-colors focus:border-gold"
                  placeholder="Your phone number"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-wider text-charcoal/60">
                    Date*
                  </label>
                  <input
                    required
                    type="date"
                    className="w-full border border-charcoal/20 px-4 py-3 text-sm outline-none transition-colors focus:border-gold"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs uppercase tracking-wider text-charcoal/60">
                    Time*
                  </label>
                  <input
                    required
                    type="time"
                    className="w-full border border-charcoal/20 px-4 py-3 text-sm outline-none transition-colors focus:border-gold"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs uppercase tracking-wider text-charcoal/60">
                  Seats*
                </label>
                <select
                  required
                  className="w-full border border-charcoal/20 px-4 py-3 text-sm outline-none transition-colors focus:border-gold"
                  defaultValue="2"
                >
                  {seatOptions.map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "person" : "people"}
                    </option>
                  ))}
                  <option value="20+">20+ people</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs uppercase tracking-wider text-charcoal/60">
                  Special Requests
                </label>
                <textarea
                  rows={3}
                  className="w-full resize-none border border-charcoal/20 px-4 py-3 text-sm outline-none transition-colors focus:border-gold"
                  placeholder="Any special requests..."
                />
              </div>
              <Button type="submit" className="w-full">
                Book Table
              </Button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
