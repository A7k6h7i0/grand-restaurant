import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ReservationModal } from "@/components/layout/ReservationModal";
import { DemoSwitcher } from "@/components/layout/DemoSwitcher";
import { ReservationProvider } from "@/context/ReservationContext";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Grand Restaurant | Premium Dining Experience",
  description:
    "Grand Restaurant - Making delicious premium food since 1990. Book your table online or explore our menus, gallery, and blog.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${lato.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        <ReservationProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <ReservationModal />
          <DemoSwitcher />
        </ReservationProvider>
      </body>
    </html>
  );
}
