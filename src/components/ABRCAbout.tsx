import "../tokens.css";

const META = [
  { label: "role", value: "design engineer" },
  { label: "timeline", value: "2025 – ongoing" },
  {
    label: "platforms",
    value: "tiktok · linkedin · substack · instagram",
  },
];

const SKILLS = [
  "neuro-informed design",
  "design systems",
  "react / framer",
  "brand strategy",
  "content architecture",
  "ai integration",
];

const BODY = [
  "most design systems document what was built. abrc documents why every pixel serves the human brain. the documentation is the portfolio piece, and the website proves the thesis by existing.",
  "abrc is a live neuro-design case study with growing community reach across five platforms, and it's built on attention restoration theory, dopamine-associated color psychology, miller's law, and biological motion curves",
  "the design engineering challenge wasn't just aesthetic — it was epistemic: how do you build a system where every decision is simultaneously defensible to a neuroscientist, beautiful to a designer, and resonant to a gen z audience?",
];

export default function ABRCAbout(props: any) {
  return (
    <section
      id="overview"
      style={{
        ...props.style,
        padding: "100px 48px",
        background: "var(--color-offwhite)",
        borderTop: "var(--border-plum)",
        borderBottom: "var(--border-plum)",
        fontFamily: "var(--font-body)",
        boxSizing: "border-box" as const,
        transition: "all 0.45s ease-out",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 2fr",
          gap: 80,
          alignItems: "start",
        }}
      >
        <div style={{ position: "sticky" as const, top: 120 }}>
          {META.map((item, i) => (
            <div
              key={i}
              style={{
                marginBottom: 36,
                paddingBottom: 36,
                borderBottom: "1px solid rgba(45,27,51,0.13)",
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  opacity: 0.4,
                  marginBottom: 10,
                  color: "var(--color-plum)",
                }}
              >
                {item.label}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-accent)",
                  fontWeight: 700,
                  fontSize: 15,
                  lineHeight: 1.5,
                  color: "var(--color-plum)",
                  letterSpacing: "-0.01em",
                }}
              >
                {item.value}
              </div>
            </div>
          ))}

          <div style={{ marginTop: 4 }}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.1em",
                opacity: 0.4,
                marginBottom: 12,
                color: "var(--color-plum)",
              }}
            >
              skills
            </div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap" as const,
                gap: 6,
              }}
            >
              {SKILLS.map((s) => (
                <span
                  key={s}
                  style={{
                    background: "var(--color-plum)",
                    color: "var(--color-cream)",
                    padding: "4px 12px",
                    borderRadius: "var(--radius-tag)",
                    fontSize: 12,
                    fontWeight: 500,
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div>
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
            overview
          </div>

          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 48,
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.025em",
              marginBottom: 28,
              color: "var(--color-plum)",
            }}
          >
            what if every design decision had a reason, and you published it?
          </h2>

          {BODY.map((p, i) => (
            <p
              key={i}
              style={{
                fontSize: 17,
                lineHeight: 1.75,
                opacity: 0.72,
                marginBottom: 24,
                maxWidth: 600,
                color: "var(--color-plum)",
              }}
            >
              {p}
            </p>
          ))}

          <div
            style={{
              background: "var(--color-yellow)",
              border: "var(--border-plum)",
              borderRadius: "var(--radius-card)",
              padding: "28px 32px",
              marginTop: 40,
              boxShadow: "var(--shadow-offset)",
              position: "relative" as const,
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 80,
                lineHeight: 0.6,
                color: "var(--color-plum)",
                opacity: 0.18,
                position: "absolute" as const,
                top: 20,
                left: 28,
              }}
            >
              &#8220;
            </div>
            <blockquote
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 22,
                fontWeight: 700,
                fontStyle: "italic",
                lineHeight: 1.4,
                color: "var(--color-plum)",
                paddingLeft: 12,
                margin: 0,
              }}
            >
              the key insight: most design systems document what was built. abrc
              documents why every pixel serves the human brain. the documentation
              is the portfolio piece.
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
