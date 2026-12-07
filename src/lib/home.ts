/** Données éditoriales de la page d'accueil (sigles, postes visés, parcours mis en avant). */

/** Identifiant d'URL d'un domaine : « Sécurité » devient « securite » (filtre ?domaine= du catalogue). */
export const domainKey = (d: string) =>
  d
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Sigle affiché sur la carte de chaque parcours. */
export const SIGLES: Record<string, string> = {
  "ai-engineering": "IA",
  "data-engineering": "DE",
  "data-analyst": "DA",
  "data-scientist": "DS",
  cybersecurite: "SEC",
  "fullstack-vibe-coding": "DEV",
  devops: "OPS",
  "analyste-bi": "BI",
  "bi-engineer": "BIE",
  "product-manager": "PM",
  "project-manager": "CP",
  "business-analyst": "BA",
  "marketing-digital": "MKT",
  "projet-cursor": "CUR",
  "projet-claude-code": "CC",
  "spec-kit": "SK",
};

/** Ce à quoi le parcours prépare : la promesse « l'essentiel pour un premier poste ». */
export const JOBS: Record<string, string> = {
  "ai-engineering": "Premier poste d'AI Engineer",
  "data-engineering": "Premier poste de Data Engineer",
  "data-analyst": "Premier poste de Data Analyst",
  "data-scientist": "Premier poste de Data Scientist",
  cybersecurite: "Premier poste en cybersécurité",
  "fullstack-vibe-coding": "Premier poste de développeur fullstack",
  devops: "Premier poste d'ingénieur DevOps",
  "analyste-bi": "Premier poste d'Analyste BI",
  "bi-engineer": "Premier poste de BI Engineer",
  "product-manager": "Premier poste de Product Manager",
  "project-manager": "Premier poste de chef de projet",
  "business-analyst": "Premier poste de Business Analyst",
  "marketing-digital": "Premier poste en marketing digital",
  "projet-cursor": "Livrer un vrai projet avec Cursor",
  "projet-claude-code": "Livrer un vrai projet avec Claude Code",
  "spec-kit": "Piloter un agent de code par la spec",
};

/** Les quatre parcours mis en avant sur l'accueil, un par grand domaine. */
export const FEATURED = ["ai-engineering", "data-analyst", "cybersecurite", "fullstack-vibe-coding"];
