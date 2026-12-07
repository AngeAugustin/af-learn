import { aiEngineeringNotes } from "./ai-engineering";
import { analysteBiNotes } from "./analyste-bi";
import { biEngineerNotes } from "./bi-engineer";
import { businessAnalystNotes } from "./business-analyst";
import { cybersecuriteNotes } from "./cybersecurite";
import { dataAnalystNotes } from "./data-analyst";
import { dataEngineeringNotes } from "./data-engineering";
import { dataScientistNotes } from "./data-scientist";
import { devopsNotes } from "./devops";
import { fullstackVibeCodingNotes } from "./fullstack-vibe-coding";
import { marketingDigitalNotes } from "./marketing-digital";
import { productManagerNotes } from "./product-manager";
import { projectManagerNotes } from "./project-manager";
import { projetClaudeCodeNotes } from "./projet-claude-code";
import { projetCursorNotes } from "./projet-cursor";
import { specKitNotes } from "./spec-kit";
import type { HandwrittenNotes, NotesModule, Rich } from "./types";

export type { HandwrittenNotes, NotesModule, NoteLine, DoodleName, Rich } from "./types";

/** Notes manuscrites disponibles, par slug de parcours. */
const NOTES: Record<string, HandwrittenNotes> = Object.fromEntries(
  [
    aiEngineeringNotes,
    analysteBiNotes,
    biEngineerNotes,
    businessAnalystNotes,
    cybersecuriteNotes,
    dataAnalystNotes,
    dataEngineeringNotes,
    dataScientistNotes,
    devopsNotes,
    fullstackVibeCodingNotes,
    marketingDigitalNotes,
    productManagerNotes,
    projectManagerNotes,
    projetClaudeCodeNotes,
    projetCursorNotes,
    specKitNotes,
  ].map((n) => [n.parcours, n]),
);

export function getHandwrittenNotes(parcoursSlug: string): HandwrittenNotes | null {
  return NOTES[parcoursSlug] ?? null;
}

export function listHandwrittenNotes(): HandwrittenNotes[] {
  return Object.values(NOTES);
}

/** Nombre de chapitres d'un module : lignes « chapter » et « project ». */
export function countChapters(module: NotesModule): number {
  return module.lines.filter((l) => "chapter" in l || "project" in l).length;
}

/** Mention du haut de la première feuille, calculée à partir des notes. */
export function notesMeta(notes: HandwrittenNotes): string {
  const chapters = notes.modules.reduce((n, m) => n + countChapters(m), 0);
  return `mes notes · ${notes.modules.length} modules · ${chapters} chap.`;
}

/** Découpe les modules en feuilles de cahier, selon les marqueurs newSheet. */
export function splitIntoSheets(modules: NotesModule[]): NotesModule[][] {
  const sheets: NotesModule[][] = [[]];
  for (const m of modules) {
    if (m.newSheet && sheets[sheets.length - 1].length > 0) sheets.push([]);
    sheets[sheets.length - 1].push(m);
  }
  return sheets;
}

export type RichToken =
  | { kind: "plain"; text: string }
  | { kind: "highlight" | "highlight-blue" | "highlight-pink" | "strike" | "underline" | "aside"; text: string };

const MARKERS: [RegExp, RichToken["kind"]][] = [
  [/^==(.+?)==/, "highlight"],
  [/^\+\+(.+?)\+\+/, "highlight-blue"],
  [/^!!(.+?)!!/, "highlight-pink"],
  [/^~~(.+?)~~/, "strike"],
  [/^__(.+?)__/, "underline"],
  [/^\(\((.+?)\)\)/, "aside"],
];

/** Découpe un texte enrichi de cahier en segments typés. */
export function parseRich(input: Rich): RichToken[] {
  const tokens: RichToken[] = [];
  let plain = "";
  let i = 0;
  while (i < input.length) {
    const rest = input.slice(i);
    const hit = MARKERS.map(([re, kind]) => ({ m: re.exec(rest), kind })).find((x) => x.m);
    if (hit?.m) {
      if (plain) tokens.push({ kind: "plain", text: plain });
      plain = "";
      tokens.push({ kind: hit.kind, text: hit.m[1] } as RichToken);
      i += hit.m[0].length;
    } else {
      plain += input[i];
      i += 1;
    }
  }
  if (plain) tokens.push({ kind: "plain", text: plain });
  return tokens;
}
