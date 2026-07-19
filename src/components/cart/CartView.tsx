"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Minus, Plus, Trash2, ArrowLeft, ShieldCheck, CheckCircle2 } from "lucide-react";
import { useCart, cartSubtotal } from "@/lib/cart-store";
import DeviceArt from "@/components/DeviceArt/DeviceArt";
import styles from "./CartView.module.css";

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

export default function CartView() {
  const lines = useCart((s) => s.lines);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const clear = useCart((s) => s.clear);
  const [mounted, setMounted] = useState(false);
  const [placed, setPlaced] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  if (placed) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className={styles.placed}
      >
        <CheckCircle2 size={44} color="var(--cyan)" />
        <h2>Order confirmed</h2>
        <p>Your gear is being packed. A confirmation has been sent to your inbox.</p>
        <Link href="/products" className={styles.primaryBtn}>
          Keep browsing
        </Link>
      </motion.div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className={styles.empty}>
        <div className={styles.emptyArt}>
          <DeviceArt colorway={["#33e0ff", "#7c6cff"]} kind="mouse" size="md" />
        </div>
        <h2>Your cart is empty</h2>
        <p>Add a few devices from the collection and they will show up here.</p>
        <Link href="/products" className={styles.primaryBtn}>
          <ArrowLeft size={15} /> Browse products
        </Link>
      </div>
    );
  }

  const subtotal = cartSubtotal(lines);
  const shipping = subtotal > 150 ? 0 : 12;
  const total = subtotal + shipping;

  return (
    <div className={styles.layout}>
      <div className={styles.lines}>
        <AnimatePresence initial={false}>
          {lines.map((line) => (
            <motion.div
              key={line.product.id}
              layout
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 12, height: 0, marginBottom: 0, paddingTop: 0, paddingBottom: 0 }}
              transition={{ duration: 0.25 }}
              className={styles.line}
            >
              <div className={styles.lineArt}>
                <DeviceArt
                  colorway={line.product.colorway}
                  kind={KIND_BY_ID[line.product.id] ?? "mouse"}
                  size="sm"
                />
              </div>
              <div className={styles.lineInfo}>
                <h3>{line.product.name}</h3>
                <p>{line.product.tagline}</p>
                <span className={styles.unitPrice}>${line.product.price} each</span>
              </div>
              <div className={styles.stepper}>
                <button onClick={() => setQty(line.product.id, line.qty - 1)} aria-label="Decrease quantity">
                  <Minus size={13} />
                </button>
                <span>{line.qty}</span>
                <button onClick={() => setQty(line.product.id, line.qty + 1)} aria-label="Increase quantity">
                  <Plus size={13} />
                </button>
              </div>
              <span className={styles.lineTotal}>${(line.product.price * line.qty).toFixed(0)}</span>
              <button className={styles.removeBtn} onClick={() => remove(line.product.id)} aria-label="Remove item">
                <Trash2 size={16} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>

        <button className={styles.clearBtn} onClick={clear}>
          Clear cart
        </button>
      </div>

      <div className={styles.summary}>
        <h2>Order summary</h2>
        <div className={styles.summaryRow}>
          <span>Subtotal</span>
          <span>${subtotal.toFixed(0)}</span>
        </div>
        <div className={styles.summaryRow}>
          <span>Shipping</span>
          <span>{shipping === 0 ? "Free" : `$${shipping}`}</span>
        </div>
        {shipping > 0 && (
          <p className={styles.hint}>Free shipping on orders over $150.</p>
        )}
        <div className={styles.divider} />
        <div className={styles.summaryTotal}>
          <span>Total</span>
          <span>${total.toFixed(0)}</span>
        </div>
        <button className={styles.checkoutBtn} onClick={() => setPlaced(true)}>
          Place order
        </button>
        <div className={styles.guarantee}>
          <ShieldCheck size={15} />
          Lifetime guarantee on every device
        </div>
      </div>
    </div>
  );
}
