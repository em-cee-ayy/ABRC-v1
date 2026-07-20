import "../tokens.css";

const TEXT =
  "✦ anti brain rot club · stop rotting, start living · neuro-informed design · every pixel has a citation · rot swaps · brainy tech · brain rest logs · learning in public · signal boost · ";

export default function ABRCTicker(props: any) {
  return (
    <div
      style={{
        ...props.style,
        background: "var(--color-plum)",
        padding: "14px 0",
        overflow: "hidden",
        whiteSpace: "nowrap" as const,
        borderTop: "var(--border-plum)",
        borderBottom: "var(--border-plum)",
        width: "100%",
      }}
    >
      <div
        style={{
          display: "inline-block",
          fontFamily: "var(--font-accent-alt)",
          fontSize: 14,
          fontWeight: 700,
          letterSpacing: "0.05em",
          color: "var(--color-yellow)",
          animation: "abrcMarquee 22s linear infinite",
        }}
      >
        {TEXT}
        {TEXT}
      </div>
    </div>
  );
}
