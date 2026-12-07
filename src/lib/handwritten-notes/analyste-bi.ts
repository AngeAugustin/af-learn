import type { HandwrittenNotes } from "./types";

export const analysteBiNotes: HandwrittenNotes = {
  parcours: "analyste-bi",
  title: "Parcours Analyste BI",
  intro: [
    { text: "==Objectif== concevoir le modèle sémantique et les tableaux de bord qui pilotent l'entreprise" },
    { text: "((prérequis : tableur, lire un indicateur ; ni SQL ni DAX requis))" },
    { warning: "valider chaque chapitre avec au moins 75 % à l'éval" },
  ],
  modules: [
    {
      slug: "fondations",
      title: "Fondations de l'Analyste BI",
      doodle: "dashboard",
      lines: [
        { chapter: "le métier d'analyste BI" },
        { chapter: "l'écosystème décisionnel" },
        { chapter: "culture des ==KPI== et du pilotage" },
      ],
    },
    {
      slug: "donnees",
      title: "Données et SQL pour la BI",
      flow: ["sources", "Power Query", "contrôle qualité", "publication"],
      lines: [
        { chapter: "sources et préparation légère" },
        { chapter: "SQL pour les rapports" },
        { chapter: "transformations ++Power Query++" },
        { chapter: "qualité des données avant publication" },
      ],
    },
    {
      slug: "modelisation",
      title: "Modélisation pour la BI",
      doodle: "star-schema",
      lines: [
        { chapter: "étoile, flocon et ==grain== du fait" },
        { chapter: "relations, cardinalités et filtres" },
        { chapter: "mesures, dimensions dégénérées et SCD" },
        { chapter: "bonnes pratiques du modèle sémantique" },
      ],
    },
    {
      slug: "dax",
      title: "DAX et calculs métier",
      newSheet: true,
      lines: [
        { chapter: "les fondamentaux du DAX" },
        { chapter: "contexte de filtre et !!CALCULATE!!" },
        { chapter: "time intelligence ((N vs N-1))" },
        { chapter: "mesures avancées et patterns DAX" },
      ],
    },
    {
      slug: "dashboards",
      title: "Tableaux de bord et expérience",
      doodle: "bar-chart",
      lines: [
        { chapter: "principes d'un tableau de bord" },
        { chapter: "choisir le bon visuel ~~jauge partout~~" },
        { chapter: "navigation, filtres et exploration" },
        { chapter: "accessibilité et performance du rapport" },
      ],
    },
    {
      slug: "outils",
      title: "Outils BI en pratique",
      lines: [
        { chapter: "Power BI de bout en bout" },
        { chapter: "Tableau : dimensions, mesures, calculs de niveau" },
        { chapter: "Looker et LookML, une intro" },
      ],
    },
    {
      slug: "semantique",
      title: "Couche sémantique et self-service",
      doodle: "shield",
      newSheet: true,
      lines: [
        { chapter: "la couche sémantique = une seule définition par chiffre" },
        { chapter: "==certifier== un jeu de données" },
        { chapter: "gouverner le libre-service" },
      ],
    },
    {
      slug: "adoption",
      title: "Storytelling, adoption et organisation",
      doodle: "workshop",
      lines: [
        { chapter: "storytelling pour un comité de direction" },
        { chapter: "animer une revue d'indicateurs" },
        { chapter: "un centre d'excellence BI" },
      ],
    },
    {
      slug: "projet",
      title: "Projet de pilotage",
      lines: [
        { chapter: "cadrer un besoin métier" },
        { chapter: "modèle et mesures d'un cas retail" },
        { chapter: "maquetter et certifier le rapport" },
        { project: "Projet final : piloter un réseau de magasins" },
      ],
    },
  ],
  remember: "À retenir : un bon tableau de bord répond à une ==décision==, pas à toutes les questions.",
  signoff: "keep it simple ✓",
};
