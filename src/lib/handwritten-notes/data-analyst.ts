import type { HandwrittenNotes } from "./types";

export const dataAnalystNotes: HandwrittenNotes = {
  parcours: "data-analyst",
  title: "Parcours Data Analyst",
  intro: [
    { text: "==Objectif== transformer une question métier en analyse fiable, visualisée et actionnable" },
    { text: "((prérequis : tableur, pourcentages, lire un graphique ; ni SQL ni Python requis))" },
    { warning: "valider chaque chapitre avec au moins 75 % à l'éval" },
  ],
  modules: [
    {
      slug: "fondations",
      title: "Fondations du Data Analyst",
      doodle: "target",
      lines: [
        { chapter: "le métier → aider à décider, pas juste compter" },
        { chapter: "pensée analytique et ==cadrage== de la question" },
        { chapter: "Excel et Google Sheets, usage pro" },
      ],
    },
    {
      slug: "sql",
      title: "SQL pour l'analyse",
      doodle: "sql-table",
      lines: [
        { chapter: "SQL fondamental pour l'analyste" },
        { chapter: "jointures et agrégations" },
        { chapter: "fenêtres, ++CTE++ et sous-requêtes" },
        { chapter: "qualité et performance des requêtes" },
      ],
    },
    {
      slug: "python",
      title: "Python pour l'analyse",
      lines: [
        { chapter: "Python pour l'analyste" },
        { chapter: "Pandas et Polars ((tableaux de données))" },
        { chapter: "nettoyage et transformation" },
        { chapter: "automatiser une analyse → plus de copier-coller" },
      ],
    },
    {
      slug: "statistiques",
      title: "Statistiques pour décider",
      doodle: "bell-curve",
      newSheet: true,
      lines: [
        { chapter: "statistiques descriptives ((moyenne ≠ médiane))" },
        { chapter: "probabilités et distributions" },
        { chapter: "inférence, intervalles et ==tests==" },
        { chapter: "corrélation et régression simple" },
      ],
    },
    {
      slug: "visualisation",
      title: "Visualisation et storytelling",
      doodle: "bar-chart",
      lines: [
        { chapter: "principes de la data viz" },
        { chapter: "choisir le bon graphique ~~camembert 3D~~" },
        { chapter: "raconter une analyse qui fait ==décider==" },
      ],
    },
    {
      slug: "analyse-metier",
      title: "Analyse métier et domaines",
      doodle: "funnel",
      lines: [
        { chapter: "KPI et métriques produit" },
        { chapter: "entonnoir et ==rétention==" },
        { chapter: "lire la finance, le marketing, les opérations" },
        { chapter: "segments et cohortes d'inscription" },
      ],
    },
    {
      slug: "experimentation",
      title: "Expérimentation et causalité",
      newSheet: true,
      lines: [
        { chapter: "concevoir un ==test A/B==" },
        { chapter: "biais et pièges ((survie, Simpson…))" },
        { chapter: "corrélation ≠ !!causalité!!" },
      ],
    },
    {
      slug: "restitution",
      title: "Outils BI et restitution",
      doodle: "dashboard",
      lines: [
        { chapter: "premiers pas dans un outil BI" },
        { chapter: "des tableaux de bord qui font agir" },
        { chapter: "notes et slides pour les décideurs" },
      ],
    },
    {
      slug: "qualite-collaboration",
      title: "Qualité, éthique et collaboration",
      lines: [
        { chapter: "qualité des données, côté analyste" },
        { chapter: "éthique et ++RGPD++ dans l'analyse" },
        { chapter: "travailler avec les Data Engineers" },
      ],
    },
    {
      slug: "projet",
      title: "Du brief au livrable",
      flow: ["brief", "analyse", "relecture", "note de décision"],
      lines: [
        { chapter: "d'un brief à un livrable" },
        { chapter: "relire une analyse avec un œil critique" },
        { project: "Projet final : note de décision pour une appli d'abonnement" },
      ],
    },
  ],
  remember: "À retenir : une bonne analyse commence par une ==bonne question== et finit par une décision.",
  signoff: "keep asking why ✓",
};
