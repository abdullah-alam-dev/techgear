import type { Metadata } from "next";
import "./globals.css";
import SiteRail from "@/components/SiteRail/SiteRail";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import styles from "./shell.module.css";

export const metadata: Metadata = {
  title: "Novagear — Precision Gear for Players & Makers",
  description:
    "Novagear builds precision mice, keyboards, headsets and creative tools for players, makers, and everyday work.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SiteRail />
        <div className={styles.shell}>
          <Header />
          <main className={styles.main}>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
