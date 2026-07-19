"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import DeviceArt from "@/components/DeviceArt/DeviceArt";
import styles from "./CategorySection.module.css";

const CATEGORIES = [
  {
    key: "gaming",
    label: "Gaming",
    desc: "Reflex-tuned mice, keyboards & headsets",
    kind: "mouse" as const,
    colorway: ["#33e0ff", "#0ea5e9"] as [string, string],
  },
  {
    key: "creative",
    label: "Creative Design",
    desc: "Pen displays & studio streaming tools",
    kind: "tablet" as const,
    colorway: ["#7c6cff", "#33e0ff"] as [string, string],
  },
  {
    key: "office",
    label: "Office & Everyday",
    desc: "Quiet, comfortable daily-driver gear",
    kind: "keyboard" as const,
    colorway: ["#aab1c4", "#7c6cff"] as [string, string],
  },
];

export default function CategorySection() {
  return (
    <section className={styles.section}>
      <div className={styles.heading}>
        <span className={styles.eyebrow}>Browse by craft</span>
        <h2>Which type of gear are you looking for?</h2>
      </div>

      <div className={styles.grid}>
        {CATEGORIES.map((cat, i) => (
          <motion.div
            key={cat.key}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <Link href={`/products?category=${cat.key}`} className={styles.card}>
              <div className={styles.art}>
                <DeviceArt colorway={cat.colorway} kind={cat.kind} size="sm" />
              </div>
              <div className={styles.info}>
                <h3>{cat.label}</h3>
                <p>{cat.desc}</p>
              </div>
              <ArrowUpRight size={18} className={styles.arrow} />
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
