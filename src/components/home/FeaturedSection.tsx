"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import ProductCard from "@/components/ProductCard/ProductCard";
import { products } from "@/lib/products";
import styles from "./FeaturedSection.module.css";

const FEATURED = products.slice(0, 4);

export default function FeaturedSection() {
  return (
    <section className={styles.section}>
      <div className={styles.heading}>
        <div>
          <span className={styles.eyebrow}>Fresh off the line</span>
          <h2>Featured gear</h2>
        </div>
        <Link href="/products" className={styles.viewAll}>
          View all products <ArrowRight size={15} />
        </Link>
      </div>
      <div className={styles.grid}>
        {FEATURED.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: i * 0.06 }}
          >
            <ProductCard product={p} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
