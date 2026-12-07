import type { HandwrittenNotes } from "./types";

export const businessAnalystNotes: HandwrittenNotes = {
  parcours: "business-analyst",
  title: "Parcours Business Analyst",
  intro: [
    { text: "==Objectif== traduire un besoin métier en exigences claires, traçables et recettables" },
    { text: "((prérequis : avoir décrit un processus, écrire précisément))" },
    { warning: "valider chaque chapitre avec au moins 75 % à l'éval" },
  ],
  modules: [
    {
      slug: "fondations",
      title: "Fondations du Business Analyst",
      flow: ["besoin", "exigence", "solution", "recette"],
      lines: [
        { chapter: "le métier de business analyst" },
        { chapter: "les rôles autour du besoin" },
        { chapter: "le ==cycle d'une exigence==" },
      ],
    },
    {
      slug: "comprendre",
      title: "Comprendre le métier",
      doodle: "persona",
      lines: [
        { chapter: "décrire le processus métier" },
        { chapter: "acteurs et ==irritants==" },
        { chapter: "les indicateurs déjà mesurés" },
        { chapter: "photographier l'existant" },
      ],
    },
    {
      slug: "exigences",
      title: "Exigences",
      doodle: "document",
      lines: [
        { chapter: "les types d'exigences" },
        { chapter: "histoires et cas d'utilisation" },
        { chapter: "les ==critères d'acceptation==" },
        { chapter: "exigences non fonctionnelles ((perf, sécu…))" },
      ],
    },
    {
      slug: "modelisation",
      title: "Modélisation",
      newSheet: true,
      doodle: "network",
      lines: [
        { chapter: "modéliser le processus cible" },
        { chapter: "modéliser les informations" },
        { chapter: "parcours d'usage" },
        { chapter: "++règles de gestion++" },
      ],
    },
    {
      slug: "solution",
      title: "De l'écart à la solution",
      lines: [
        { chapter: "écarts entre l'existant et la cible" },
        { chapter: "options de solution ((toujours plusieurs))" },
        { chapter: "faisabilité et impacts" },
        { chapter: "ordre de grandeur" },
      ],
    },
    {
      slug: "collaboration",
      title: "Collaboration et traçabilité",
      doodle: "workshop",
      lines: [
        { chapter: "animer un atelier" },
        { chapter: "écrire ~~à peu près~~ sans ambiguïté" },
        { chapter: "garder la ==trace==" },
      ],
    },
    {
      slug: "recette",
      title: "Recette et changement",
      doodle: "checklist",
      newSheet: true,
      lines: [
        { chapter: "stratégie de recette métier" },
        { chapter: "du critère d'acceptation au cas de test" },
        { chapter: "conduite du changement au quai" },
      ],
    },
    {
      slug: "projet",
      title: "Dossier d'analyse",
      lines: [
        { chapter: "cadrer un besoin flou" },
        { chapter: "le dossier d'exigences court" },
        { project: "Projet guidé : le dossier de la réception" },
      ],
    },
  ],
  remember: "À retenir : une exigence est bonne quand on peut la ==tester== et dire d'où elle vient.",
  signoff: "keep it traceable ✓",
};
