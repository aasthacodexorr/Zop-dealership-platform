import type { Metadata, Viewport } from "next";
import { CatalogDialog } from "@/components/common/catalog-dialog";
import { ModalProvider } from "@/components/common/modal-context";
import { TourDialog } from "@/components/common/tour-dialog";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
// @ts-ignore: Next.js provides type declarations for global CSS imports.
import "./globals.css";

export const metadata: Metadata = {
  title: "ZOP Dealer | Dealership software for Canadian car dealers",
  description:
    "Manage inventory, dealership websites, leads, financing, documents and delivery with ZOP Dealer. Explore the platform or request a demo for your team.",
  icons: {
    icon: "/images/icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#070b11",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-CA">
      <body id="top">
        <ModalProvider>
          <a
            className="skip fixed z-20 bg-white top-[-200px] focus:top-[5px] focus:left-[5px] focus:p-[14px]"
            href="#main"
          >
            Skip to content
          </a>
          <Header />
          {children}
          <Footer />
          <TourDialog />
          <CatalogDialog />
        </ModalProvider>
      </body>
    </html>
  );
}
