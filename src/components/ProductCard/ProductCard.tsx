"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Star, Plus, Check } from "lucide-react";
import { motion } from "framer-motion";
import { Product } from "@/lib/products";
import { useCart } from "@/lib/cart-store";
import DeviceArt from "@/components/DeviceArt/DeviceArt";
import styles from "./ProductCard.module.css";

const KIND_BY_ID: Record<string, "mouse" | "keyboard" | "headset" | "pad" | "tablet" | "camera"> = {
  "nx-viper-x2": "mouse",
  "nx-drift-m3": "mouse",
  "nx-forge-k1": "keyboard",
  "nx-slate-k4": "keyboard",
  "nx-aegis-h9": "headset",
  "nx-halo-pad": "pad",
  "nx-canvas-t7": "tablet",
  "nx-orbit-cam": "camera",
};

export default function ProductCard({ product }: { product: Product }) {
  const ref = useRef<HTMLDivElement>(null);
  const add = useCart((s) => s.add);
  const [added, setAdded] = useState(false);

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }

  function handleAdd() {
    add(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  }

  return (
    <div ref={ref} className={styles.card} onMouseMove={handleMove}>
      <div className={styles.glow} />
      {product.badge && <span className={styles.badge}>{product.badge}</span>}

      <Link href="/products" className={styles.artLink}>
        <DeviceArt colorway={product.colorway} kind={KIND_BY_ID[product.id] ?? "mouse"} size="md" />
      </Link>

      <div className={styles.body}>
        <div className={styles.ratingRow}>
          <Star size={12} fill="var(--cyan)" stroke="none" />
          <span>{product.rating}</span>
          <span className={styles.reviews}>({product.reviews.toLocaleString()})</span>
        </div>

        <h3 className={styles.name}>{product.name}</h3>
        <p className={styles.tagline}>{product.tagline}</p>

        <div className={styles.priceRow}>
          <span className={styles.price}>${product.price}</span>
          {product.compareAt && <span className={styles.compareAt}>${product.compareAt}</span>}
        </div>

        <button className={styles.addBtn} onClick={handleAdd}>
          <motion.span
            key={added ? "added" : "add"}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18 }}
            className={styles.addBtnInner}
          >
            {added ? <Check size={15} /> : <Plus size={15} />}
            {added ? "Added" : "Add to cart"}
          </motion.span>
        </button>
      </div>
    </div>
  );
}
