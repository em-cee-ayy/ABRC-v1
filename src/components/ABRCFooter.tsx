import "../tokens.css";

export default function ABRCFooter(props: any) {
  return (
    <footer
      style={{
        ...props.style,
        background: "var(--color-plum)",
        padding: "60px 48px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderTop: "1.5px solid rgba(253,250,243,0.15)",
        fontFamily: "var(--font-body)",
        boxSizing: "border-box" as const,
      }}
    >
      <div>
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 36,
            fontWeight: 900,
            color: "var(--color-cream)",
            letterSpacing: "-0.02em",
            lineHeight: 1,
          }}
        >
          abrc<span style={{ color: "var(--color-yellow)" }}>™</span>
        </div>
        <div
          style={{
            fontSize: 14,
            color: "var(--color-cream)",
            opacity: 0.45,
            marginTop: 8,
          }}
        >
          stop rotting, start living.
        </div>
      </div>

      <div style={{ textAlign: "right" as const }}>
        <p
          style={{
            fontSize: 12,
            color: "var(--color-cream)",
            opacity: 0.35,
            margin: 0,
          }}
        >
          portfolio case study by
        </p>
        <strong
          style={{
            fontFamily: "var(--font-accent)",
            fontSize: 14,
            fontWeight: 700,
            color: "var(--color-yellow)",
            display: "block",
            marginTop: 6,
            letterSpacing: "-0.01em",
          }}
        >
          mariah anderson · design engineer
        </strong>
      </div>
    </footer>
  );
}
