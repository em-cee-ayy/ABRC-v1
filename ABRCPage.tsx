/* ============================================================================
 * RETIRED — reference only. NOT the source of truth.
 *
 * This is the original single-page Framer monolith. The componentized
 * ABRC*.tsx section files are now authoritative (see CLAUDE.md § source-of-
 * truth). This file is kept unrefactored purely as a visual reference until
 * the 3-tab port completes, then it should be deleted. Do not edit it to add
 * behavior, and do not copy its Framer imports / emoji / Title Case / Google
 * Fonts @import — all of that has been corrected in the section components.
 * ==========================================================================*/
import { addPropertyControls } from "framer";
import { useState } from "react";

// ── DESIGN SYSTEM THEME COLORS ──
const C = {
  cream: "#F5EFE0",
  yellow: "#F5D547",
  terracotta: "#D94F3D",
  lime: "#B8D96E",
  plum: "#2D1B33",
  sky: "#8BBEE8",
  offwhite: "#FDFAF3",
} as const;

const NAV_LINKS = ["Overview", "Design System", "Decisions", "Brain Lab"];

const TICKER_TEXT =
  "✦ ANTI BRAIN ROT CLUB · STOP ROTTING, START LIVING · NEURO-INFORMED DESIGN · EVERY PIXEL HAS A CITATION · ROT SWAPS · BRAINY TECH · BRAIN REST LOGS · LEARNING IN PUBLIC · SIGNAL BOOST · ";

const META = [
  { label: "Role", value: "Design Engineer" },
  { label: "Timeline", value: "2025 – Ongoing" },
  { label: "Platforms", value: "TikTok · LinkedIn · Substack · Instagram" },
];

const SKILLS = [
  "Neuro-informed design",
  "Design systems",
  "React / Framer",
  "Full-stack engineering",
  "Content architecture",
  "AI integration",
];

const ABOUT_BODY = [
  "Most design systems document WHAT was built. ABRC documents WHY every pixel serves the human brain. The documentation is the portfolio piece, and the website proves the thesis by existing.",
  "ABRC is a live neuro-design case study with growing community reach across five platforms, and it's built on Attention Restoration Theory, dopamine-associated color psychology, Miller's Law, and biological motion curves",
  "The design engineering challenge wasn't just aesthetic - it was epistemic: how do you build a system where every decision is simultaneously defensible to a neuroscientist, beautiful to a designer, and resonant to a Gen Z audience?",
];

const COLORS = [
  {
    name: "Cream",
    hex: "#F5EFE0",
    reason:
      "Reduces visual cortex baseline arousal vs. pure white. Lowers perceived cognitive load during reading.",
  },
  {
    name: "Yellow",
    hex: "#F5D547",
    reason:
      "Dopamine-associated color that triggers approach motivation. Reserved exclusively for CTAs and primary actions.",
  },
  {
    name: "Terracotta",
    hex: "#D94F3D",
    reason:
      "Activates threat-detection pathway - drives attention without triggering anxiety spiral. Alerts only.",
  },
  {
    name: "Lime",
    hex: "#B8D96E",
    reason:
      "Nature-proximate hue - activates restoration pathway. Used for growth and positive signal states.",
  },
  {
    name: "Plum",
    hex: "#2D1B33",
    reason:
      "High-contrast dark anchor. Visual stability without the harshness of pure black. Reduces eye strain.",
  },
  {
    name: "Sky",
    hex: "#8BBEE8",
    reason:
      "Blue-sky hue associated with expanded thinking and openness. Used for exploratory content states.",
  },
];

const DECISIONS = [
  {
    num: "01",
    element: "Cream base",
    tag: "Color",
    decision:
      "#F5EFE0 instead of high-frequency #FFFFFF. reduces baseline arousal in the visual cortex, providing a softer entry for the reading brain.",
    citation:
      "Valdez & Mehrabian (1994). Effects of color on emotions. Journal of Experimental Psychology.",
  },
  {
    num: "02",
    element: "Content chunking",
    tag: "Spacing",
    decision:
      "Section spacing follows Miller's Law — content in 7±2 units to match working memory capacity.",
    citation:
      "Miller, G.A. (1956). The magical number seven. Psychological Review, 63(2), 81–97.",
  },
  {
    num: "03",
    element: "Toast timing",
    tag: "Motion",
    decision:
      "All toast notifications dismiss in under 4 seconds, which is before the irritation response window triggers.",
    citation:
      "Nielsen, J. (1993 / 2010 update). Response Times: The 3 Important Limits. Nielsen Norman Group.",
  },
  {
    num: "04",
    element: "Animation easing",
    tag: "Motion",
    decision:
      "All easing curves match biological motion patterns so that the brain predicts natural movement and relaxes into it.",
    citation:
      "Johansson, G. (1973). Visual perception of biological motion. Perception & Psychophysics.",
  },
  {
    num: "05",
    element: "Line length",
    tag: "Typography",
    decision:
      "Text containers capped at 65 characters per line - the ideal typographic threshold to support continuous saccades without line-skipping errors.",
    citation:
      "Dyson, M. C. (2004). How physical characteristics of text influence readability. Information Design Journal.",
  },
  {
    num: "06",
    element: "Section pacing",
    tag: "Architecture",
    decision:
      "Interface structural blocks designed around the 90-minute ultradian peak rhythm, utilizing deliberate macro-breaks to match natural human attention dips.",
    citation:
      "Kleitman, N. (1982). Basic rest-activity cycle — 22 years later. Sleep, 5(4), 311–317.",
  },
  {
    num: "07",
    element: "Yellow CTAs",
    tag: "Color",
    decision:
      "#F5D547 leverages high-frequency luminance; warm spectrum anchors generate prompt attentional draw and catalyze approach-motivation actions.",
    citation:
      "Elliot, A.J. & Maier, M.A. (2014). Color psychology. Annual Review of Psychology, 65.",
  },
  {
    num: "08",
    element: "Skeleton loaders",
    tag: "Interaction",
    decision:
      "Animated skeletons on all async loads - perceptual gap theory makes waits feel up to 30% shorter.",
    citation:
      "Doherty, W. J. & Thadhani, A. J. (1982). The Economic Value of Rapid Response Time. IBM Report.",
  },
];

const PILLARS = [
  {
    emoji: "🔄",
    name: "Rot Swaps",
    desc: "Replace mindless consumption habits with intentional, cognitively nourishing alternatives.",
    pct: "40%",
    accent: C.terracotta,
  },
  {
    emoji: "⚡️",
    name: "Brainy Tech",
    desc: "AI tools, workflows, and tech products filtered through a neuroscience lens.",
    pct: "25%",
    accent: C.yellow,
  },
  {
    emoji: "🌿",
    name: "Brain Rest Logs",
    desc: "Honest documentation of rest, recovery, and nervous system regulation practices.",
    pct: "15%",
    accent: C.lime,
  },
  {
    emoji: "📖",
    name: "Learning in Public",
    desc: "Real-time documentation of building ABRC, learning AI engineering, and career pivots.",
    pct: "15%",
    accent: C.sky,
  },
  {
    emoji: "📡",
    name: "Signal Boost",
    desc: "Curating and amplifying creators doing neuro-informed work across platforms.",
    pct: "5%",
    accent: C.plum,
  },
];

const TOOLS = [
  {
    icon: "🧮",
    name: "Cognitive Load Scorer",
    desc: "Paste any content → get a Brain Rot vs. Brain Growth score",
  },
  {
    icon: "🎨",
    name: "Brain Environment Generator",
    desc: "Describe a mental state → receive a full themed environment",
  },
  {
    icon: "🔄",
    name: "Rot Swap Suggester",
    desc: "Input a rotting habit → get 3 brain-nourishing alternatives",
  },
];

const MASCOT_SRC =
  /* will send the actual image later */ "https://i.imgur.com/0Z6k1gG.png";
interface Chip {
  delay: any;
  label: string;
  bg: string;
  color: string;
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
}

const CHIPS: Chip[] = [
  {
    label: "🧠 Neuro-informed",
    bg: C.lime,
    color: C.plum,
    top: "8%",
    left: "-6%",
    delay: undefined,
  },
  {
    label: "✦ Cited design",
    bg: C.sky,
    color: C.plum,
    top: "18%",
    right: "-8%",
    delay: undefined,
  },
  {
    label: "↑ Stop rotting",
    bg: C.terracotta,
    color: "#fff",
    bottom: "22%",
    left: "-10%",
    delay: undefined,
  },
  {
    label: "🔬 Evidence-based",
    bg: C.yellow,
    color: C.plum,
    bottom: "12%",
    right: "-6%",
    delay: undefined,
  },
];

const DEMO_TEXT =
  "Swipe right. Double tap. You won't believe what happened next. This ONE hack changed everything. POV: when your algorithm knows you better than you know yourself. 🤯🤯🤯";

export default function ABRCPage(props: any) {
  const [scored, setScored] = useState(false);
  const [rot, setRot] = useState(0);
  const [grow, setGrow] = useState(0);

  const runScorer = () => {
    setScored(true);
    let r = 0;
    let g = 0;
    const iv = setInterval(() => {
      r = Math.min(r + 3, 87);
      g = Math.min(g + 1, 13);
      setRot(r);
      setGrow(g);
      if (r >= 87 && g >= 13) clearInterval(iv);
    }, 25);
  };

  return (
    <div
      style={{
        ...props.style,
        background: C.cream,
        width: "100%",
        overflowX: "hidden",
      }}
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `
                @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@700;800&family=Syne:wght@400;600;700;800&family=Instrument+Sans:ital,wght@0,400;0,500;0,600;1,400&family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,700;0,9..144,900;1,9..144,300;1,9..144,700&display=swap');

                @keyframes abrcFadeDown { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); } }
                @keyframes abrcFadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
                @keyframes abrcScaleIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
                @keyframes abrcMarquee { from { transform: translateX(0%); } to { transform: translateX(-50%); } }
                @keyframes abrcBlobMorph {
                    0%, 100% { border-radius: 60% 40% 55% 45% / 50% 60% 40% 50%; }
                    33%      { border-radius: 40% 60% 45% 55% / 60% 40% 55% 45%; }
                    66%      { border-radius: 55% 45% 60% 40% / 45% 55% 50% 50%; }
                }
                @keyframes abrcMascotFloat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
                @keyframes abrcChipFloat { 0%, 100% { transform: translateY(0) rotate(-1deg); } 50% { transform: translateY(-8px) rotate(1deg); } }

                .color-card-hover { transition: transform 0.2s ease, box-shadow 0.2s ease; }
                .color-card-hover:hover { transform: translate(-2px, -4px); box-shadow: 6px 6px 0px #2D1B33 !important; }
                .pillar-card-hover { transition: transform 0.2s ease; }
                .pillar-card-hover:hover { transform: translateY(-8px); }
                .abrc-tool-card { transition: transform 0.2s ease; }
                .abrc-tool-card:hover { transform: translateX(6px); }
                
                .abrc-ticker-wrap { display: flex; overflow: hidden; white-space: nowrap; background: #2D1B33; padding: 14px 0; width: 100%; }
                .abrc-ticker-inner { display: inline-block; font-family: 'Syne', sans-serif; font-size: 14px; fontWeight: 700; color: #F5D547; animation: abrcMarquee 22s linear infinite; }
                .abrc-anim-fade-up { animation: abrcFadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) both; }
                .abrc-anim-scale-in { animation: abrcScaleIn 0.7s cubic-bezier(0.16, 1, 0.3, 1) both; }
            `,
        }}
      />

      {/* 1. NAVIGATION BAR COMPONENT */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "20px 48px",
          background: C.cream,
          borderBottom: `1.5px solid ${C.plum}`,
          boxSizing: "border-box",
        }}
      >
        <span
          style={{
            fontFamily: "'Fraunces', serif",
            fontWeight: 900,
            fontSize: 26,
            letterSpacing: "-0.02em",
            color: C.plum,
            lineHeight: 1,
          }}
        >
          ABRC<span style={{ color: C.terracotta }}>™</span>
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
                href={`#${link.toLowerCase().replace(" ", "-")}`}
                style={{
                  fontFamily: "'Instrument Sans', sans-serif",
                  fontSize: 13,
                  fontWeight: 500,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: C.plum,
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
            fontFamily: "'Poppins', sans-serif",
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            background: C.plum,
            color: C.cream,
            padding: "6px 14px",
            borderRadius: 100,
          }}
        >
          design engineer
        </div>
      </nav>

      {/* 2. HERO COMPONENT */}
      <section
        style={{
          minHeight: "100vh",
          padding: "160px 48px 80px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 48,
          alignItems: "center",
          position: "relative",
          boxSizing: "border-box",
        }}
      >
        <div style={{ position: "relative", zIndex: 2 }}>
          <div
            className="abrc-anim-fade-up"
            style={{
              animationDelay: "0.1s",
              display: "inline-flex",
              background: C.yellow,
              padding: "6px 16px",
              borderRadius: 100,
              fontSize: 12,
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 700,
              textTransform: "uppercase",
              marginBottom: 32,
              color: C.plum,
            }}
          >
            ✦ Portfolio Case Study · Design Engineering
          </div>
          <h1
            className="abrc-anim-fade-up"
            style={{
              animationDelay: "0.2s",
              fontFamily: "'Fraunces', serif",
              fontSize: 72,
              fontWeight: 900,
              lineHeight: "1.15",
              letterSpacing: "-0.03em",
              color: C.plum,
              margin: "0 0 28px 0",
            }}
          >
            <span
              style={{
                color: C.terracotta,
                fontStyle: "italic",
                display: "inline-block",
                marginBottom: 4,
              }}
            >
              Stop rotting,
            </span>
            <br />
            <span
              style={{
                background: C.yellow,
                padding: "2px 10px",
                borderRadius: 6,
                display: "inline-block",
                marginBottom: 8,
              }}
            >
              start
            </span>
            <br />
            <span style={{ display: "inline-block" }}>living.</span>
          </h1>
          <p
            className="abrc-anim-fade-up"
            style={{
              animationDelay: "0.3s",
              fontSize: 17,
              lineHeight: 1.65,
              color: C.plum,
              opacity: 0.7,
              maxWidth: 480,
              marginBottom: 40,
            }}
          >
            ABRC is not just a personal portfolio website - it's a live argument
            for neuro-informed design. Every pixel, every color, every animation
            easing has a citation.
          </p>
        </div>

        <div
          className="abrc-anim-scale-in"
          style={{
            animationDelay: "0.2s",
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 440,
              height: 440,
              background: C.yellow,
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              animation: "abrcBlobMorph 8s ease-in-out infinite",
              border: `1.5px solid ${C.plum}`,
            }}
          >
            <img
              src={MASCOT_SRC}
              alt="ABRC Brain Mascot"
              style={{
                width: 320,
                height: 320,
                objectFit: "contain",
                position: "relative",
                zIndex: 2,
                filter: "drop-shadow(0 12px 32px rgba(45,27,51,0.18))",
                animation: "abrcMascotFloat 4s ease-in-out infinite",
              }}
            />
          </div>
          {CHIPS.map((chip, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                background: chip.bg,
                color: chip.color,
                border: `1.5px solid ${C.plum}`,
                borderRadius: 12,
                padding: "10px 16px",
                fontSize: 12,
                fontWeight: 600,
                fontFamily: "'Poppins', sans-serif",
                whiteSpace: "nowrap",
                boxShadow: `3px 3px 0 ${C.plum}`,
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

      {/* 3. TICKER COMPONENT */}
      <div className="abrc-ticker-wrap">
        <div className="abrc-ticker-inner">
          {TICKER_TEXT}
          {TICKER_TEXT}
        </div>
      </div>

      {/* 4. ABOUT COMPONENT */}
      <section
        id="overview"
        style={{
          padding: "100px 48px",
          background: C.offwhite,
          borderTop: `1.5px solid ${C.plum}`,
          borderBottom: `1.5px solid ${C.plum}`,
          fontFamily: "'Instrument Sans', sans-serif",
          boxSizing: "border-box",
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
          <div>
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
                    textTransform: "uppercase",
                    opacity: 0.4,
                    marginBottom: 10,
                    color: C.plum,
                  }}
                >
                  {item.label}
                </div>
                <div
                  style={{
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 700,
                    fontSize: 15,
                    color: C.plum,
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
                  textTransform: "uppercase",
                  opacity: 0.4,
                  marginBottom: 12,
                  color: C.plum,
                }}
              >
                Skills
              </div>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 6,
                }}
              >
                {SKILLS.map((s) => (
                  <span
                    key={s}
                    style={{
                      background: C.plum,
                      color: C.cream,
                      padding: "4px 12px",
                      borderRadius: 100,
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
            <h2
              style={{
                fontFamily: "'Fraunces', serif",
                fontSize: 48,
                fontWeight: 700,
                lineHeight: 1.1,
                color: C.plum,
                marginBottom: 28,
              }}
            >
              What if every design decision had a reason, and you published it?
            </h2>
            {ABOUT_BODY.map((p, i) => (
              <p
                key={i}
                style={{
                  fontSize: 17,
                  lineHeight: 1.75,
                  opacity: 0.72,
                  marginBottom: 24,
                  color: C.plum,
                }}
              >
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* 5. COLOR SYSTEM COMPONENT */}
      <section
        id="design-system"
        style={{
          padding: "100px 48px",
          background: C.cream,
          fontFamily: "'Instrument Sans', sans-serif",
        }}
      >
        <h2
          style={{
            fontFamily: "'Fraunces', serif",
            fontSize: 44,
            fontWeight: 900,
            color: C.plum,
            marginBottom: 60,
          }}
        >
          Color and cognition are the same thing.
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 24,
          }}
        >
          {COLORS.map((c) => (
            <div
              key={c.name}
              className="color-card-hover"
              style={{
                borderRadius: 16,
                border: `1.5px solid ${C.plum}`,
                background: C.offwhite,
                padding: 24,
                boxShadow: `3px 3px 0px ${C.plum}`,
              }}
            >
              <div
                style={{
                  height: 100,
                  background: c.hex,
                  borderRadius: 8,
                  marginBottom: 16,
                }}
              />
              <div
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 700,
                  fontSize: 16,
                  color: C.plum,
                }}
              >
                {c.name}
              </div>
              <div
                style={{
                  fontSize: 13,
                  opacity: 0.7,
                  marginTop: 8,
                }}
              >
                {c.reason}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. DECISIONS COMPONENT */}
      <section
        id="decisions"
        style={{
          padding: "100px 48px",
          background: C.plum,
          color: C.cream,
          fontFamily: "'Instrument Sans', sans-serif",
        }}
      >
        <h2
          style={{
            fontFamily: "'Fraunces', serif",
            fontSize: 54,
            fontWeight: 900,
            color: C.cream,
            marginBottom: 48,
          }}
        >
          Not a vibe. <span style={{ color: C.yellow }}>A thesis.</span>
        </h2>
        {DECISIONS.map((d) => (
          <div
            key={d.num}
            style={{
              display: "grid",
              gridTemplateColumns: "80px 200px 1fr 1fr",
              gap: 16,
              padding: "24px 0",
              borderBottom: "1px solid rgba(253,250,243,0.12)",
            }}
          >
            <span
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 800,
                opacity: 0.3,
              }}
            >
              {d.num}
            </span>
            <div
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 700,
              }}
            >
              {d.element}
            </div>
            <div style={{ opacity: 0.85 }}>{d.decision}</div>
            <div style={{ opacity: 0.5, fontStyle: "italic" }}>
              {d.citation}
            </div>
          </div>
        ))}
      </section>

      {/* 7. PILLARS COMPONENT */}
      <section
        style={{
          padding: "100px 48px",
          background: C.cream,
          fontFamily: "'Instrument Sans', sans-serif",
        }}
      >
        <h2
          style={{
            fontFamily: "'Fraunces', serif",
            fontSize: 48,
            fontWeight: 900,
            color: C.plum,
            marginBottom: 48,
          }}
        >
          Five pillars. One mission.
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
                border: `1.5px solid ${C.plum}`,
                borderRadius: 20,
                padding: 24,
                background: C.offwhite,
                boxShadow: `3px 3px 0px ${C.plum}`,
              }}
            >
              <div style={{ fontSize: 32, marginBottom: 12 }}>{p.emoji}</div>
              <div
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 700,
                  fontSize: 14,
                  color: C.plum,
                }}
              >
                {p.name}
              </div>
              <div
                style={{
                  fontSize: 12,
                  opacity: 0.7,
                  marginTop: 8,
                }}
              >
                {p.desc}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. BRAIN LAB COMPONENT */}
      <section
        id="brain-lab"
        style={{
          padding: "100px 48px",
          background: C.yellow,
          fontFamily: "'Instrument Sans', sans-serif",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 80,
            alignItems: "center",
          }}
        >
          <div>
            <h2
              style={{
                fontFamily: "'Fraunces', serif",
                fontSize: 56,
                fontWeight: 900,
                color: C.plum,
                marginBottom: 24,
              }}
            >
              Tools that put your brain first.
            </h2>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              {TOOLS.map((t) => (
                <div
                  key={t.name}
                  className="abrc-tool-card"
                  style={{
                    background: C.plum,
                    color: C.cream,
                    padding: "16px 22px",
                    borderRadius: 12,
                    display: "flex",
                    gap: 14,
                    cursor: "pointer",
                  }}
                >
                  <span>{t.icon}</span>
                  <div>
                    <div
                      style={{
                        fontFamily: "'Poppins', sans-serif",
                        fontWeight: 700,
                        color: C.cream,
                      }}
                    >
                      {t.name}
                    </div>
                    <div
                      style={{
                        opacity: 0.6,
                        fontSize: 12,
                        color: C.cream,
                      }}
                    >
                      {t.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div
            style={{
              background: C.plum,
              borderRadius: 24,
              padding: 32,
            }}
          >
            <textarea
              defaultValue={DEMO_TEXT}
              style={{
                background: "rgba(253,250,243,0.08)",
                border: "1px solid rgba(253,250,243,0.2)",
                borderRadius: 12,
                padding: 16,
                color: C.cream,
                width: "100%",
                height: 100,
                resize: "none",
                marginBottom: 16,
              }}
            />
            <button
              onClick={runScorer}
              style={{
                background: C.yellow,
                color: C.plum,
                border: "none",
                padding: "14px 24px",
                borderRadius: 100,
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 800,
                cursor: "pointer",
                width: "100%",
              }}
            >
              Score this content →
            </button>
            {scored && (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 12,
                  marginTop: 20,
                }}
              >
                <div
                  style={{
                    background: "rgba(253,250,243,0.07)",
                    padding: 16,
                    borderRadius: 12,
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      color: C.cream,
                      fontSize: 10,
                      opacity: 0.5,
                    }}
                  >
                    BRAIN ROT
                  </div>
                  <div
                    style={{
                      fontFamily: "'Fraunces', serif",
                      fontSize: 36,
                      fontWeight: 900,
                      color: C.terracotta,
                    }}
                  >
                    {rot}
                  </div>
                </div>
                <div
                  style={{
                    background: "rgba(253,250,243,0.07)",
                    padding: 16,
                    borderRadius: 12,
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      color: C.cream,
                      fontSize: 10,
                      opacity: 0.5,
                    }}
                  >
                    BRAIN GROWTH
                  </div>
                  <div
                    style={{
                      fontFamily: "'Fraunces', serif",
                      fontSize: 36,
                      fontWeight: 900,
                      color: C.lime,
                    }}
                  >
                    {grow}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 9. FOOTER COMPONENT */}
      <footer
        style={{
          background: C.plum,
          padding: "60px 48px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1.5px solid rgba(253,250,243,0.15)",
          fontFamily: "'Instrument Sans', sans-serif",
          boxSizing: "border-box",
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: 36,
              fontWeight: 900,
              color: C.cream,
              lineHeight: 1,
            }}
          >
            ABRC<span style={{ color: C.yellow }}>™</span>
          </div>
          <div
            style={{
              fontSize: 14,
              color: C.cream,
              opacity: 0.45,
              marginTop: 8,
            }}
          >
            stop rotting, start living.
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <p
            style={{
              fontSize: 12,
              color: C.cream,
              opacity: 0.35,
              margin: 0,
            }}
          >
            portfolio case study by
          </p>
          <strong
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: 14,
              fontWeight: 700,
              color: C.yellow,
              display: "block",
              marginTop: 6,
            }}
          >
            mariah anderson · design engineer
          </strong>
        </div>
      </footer>
    </div>
  );
}

addPropertyControls(ABRCPage, {});
