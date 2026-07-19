import Link from "next/link";
import { MessageCircle, Rss, PlayCircle } from "lucide-react";
import styles from "./Footer.module.css";

const COLUMNS = [
  {
    title: "Shop",
    links: ["Gaming", "Creative design", "Office & everyday", "New arrivals"],
  },
  {
    title: "Support",
    links: ["Warranty", "Shipping", "Returns", "Contact support"],
  },
  {
    title: "Company",
    links: ["About Novagear", "Careers", "Press", "Sustainability"],
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.brandCol}>
          <span className={styles.logo}>
            NOVA<span className={styles.accent}>GEAR</span>
          </span>
          <p className={styles.tagline}>
            Precision-built peripherals for players, makers, and everyone in between.
          </p>
          <div className={styles.socials}>
            <a href="#" aria-label="Community"><MessageCircle size={16} /></a>
            <a href="#" aria-label="Updates feed"><Rss size={16} /></a>
            <a href="#" aria-label="Video channel"><PlayCircle size={16} /></a>
          </div>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title} className={styles.col}>
            <h4>{col.title}</h4>
            <ul>
              {col.links.map((link) => (
                <li key={link}>
                  <Link href="/products">{link}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className={styles.bottom}>
        <span>© {new Date().getFullYear()} Novagear. All rights reserved.</span>
        <span className={styles.bottomLinks}>
          <Link href="#">Privacy</Link>
          <Link href="#">Terms</Link>
        </span>
      </div>
    </footer>
  );
}
