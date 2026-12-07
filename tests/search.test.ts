import { describe, expect, it } from "vitest";
import { matchesParcours, normalize, searchTerms } from "@/lib/search";

const parcours = {
  title: "Cybersécurité",
  tagline: "Comprendre les menaces et sécuriser les systèmes.",
  description: "",
  domain: "Sécurité",
  skills: ["Analyse de logs", "Pare-feu"],
  outcomes: [],
};

describe("recherche du catalogue", () => {
  it("ignore accents et casse", () => {
    expect(normalize("SÉCURITÉ")).toBe("securite");
    expect(searchTerms("  Cyber SÉCU  ")).toEqual(["cyber", "secu"]);
  });

  it("exige que tous les mots apparaissent", () => {
    expect(matchesParcours(parcours, searchTerms("securite logs"))).toBe(true);
    expect(matchesParcours(parcours, searchTerms("securite python"))).toBe(false);
  });

  it("cherche aussi dans les titres de modules et de chapitres", () => {
    expect(matchesParcours(parcours, searchTerms("forensique"), ["Réponse aux incidents et forensique"])).toBe(true);
  });

  it("laisse tout passer sans requête", () => {
    expect(matchesParcours(parcours, searchTerms(""))).toBe(true);
  });
});
