import "./tokens.css";
import ABRCNav from "./components/ABRCNav";
import ABRCHero from "./components/ABRCHero";
import ABRCTicker from "./components/ABRCTicker";
import ABRCAbout from "./components/ABRCAbout";
import ABRCColorSystem from "./components/ABRCColorSystem";
import ABRCDecisions from "./components/ABRCDecisions";
import ABRCPillars from "./components/ABRCPillars";
import ABRCFooter from "./components/ABRCFooter";

/* single-scroll composition of the phase-0 sections — a visual
   verification harness for the refactor. the 3-tab spec app
   (component library / templates / neuro-lab) replaces this later. */
export default function App() {
  return (
    <div style={{ background: "var(--color-cream)", overflowX: "hidden" }}>
      <ABRCNav />
      <ABRCHero />
      <ABRCTicker />
      <ABRCAbout />
      <ABRCColorSystem />
      <ABRCDecisions />
      <ABRCPillars />
      <ABRCFooter />
    </div>
  );
}
