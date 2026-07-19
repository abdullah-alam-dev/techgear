import styles from "./DeviceArt.module.css";

type Props = {
  colorway: [string, string];
  kind?: "mouse" | "keyboard" | "headset" | "pad" | "tablet" | "camera";
  size?: "sm" | "md" | "lg";
};

/**
 * Abstract, procedural device silhouette. Instead of photographic product
 * shots (which don't exist for this catalog), every product renders a
 * signature glowing glyph unique to its colorway — the visual language of
 * the whole store.
 */
export default function DeviceArt({ colorway, kind = "mouse", size = "md" }: Props) {
  const [a, b] = colorway;
  const gradId = `g-${a.replace("#", "")}-${b.replace("#", "")}`;

  return (
    <div className={`${styles.wrap} ${styles[size]}`} style={{ ["--glow-a" as string]: a, ["--glow-b" as string]: b }}>
      <div className={styles.aura} />
      <svg viewBox="0 0 200 200" className={styles.svg} role="presentation">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={a} />
            <stop offset="100%" stopColor={b} />
          </linearGradient>
        </defs>

        {kind === "mouse" && (
          <path
            d="M100 20c28 0 48 20 52 48l6 46c4 30-24 58-58 58s-62-28-58-58l6-46c4-28 24-48 52-48z"
            fill={`url(#${gradId})`}
            opacity="0.92"
          />
        )}
        {kind === "keyboard" && (
          <rect x="18" y="60" width="164" height="80" rx="14" fill={`url(#${gradId})`} opacity="0.92" />
        )}
        {kind === "headset" && (
          <path
            d="M40 110a60 60 0 01120 0v40a14 14 0 01-14 14h-6a10 10 0 01-10-10v-30a10 10 0 0110-10h8a48 48 0 00-96 0h8a10 10 0 0110 10v30a10 10 0 01-10 10h-6a14 14 0 01-14-14z"
            fill={`url(#${gradId})`}
            opacity="0.92"
          />
        )}
        {kind === "pad" && (
          <rect x="30" y="70" width="140" height="60" rx="18" fill={`url(#${gradId})`} opacity="0.92" />
        )}
        {kind === "tablet" && (
          <rect x="34" y="24" width="132" height="152" rx="16" fill={`url(#${gradId})`} opacity="0.92" />
        )}
        {kind === "camera" && (
          <>
            <rect x="30" y="66" width="140" height="80" rx="18" fill={`url(#${gradId})`} opacity="0.92" />
            <circle cx="100" cy="106" r="30" fill="#07080c" opacity="0.55" />
          </>
        )}

        <g className={styles.scan}>
          <rect x="0" y="0" width="200" height="200" fill="url(#scanGradient)" />
        </g>
        <defs>
          <linearGradient id="scanGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="white" stopOpacity="0" />
            <stop offset="48%" stopColor="white" stopOpacity="0.22" />
            <stop offset="52%" stopColor="white" stopOpacity="0.22" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
