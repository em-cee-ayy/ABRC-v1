import "../tokens.css";

interface Decision {
  num: string;
  element: string;
  tag: string;
  decision: string;
  citation: string;
}

const DECISIONS: Decision[] = [
  {
    num: "01",
    element: "cream base",
    tag: "color",
    decision:
      "#F5EFE0 instead of high-frequency #FFFFFF. reduces baseline arousal in the visual cortex, providing a softer entry for the reading brain.",
    citation:
      "Valdez & Mehrabian (1994). Effects of color on emotions. Journal of Experimental Psychology.",
  },
  {
    num: "02",
    element: "content chunking",
    tag: "spacing",
    decision:
      "layout grouping honors working-memory bounds — content chunked to 7±2 (Miller, 1956), refined to 4±1 (Cowan, 2001) for high-load views.",
    citation:
      "Miller, G.A. (1956). The magical number seven. Psychological Review, 63(2), 81–97. · Cowan, N. (2001). The magical number 4 in short-term memory. Behavioral and Brain Sciences.",
  },
  {
    num: "03",
    element: "toast timing",
    tag: "motion",
    decision:
      "ambient notifications dismiss within 4 seconds — long enough to register semantically, but clear before user frustration triggers.",
    citation:
      "Nielsen, J. (1993 / 2010 update). Response Times: The 3 Important Limits. Nielsen Norman Group.",
  },
  {
    num: "04",
    element: "animation easing",
    tag: "motion",
    decision:
      "easing curves mimic biological kinematic motion. the visual system naturally predicts these pathways, minimizing tracking strain.",
    citation:
      "Johansson, G. (1973). Visual perception of biological motion. Perception & Psychophysics.",
  },
  {
    num: "05",
    element: "line length",
    tag: "typography",
    decision:
      "text containers capped at 65 characters per line — the ideal typographic threshold to support continuous saccades without line-skipping errors.",
    citation:
      "Dyson, M. C. (2004). How physical characteristics of text influence readability. Information Design Journal.",
  },
  {
    num: "06",
    element: "section pacing",
    tag: "architecture",
    decision:
      "interface structural blocks designed around the 90-minute ultradian peak rhythm, utilizing deliberate macro-breaks to match natural human attention dips.",
    citation:
      "Kleitman, N. (1982). Basic rest-activity cycle — 22 years later. Sleep, 5(4), 311–317.",
  },
  {
    num: "07",
    element: "yellow ctas",
    tag: "color",
    decision:
      "#F5D547 leverages high-frequency luminance. warm spectrum anchors generate prompt attentional draw and catalyze approach-motivation actions.",
    citation:
      "Elliot, A.J. & Maier, M.A. (2014). Color psychology. Annual Review of Psychology, 65.",
  },
  {
    num: "08",
    element: "skeleton loaders",
    tag: "interaction",
    decision:
      "progressive placeholder frames accelerate perceived loading performance by shifting user focus from absolute temporal wait to visual progression.",
    citation:
      "Doherty, W. J. & Thadhani, A. J. (1982). The Economic Value of Rapid Response Time. IBM Report.",
  },
];

export default function ABRCDecisions(props: any) {
  return (
    <section
      id="decisions"
      style={{
        ...props.style,
        padding: "100px 48px",
        background: "var(--color-plum)",
        color: "var(--color-cream)",
        borderTop: "2px solid var(--color-cream)",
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
          opacity: 0.4,
          marginBottom: 20,
          color: "var(--color-cream)",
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
            background: "var(--color-cream)",
          }}
        />
        02 / design decisions
      </div>

      <h2
        style={{
          fontFamily: "var(--font-display)",
          fontSize: 54,
          fontWeight: 900,
          lineHeight: 0.95,
          letterSpacing: "-0.03em",
          marginBottom: 16,
          color: "var(--color-cream)",
        }}
      >
        not a vibe.
        <br />
        <em style={{ color: "var(--color-yellow)" }}>a thesis.</em>
      </h2>

      <p
        style={{
          fontSize: 17,
          opacity: 0.55,
          marginBottom: 72,
          maxWidth: 520,
          color: "var(--color-cream)",
        }}
      >
        every decision below has a source, and that's the whole point.
      </p>

      <div>
        {DECISIONS.map((d) => (
          <div
            key={d.num}
            style={{
              display: "grid",
              gridTemplateColumns: "40px 200px 1fr 1fr",
              gap: 16,
              padding: "24px 16px",
              borderBottom: "1px solid rgba(253,250,243,0.12)",
              alignItems: "start",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-accent)",
                fontSize: 11,
                fontWeight: 800,
                opacity: 0.3,
                paddingTop: 2,
                color: "var(--color-cream)",
              }}
            >
              {d.num}
            </span>

            <div>
              <div
                style={{
                  fontFamily: "var(--font-accent)",
                  fontWeight: 700,
                  fontSize: 15,
                  color: "var(--color-cream)",
                  marginBottom: 8,
                  letterSpacing: "-0.01em",
                }}
              >
                {d.element}
              </div>
              <span
                style={{
                  display: "inline-block",
                  background: "var(--color-yellow)",
                  color: "var(--color-plum)",
                  padding: "3px 10px",
                  borderRadius: "var(--radius-tag)",
                  fontSize: 11,
                  fontWeight: 700,
                }}
              >
                {d.tag}
              </span>
            </div>

            <div
              style={{
                fontSize: 14,
                lineHeight: 1.65,
                opacity: 0.75,
                color: "var(--color-cream)",
              }}
            >
              {d.decision}
            </div>

            <div
              style={{
                fontSize: 13,
                lineHeight: 1.65,
                opacity: 0.5,
                fontStyle: "italic",
                color: "var(--color-cream)",
              }}
            >
              <strong
                style={{
                  display: "block",
                  fontSize: 10,
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  color: "var(--color-lime)",
                  opacity: 1,
                  fontStyle: "normal",
                  marginBottom: 4,
                }}
              >
                citation
              </strong>
              {d.citation}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
