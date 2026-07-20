/* ============================================================
   abrc mascot manifest — the walking brain and its expressions.
   every import goes through vite's asset pipeline (hashed urls,
   build-time validation). design-dna rule: the mascot appears at
   ONE scale per screen, never as background texture, never
   duplicated. tab-01's mascot row (row-5) will consume this map.
   ============================================================ */

import main from "./assets/mascots/brain-mascot-main.svg";
import cute from "./assets/mascots/cute-brain.svg";
import sad from "./assets/mascots/sad-brain.svg";
import fit from "./assets/mascots/fit-brain.svg";
import peace from "./assets/mascots/peace-brain.svg";
import peaceSign from "./assets/mascots/peace-sign-brain.svg";
import noodle from "./assets/mascots/noodle-brain.svg";
import whimsical from "./assets/mascots/whimsical-brain.svg";
import flower from "./assets/mascots/flower-brain.svg";
import green from "./assets/mascots/green-brain.svg";
import yellow from "./assets/mascots/yellow-brain.svg";

export {
  main,
  cute,
  sad,
  fit,
  peace,
  peaceSign,
  noodle,
  whimsical,
  flower,
  green,
  yellow,
};

/** expression variants keyed by name — for the future tab-01 mascot row */
export const MASCOT_EXPRESSIONS = {
  cute,
  sad,
  fit,
  peace,
  peaceSign,
  noodle,
  whimsical,
  flower,
  green,
  yellow,
} as const;

export type MascotExpression = keyof typeof MASCOT_EXPRESSIONS;
