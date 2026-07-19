"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Zap } from "lucide-react";
import DeviceArt from "@/components/DeviceArt/DeviceArt";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={`${styles.hero} bg-grid`}>
      <span className={styles.ghostWord} aria-hidden="true">
        VIPER
      </span>

      <div className={styles.inner}>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className={styles.copy}
        >
          <span className={styles.eyebrow}>
            <Zap size={13} /> New — 27,000 DPI flagship
          </span>
          <h1 className={styles.title}>
            VIPER X2
            <br />
            <span className={styles.titleAccent}>WIRELESS STRIKE MOUSE</span>
          </h1>
          <p className={styles.desc}>
            The lightest, fastest wireless mouse Novagear has ever shipped. Optical
            switches rated for eighty million clicks, a sensor tuned to 27,000 DPI,
            and ninety-five hours of battery in a fifty-eight gram shell.
          </p>
          <div className={styles.priceLine}>
            <span className={styles.price}>$129</span>
            <span className={styles.compareAt}>$159</span>
          </div>
          <div className={styles.ctaRow}>
            <Link href="/products" className={styles.primaryBtn}>
              Shop the collection <ArrowRight size={16} />
            </Link>
            <Link href="/products" className={styles.secondaryBtn}>
              View specs
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          className={styles.artStage}
        >
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <DeviceArt colorway={["#33e0ff", "#0ea5e9"]} kind="mouse" size="lg" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
