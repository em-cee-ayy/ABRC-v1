import "./tokens.css";

const MASCOT_SRC = /* will send this image separately */ "";

interface Chip {
  label: string;
  bg: string;
  color: string;
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  delay: number;
}

const CHIPS: Chip[] = [
  {
    label: "neuro-informed",
    bg: "var(--color-lime)",
    color: "var(--color-plum)",
    top: "8%",
    left: "-6%",
    delay: 0,
  },
  {
    label: "✦ cited design",
    bg: "var(--color-sky)",
    color: "var(--color-plum)",
    top: "18%",
    right: "-8%",
    delay: 1.5,
  },
  {
    label: "↑ stop rotting",
    bg: "var(--color-terracotta)",
    color: "#fff",
    bottom: "22%",
    left: "-10%",
    delay: 0.8,
  },
  {
    label: "evidence-based",
    bg: "var(--color-yellow)",
    color: "var(--color-plum)",
    bottom: "12%",
    right: "-6%",
    delay: 2.2,
  },
];

export default function ABRCHero(props: any) {
  return (
    <section
      style={{
        ...props.style,
        minHeight: "100%",
        padding: "120px 48px 80px",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 48,
        alignItems: "center",
        background: "var(--color-cream)",
        position: "relative" as const,
        overflow: "hidden",
        boxSizing: "border-box" as const,
      }}
    >
      <div
        style={{
          position: "absolute" as const,
          fontFamily: "var(--font-display)",
          fontSize: 220,
          fontWeight: 900,
          color: "var(--color-plum)",
          opacity: 0.04,
          bottom: -20,
          left: -20,
          lineHeight: 1,
          pointerEvents: "none" as const,
          whiteSpace: "nowrap" as const,
          userSelect: "none" as const,
        }}
      >
        abrc
      </div>

      <div style={{ position: "relative" as const, zIndex: 2 }}>
        {/* badge: fade-up @ delay 0.1s */}
        <div
          className="abrc-anim-fade-up"
          style={{
            animationDelay: "0.1s",
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "var(--color-yellow)",
            padding: "6px 16px",
            borderRadius: "var(--radius-tag)",
            fontSize: 12,
            fontFamily: "var(--font-accent)",
            fontWeight: 700,
            letterSpacing: "0.04em",
            marginBottom: 32,
            color: "var(--color-plum)",
          }}
        >
          ✦ portfolio case study · design engineering
        </div>

        {/* headline: fade-up @ delay 0.2s */}
        <h1
          className="abrc-anim-fade-up"
          style={{
            animationDelay: "0.2s",
            animationDuration: "0.7s",
            fontFamily: "var(--font-display)",
            fontSize: 72,
            fontWeight: 900,
            lineHeight: 0.95,
            letterSpacing: "-0.03em",
            color: "var(--color-plum)",
            margin: "0 0 28px 0",
          }}
        >
          <span
            style={{
              color: "var(--color-terracotta)",
              fontStyle: "italic",
              display: "inline-block",
              position: "relative" as const,
              zIndex: 2,
            }}
          >
            stop rotting,
          </span>
          <br />
          <span
            style={{
              background: "var(--color-yellow)",
              padding: "0 8px",
              borderRadius: 6,
              display: "inline-block",
              position: "relative" as const,
              zIndex: 1,
            }}
          >
            start
          </span>
          <br />
          <span
            style={{
              display: "inline-block",
              position: "relative" as const,
              zIndex: 2,
            }}
          >
            living.
          </span>
        </h1>

        {/* paragraph: fade-up @ delay 0.35s */}
        <p
          className="abrc-anim-fade-up"
          style={{
            animationDelay: "0.35s",
            fontSize: 17,
            lineHeight: 1.65,
            color: "var(--color-plum)",
            opacity: 0.7,
            maxWidth: 480,
            marginBottom: 40,
          }}
        >
          abrc is not just a personal brand website — it's a live argument for
          neuro-informed design. every pixel, every color, every animation
          easing has a research-backed citation.
        </p>

        {/* buttons: fade-up @ delay 0.5s */}
        <div
          className="abrc-anim-fade-up"
          style={{
            animationDelay: "0.5s",
            animationDuration: "0.5s",
            display: "flex",
            gap: 16,
            flexWrap: "wrap" as const,
          }}
        >
          <a
            href="#decisions"
            style={{
              background: "var(--color-plum)",
              color: "var(--color-yellow)",
              padding: "14px 28px",
              borderRadius: "var(--radius-button)",
              fontFamily: "var(--font-accent)",
              fontWeight: 800,
              fontSize: 14,
              letterSpacing: "0.02em",
              textDecoration: "none",
              display: "inline-block",
            }}
          >
            see the decisions →
          </a>
          <a
            href="#brain-lab"
            style={{
              background: "transparent",
              color: "var(--color-plum)",
              padding: "14px 28px",
              borderRadius: "var(--radius-button)",
              border: "var(--border-plum)",
              fontFamily: "var(--font-accent)",
              fontWeight: 800,
              fontSize: 14,
              letterSpacing: "0.02em",
              textDecoration: "none",
              display: "inline-block",
            }}
          >
            brain lab
          </a>
        </div>
      </div>

      {/* right side: blob + mascot + chips */}
      <div
        className="abrc-anim-scale-in"
        style={{
          animationDelay: "0.2s",
          position: "relative" as const,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* morphing blob */}
        <div
          style={{
            width: 480,
            height: 480,
            background: "var(--color-yellow)",
            position: "relative" as const,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            animation: "abrcBlobMorph 8s ease-in-out infinite",
          }}
        >
          {/* floating mascot */}
          <img
            src={MASCOT_SRC}
            alt="abrc brain mascot"
            style={{
              width: 340,
              height: 340,
              objectFit: "contain" as const,
              position: "relative" as const,
              zIndex: 2,
              animation: "abrcMascotFloat 4s ease-in-out infinite",
            }}
          />
        </div>

        {/* floating chips */}
        {CHIPS.map((chip, i) => (
          <div
            key={i}
            style={{
              position: "absolute" as const,
              background: chip.bg,
              color: chip.color,
              border: "var(--border-plum)",
              borderRadius: 12,
              padding: "10px 16px",
              fontSize: 12,
              fontWeight: 600,
              fontFamily: "var(--font-accent)",
              whiteSpace: "nowrap" as const,
              boxShadow: "var(--shadow-offset)",
              top: chip.top,
              bottom: chip.bottom,
              left: chip.left,
              right: chip.right,
              zIndex: 10,
              animation: "abrcChipFloat 5s ease-in-out infinite",
              animationDelay: `${chip.delay}s`,
            }}
          >
            {chip.label}
          </div>
        ))}
      </div>
    </section>
  );
}
