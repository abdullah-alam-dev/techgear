"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ShoppingBag, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart, cartCount } from "@/lib/cart-store";
import styles from "./Header.module.css";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
];

export default function Header() {
  const pathname = usePathname();
  const lines = useCart((s) => s.lines);
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => setMounted(true), []);
  const count = mounted ? cartCount(lines) : 0;

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoMark}>N</span>
          <span className={styles.logoText}>
            NOVA<span className={styles.logoAccent}>GEAR</span>
          </span>
        </Link>

        <nav className={styles.nav}>
          {NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} className={styles.navLink}>
                {item.label}
                {active && <motion.span layoutId="nav-underline" className={styles.underline} />}
              </Link>
            );
          })}
        </nav>

        <div className={styles.actions}>
          <Link href="/cart" className={styles.cartBtn} aria-label="View cart">
            <ShoppingBag size={18} strokeWidth={1.75} />
            <AnimatePresence>
              {count > 0 && (
                <motion.span
                  key={count}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 24 }}
                  className={styles.cartCount}
                >
                  {count}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>

          <button className={styles.burger} onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className={styles.mobileNav}
          >
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} className={styles.mobileLink} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
            <Link href="/cart" className={styles.mobileLink} onClick={() => setOpen(false)}>
              Cart {count > 0 ? `(${count})` : ""}
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
