"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Tag, RefreshCw, Headphones } from "lucide-react";
import styles from "./ServicesSection.module.css";

const SERVICES = [
  {
    icon: ShieldCheck,
    title: "Lifetime Guarantee",
    desc: "Every device is backed for as long as you own it — mechanical parts included.",
  },
  {
    icon: Tag,
    title: "Fair, Transparent Price",
    desc: "No inflated launch pricing. What you see at checkout is what you pay.",
  },
  {
    icon: RefreshCw,
    title: "Free Software Updates",
    desc: "Firmware and companion-app improvements ship for free, indefinitely.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    desc: "A real technician replies within minutes, day or night, anywhere.",
  },
];

export default function ServicesSection() {
  return (
    <section className={styles.section}>
      <div className={styles.heading}>
        <span className={styles.eyebrow}>Why Novagear</span>
        <h2>We provide more than high-tech products</h2>
      </div>
      <div className={styles.grid}>
        {SERVICES.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: i * 0.06 }}
            className={styles.card}
          >
            <div className={styles.iconWrap}>
              <s.icon size={20} strokeWidth={1.75} />
            </div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
