/** Recherche dans le catalogue : sans accents ni casse, tous les mots de la requête doivent apparaître. */

/** « Sécurité » devient « securite ». */
export const normalize = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

/** Mots de la requête (au plus 8, ceux d'une lettre ignorés). */
export function searchTerms(query: string | undefined): string[] {
  return normalize(query ?? "")
    .split(/[^a-z0-9+#.]+/)
    .filter((w) => w.length > 1)
    .slice(0, 8);
}

type Searchable = {
  title: string;
  tagline: string;
  description: string;
  domain: string;
  skills: string[];
  outcomes: string[];
};

/** Vrai si chaque mot figure dans le parcours (titre, accroche, domaine, compétences, objectifs, titres de modules ou de chapitres). */
export function matchesParcours(p: Searchable, terms: string[], titles: string[] = []): boolean {
  if (terms.length === 0) return true;
  const haystack = normalize([p.title, p.tagline, p.description, p.domain, ...p.skills, ...p.outcomes, ...titles].join(" "));
  return terms.every((t) => haystack.includes(t));
}
