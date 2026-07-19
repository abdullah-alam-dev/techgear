import styles from "./SiteRail.module.css";

export default function SiteRail() {
  return (
    <aside className={styles.rail} aria-hidden="true">
      <div className={styles.tick} />
      <span className={styles.wordmark}>NOVAGEAR — POWER YOUR SETUP —</span>
      <div className={styles.tick} />
    </aside>
  );
}
