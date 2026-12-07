import { describe, expect, it } from "vitest";
import { loadAllParcours } from "@/lib/content/loader";
import { countChapters, listHandwrittenNotes, parseRich, splitIntoSheets } from "@/lib/handwritten-notes";

describe("notes manuscrites", () => {
  it("découpe les marqueurs de texte enrichi", () => {
    expect(parseRich("==MCP== → ~~faux~~ __vrai__ ((note))")).toEqual([
      { kind: "highlight", text: "MCP" },
      { kind: "plain", text: " → " },
      { kind: "strike", text: "faux" },
      { kind: "plain", text: " " },
      { kind: "underline", text: "vrai" },
      { kind: "plain", text: " " },
      { kind: "aside", text: "note" },
    ]);
    expect(parseRich("++a++ et !!b!!")).toEqual([
      { kind: "highlight-blue", text: "a" },
      { kind: "plain", text: " et " },
      { kind: "highlight-pink", text: "b" },
    ]);
    expect(parseRich("texte simple, 75 %")).toEqual([{ kind: "plain", text: "texte simple, 75 %" }]);
  });

  it("découpe les modules en feuilles selon newSheet", () => {
    const m = (slug: string, newSheet = false) => ({ slug, title: slug, lines: [], newSheet });
    expect(splitIntoSheets([m("a", true), m("b"), m("c", true)]).map((s) => s.map((x) => x.slug))).toEqual([
      ["a", "b"],
      ["c"],
    ]);
  });

  it("suit exactement les modules de parcours.yaml, dans l'ordre", () => {
    const all = loadAllParcours();
    for (const notes of listHandwrittenNotes()) {
      const parcours = all.find((p) => p.slug === notes.parcours);
      expect(parcours, notes.parcours).toBeDefined();
      expect(notes.modules.map((m) => m.slug)).toEqual(parcours!.modules.map((m) => m.slug));
      notes.modules.forEach((m, i) => {
        expect(countChapters(m), `${notes.parcours}/${m.slug}`).toBe(parcours!.modules[i].chapters.length);
      });
    }
  });

  it("couvre tous les parcours publiés", () => {
    const published = loadAllParcours()
      .filter((p) => p.status === "published")
      .map((p) => p.slug)
      .sort();
    expect(listHandwrittenNotes().map((n) => n.parcours).sort()).toEqual(published);
  });

  it("n'utilise jamais de tiret cadratin", () => {
    for (const notes of listHandwrittenNotes()) {
      expect(JSON.stringify(notes)).not.toContain(String.fromCharCode(0x2014));
    }
  });
});
