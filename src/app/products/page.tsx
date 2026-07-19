import { Suspense } from "react";
import ProductsExplorer from "@/components/products/ProductsExplorer";
import styles from "./products.module.css";

export const metadata = {
  title: "All Products — Novagear",
};

export default function ProductsPage() {
  return (
    <div>
      <section className={`${styles.band} bg-grid`}>
        <span className={styles.eyebrow}>The full lineup</span>
        <h1>Precision gear, built to last</h1>
        <p>Mice, keyboards, headsets, and creative tools — every device backed by a lifetime guarantee.</p>
      </section>
      <section className={styles.body}>
        <Suspense fallback={null}>
          <ProductsExplorer />
        </Suspense>
      </section>
    </div>
  );
}
