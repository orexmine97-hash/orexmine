import type { Metadata } from "next";
import { Montserrat, Mulish } from "next/font/google";
import { PublicHeader, SiteFooter } from "./public-header";
import "./globals.css";

const mulish = Mulish({ subsets: ["latin"], variable: "--font-mulish" });
const montserrat = Montserrat({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-montserrat" });

export const metadata: Metadata = {
  title: "OREXMINE — Nigeria's Mineral Gateway",
  description: "We buy from vetted miners, verify every parcel by independent assay, then sell to approved buyers.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${mulish.variable} ${montserrat.variable}`}>
      <body>
        <PublicHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
