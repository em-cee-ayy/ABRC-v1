import "../tokens.css";

const NAV_LINKS = ["overview", "design system", "decisions", "brain lab"];

export default function ABRCNav(props: any) {
  return (
    <nav
      className="abrc-anim-fade-down"
      style={{
        ...props.style,
        position: "fixed" as const,
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "20px 48px",
        background: "var(--color-cream)",
        borderBottom: "var(--border-plum)",
        boxSizing: "border-box" as const,
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 900,
          fontSize: 26,
          letterSpacing: "-0.02em",
          color: "var(--color-plum)",
          lineHeight: 1,
        }}
      >
        abrc<span style={{ color: "var(--color-terracotta)" }}>™</span>
      </span>

      <ul
        style={{
          display: "flex",
          gap: 32,
          listStyle: "none",
          margin: 0,
          padding: 0,
        }}
      >
        {NAV_LINKS.map((link) => (
          <li key={link}>
            <a
              href={`#${link.replace(" ", "-")}`}
              style={{
                fontFamily: "var(--font-body)",
                fontSize: 13,
                fontWeight: 500,
                letterSpacing: "0.06em",
                color: "var(--color-plum)",
                textDecoration: "none",
                opacity: 0.6,
              }}
            >
              {link}
            </a>
          </li>
        ))}
      </ul>

      <div
        style={{
          fontFamily: "var(--font-accent)",
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: "0.08em",
          background: "var(--color-plum)",
          color: "var(--color-cream)",
          padding: "6px 14px",
          borderRadius: "var(--radius-tag)",
        }}
      >
        design engineer
      </div>
    </nav>
  );
}
