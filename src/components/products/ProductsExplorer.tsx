"use client";

import { useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import ProductCard from "@/components/ProductCard/ProductCard";
import { products, categoryLabels, Category } from "@/lib/products";
import styles from "./ProductsExplorer.module.css";

const FILTERS: { key: Category | "all"; label: string }[] = [
  { key: "all", label: "All gear" },
  { key: "gaming", label: categoryLabels.gaming },
  { key: "creative", label: categoryLabels.creative },
  { key: "office", label: categoryLabels.office },
];

export default function ProductsExplorer() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initial = (searchParams.get("category") as Category | null) ?? "all";
  const [active, setActive] = useState<Category | "all">(initial);
  const [query, setQuery] = useState("");

  function selectFilter(key: Category | "all") {
    setActive(key);
    router.replace(key === "all" ? "/products" : `/products?category=${key}`, { scroll: false });
  }

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = active === "all" || p.category === active;
      const matchesQuery =
        query.trim() === "" ||
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.tagline.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [active, query]);

  return (
    <div>
      <div className={styles.toolbar}>
        <div className={styles.filters}>
          {FILTERS.map((f) => (
            <button
              key={f.key}
              className={`${styles.chip} ${active === f.key ? styles.chipActive : ""}`}
              onClick={() => selectFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className={styles.search}>
          <Search size={15} />
          <input
            placeholder="Search products…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <p className={styles.count}>
        {filtered.length} {filtered.length === 1 ? "product" : "products"}
      </p>

      <motion.div layout className={styles.grid}>
        <AnimatePresence mode="popLayout">
          {filtered.map((p) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25 }}
            >
              <ProductCard product={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <div className={styles.empty}>
          <p>No gear matches that search. Try a different keyword or filter.</p>
        </div>
      )}
    </div>
  );
}
