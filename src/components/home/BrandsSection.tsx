import styles from "./BrandsSection.module.css";

const PARTNERS = ["SPECTRA", "TEAM VOID", "GRIDLOCK", "APEXIA", "RUNEFORGE", "ZENITHYA"];

export default function BrandsSection() {
  return (
    <section className={styles.section}>
      <div className={styles.heading}>
        <span className={styles.eyebrow}>Trusted in the arena</span>
        <h2>Teams and creators who run on Novagear</h2>
      </div>
      <div className={styles.track}>
        <div className={styles.strip}>
          {[...PARTNERS, ...PARTNERS].map((name, i) => (
            <span key={`${name}-${i}`} className={styles.mark}>
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
