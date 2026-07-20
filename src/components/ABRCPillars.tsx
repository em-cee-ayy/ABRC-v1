import "../tokens.css";

interface Pillar {
  name: string;
  desc: string;
  pct: string;
  accent: string;
}

const PILLARS: Pillar[] = [
  {
    name: "rot swaps",
    desc: "replace mindless consumption habits with intentional, cognitively nourishing alternatives.",
    pct: "40%",
    accent: "var(--color-terracotta)",
  },
  {
    name: "brainy tech",
    desc: "ai tools, workflows, and tech products filtered through a neuroscience lens.",
    pct: "25%",
    accent: "var(--color-yellow)",
  },
  {
    name: "brain rest logs",
    desc: "honest documentation of rest, recovery, and nervous system regulation practices.",
    pct: "15%",
    accent: "var(--color-lime)",
  },
  {
    name: "learning in public",
    desc: "real-time documentation of building abrc, learning ai engineering, and career pivots.",
    pct: "15%",
    accent: "var(--color-sky)",
  },
  {
    name: "signal boost",
    desc: "curating and amplifying creators doing neuro-informed work across platforms.",
    pct: "5%",
    accent: "var(--color-plum)",
  },
];

export default function ABRCPillars(props: any) {
  return (
    <section
      style={{
        ...props.style,
        padding: "100px 48px",
        background: "var(--color-cream)",
        borderTop: "var(--border-plum)",
        fontFamily: "var(--font-body)",
        boxSizing: "border-box" as const,
        transition: "all 0.45s ease-out",
      }}
    >
      <div
        style={{
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: "0.14em",
          opacity: 0.5,
          marginBottom: 20,
          color: "var(--color-plum)",
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <span
          style={{
            display: "inline-block",
            width: 24,
            height: 1.5,
            background: "var(--color-plum)",
          }}
        />
        03 / content architecture
      </div>

      <h2
        style={{
          fontFamily: "var(--font-display)",
          fontSize: 48,
          fontWeight: 900,
          letterSpacing: "-0.03em",
          lineHeight: 1.0,
          marginBottom: 64,
          color: "var(--color-plum)",
          maxWidth: 700,
        }}
      >
        five pillars.
        <br />
        one mission.
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)",
          gap: 16,
        }}
      >
        {PILLARS.map((p) => (
          <div
            key={p.name}
            className="pillar-card-hover"
            style={{
              border: "var(--border-plum)",
              borderRadius: "var(--radius-block)",
              padding: "28px 22px",
              background: "var(--color-offwhite)",
              boxShadow: "var(--shadow-offset)",
              position: "relative" as const,
              overflow: "hidden",
              display: "flex",
              flexDirection: "column" as const,
              justifyContent: "space-between",
            }}
          >
            <div>
              <div
                style={{
                  position: "absolute" as const,
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 5,
                  background: p.accent,
                }}
              />
              <div
                style={{
                  fontFamily: "var(--font-accent)",
                  fontSize: 14,
                  fontWeight: 700,
                  marginTop: 16,
                  marginBottom: 10,
                  letterSpacing: "0.02em",
                  color: "var(--color-plum)",
                }}
              >
                {p.name}
              </div>
              <div
                style={{
                  fontSize: 13,
                  lineHeight: 1.6,
                  opacity: 0.7,
                  color: "var(--color-plum)",
                }}
              >
                {p.desc}
              </div>
            </div>

            <div
              style={{
                fontFamily: "var(--font-accent)",
                fontSize: 44,
                fontWeight: 800,
                lineHeight: 1,
                marginTop: 24,
                opacity: 0.08,
                color: "var(--color-plum)",
                letterSpacing: "-0.02em",
              }}
            >
              {p.pct}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
