import "../tokens.css";

interface ColorCard {
  name: string;
  hex: string;
  reason: string;
}

const COLORS: ColorCard[] = [
  {
    name: "cream",
    hex: "#F5EFE0",
    reason:
      "reduces visual cortex baseline arousal vs. pure white. lowers perceived cognitive load during reading.",
  },
  {
    name: "yellow",
    hex: "#F5D547",
    reason:
      "dopamine-associated color. triggers approach motivation. reserved exclusively for ctas and primary actions.",
  },
  {
    name: "terracotta",
    hex: "#D94F3D",
    reason:
      "activates threat-detection pathway — drives attention without triggering anxiety spiral. alerts only.",
  },
  {
    name: "lime",
    hex: "#B8D96E",
    reason:
      "nature-proximate hue — activates restoration pathway. used for growth and positive signal states.",
  },
  {
    name: "plum",
    hex: "#2D1B33",
    reason:
      "high-contrast dark anchor. visual stability without the harshness of pure black. reduces eye strain.",
  },
  {
    name: "sky",
    hex: "#8BBEE8",
    reason:
      "blue-sky hue associated with expanded thinking and openness. used for exploratory content states.",
  },
];

export default function ABRCColorSystem(props: any) {
  return (
    <section
      id="design-system"
      style={{
        ...props.style,
        padding: "100px 48px",
        background: "var(--color-cream)",
        fontFamily: "var(--font-body)",
        boxSizing: "border-box" as const,
        transition: "all 0.45s ease-out",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          marginBottom: 60,
        }}
      >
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
            design system
          </div>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 44,
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "var(--color-plum)",
              margin: 0,
            }}
          >
            color and cognition
            <br />
            are the same thing.
          </h2>
        </div>
        <div
          style={{
            fontFamily: "var(--font-accent)",
            fontSize: 64,
            fontWeight: 800,
            opacity: 0.08,
            lineHeight: 1,
            color: "var(--color-plum)",
          }}
        >
          01
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(6, 1fr)",
          gap: 16,
        }}
      >
        {COLORS.map((c) => (
          <div
            key={c.name}
            className="color-card-hover"
            style={{
              borderRadius: "var(--radius-card)",
              border: "var(--border-plum)",
              overflow: "hidden",
              cursor: "default",
              background: "var(--color-offwhite)",
              boxShadow: "var(--shadow-offset)",
              display: "flex",
              flexDirection: "column" as const,
              justifyContent: "space-between",
            }}
          >
            <div>
              <div
                style={{
                  height: 120,
                  width: "100%",
                  background: c.hex,
                }}
              />
              <div style={{ padding: "14px 16px 0 16px" }}>
                <div
                  style={{
                    fontFamily: "var(--font-accent)",
                    fontWeight: 700,
                    fontSize: 14,
                    marginBottom: 4,
                    color: "var(--color-plum)",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {c.name}
                </div>
                <div
                  style={{
                    fontFamily: "monospace",
                    fontSize: 11,
                    opacity: 0.5,
                    marginBottom: 12,
                    color: "var(--color-plum)",
                  }}
                >
                  {c.hex}
                </div>
              </div>
            </div>

            <div style={{ padding: "0 16px 16px 16px" }}>
              <div
                style={{
                  fontSize: 11,
                  lineHeight: 1.5,
                  opacity: 0.7,
                  borderTop: "1px solid rgba(45,27,51,0.12)",
                  paddingTop: 10,
                  color: "var(--color-plum)",
                }}
              >
                {c.reason}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
