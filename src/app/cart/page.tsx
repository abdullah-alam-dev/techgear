import CartView from "@/components/cart/CartView";
import styles from "./cart.module.css";

export const metadata = {
  title: "Your Cart — Novagear",
};

export default function CartPage() {
  return (
    <div className={styles.wrap}>
      <div className={styles.heading}>
        <span className={styles.eyebrow}>Checkout</span>
        <h1>Your cart</h1>
      </div>
      <CartView />
    </div>
  );
}
