import type { HandwrittenNotes } from "./types";

export const biEngineerNotes: HandwrittenNotes = {
  parcours: "bi-engineer",
  title: "Parcours BI Engineer",
  intro: [
    { text: "==Objectif== construire la couche analytique que les analystes consomment sans la réinventer" },
    { text: "((prérequis : SELECT, jointures, GROUP BY ; ni dbt ni modèle sémantique requis))" },
    { warning: "valider chaque chapitre avec au moins 75 % à l'éval" },
  ],
  modules: [
    {
      slug: "fondations",
      title: "Fondations du BI Engineer",
      flow: ["sources", "mart", "modèle sémantique", "rapports"],
      lines: [
        { chapter: "le métier de BI Engineer" },
        { chapter: "la chaîne analytique" },
        { chapter: "le ==contrat== avec les analystes" },
      ],
    },
    {
      slug: "sql",
      title: "SQL pour les marts",
      doodle: "sql-table",
      lines: [
        { chapter: "le SQL des marts" },
        { chapter: "==grain== et agrégats" },
        { chapter: "fenêtres pour la BI" },
        { chapter: "qualité du SQL ((lisible, testé))" },
      ],
    },
    {
      slug: "modelisation",
      title: "Modèle analytique implémenté",
      doodle: "star-schema",
      lines: [
        { chapter: "implémenter l'étoile" },
        { chapter: "dimensions et historique ((SCD))" },
        { chapter: "additivité des faits ~~tout se somme~~" },
      ],
    },
    {
      slug: "dbt",
      title: "dbt pour la BI",
      newSheet: true,
      flow: ["staging", "intermediate", "marts"],
      lines: [
        { chapter: "modèles dbt en trois couches" },
        { chapter: "tests et ==contrat de colonnes==" },
        { chapter: "incrémental et snapshots" },
      ],
    },
    {
      slug: "semantique",
      title: "Couche sémantique",
      doodle: "padlock",
      lines: [
        { chapter: "le modèle sémantique au-dessus du mart" },
        { chapter: "mesures et taux dans la couche" },
        { chapter: "sécurité des lignes par région ((RLS))" },
      ],
    },
    {
      slug: "performance",
      title: "Performance",
      lines: [
        { chapter: "rafraîchir par partitions" },
        { chapter: "agrégats pour la direction" },
        { chapter: "import ou ++requête directe++ ?" },
      ],
    },
    {
      slug: "qualite",
      title: "Qualité et intégration continue",
      doodle: "checklist",
      newSheet: true,
      lines: [
        { chapter: "!!réconcilier!! le CA du mart avec la finance" },
        { chapter: "intégration continue des modèles BI" },
        { chapter: "fraîcheur promise du mart" },
      ],
    },
    {
      slug: "livraison",
      title: "Livraison",
      flow: ["dev", "recette", "production"],
      lines: [
        { chapter: "dev, recette et production BI" },
        { chapter: "déployer le modèle sémantique" },
        { chapter: "faire ==adopter== le mart par les analystes" },
      ],
    },
    {
      slug: "projet",
      title: "Mart certifié",
      lines: [
        { chapter: "cadrer le mart des ventes Halte" },
        { chapter: "construire la couche du mart" },
        { project: "Projet guidé : le mart des ventes Halte" },
      ],
    },
  ],
  remember: "À retenir : un chiffre, ==une seule définition==, testée et réconciliée avant d'être publiée.",
  signoff: "keep it certified ✓",
};
