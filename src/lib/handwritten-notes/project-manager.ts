import type { HandwrittenNotes } from "./types";

export const projectManagerNotes: HandwrittenNotes = {
  parcours: "project-manager",
  title: "Parcours Project Manager",
  intro: [
    { text: "==Objectif== cadrer, planifier et mener un projet jusqu'à un résultat accepté" },
    { text: "((prérequis : avoir participé à un projet d'équipe, écrire clairement))" },
    { warning: "valider chaque chapitre avec au moins 75 % à l'éval" },
  ],
  modules: [
    {
      slug: "fondations",
      title: "Fondations du Project Manager",
      doodle: "network",
      lines: [
        { chapter: "le métier de project manager" },
        { chapter: "choisir un cycle : prédictif, agile, hybride" },
        { chapter: "les ==parties prenantes==" },
      ],
    },
    {
      slug: "cadrage",
      title: "Cadrage",
      doodle: "target",
      lines: [
        { chapter: "problème, objectifs, hypothèses" },
        { chapter: "périmètre et exigences" },
        { chapter: "prioriser et ==dire non==" },
        { chapter: "critères de succès" },
      ],
    },
    {
      slug: "planning",
      title: "Planification",
      doodle: "gantt",
      lines: [
        { chapter: "découper le livrable" },
        { chapter: "estimer ~~au doigt mouillé~~ sans promettre" },
        { chapter: "calendrier et jalons" },
        { chapter: "dépendances et !!chemin critique!!" },
      ],
    },
    {
      slug: "agile",
      title: "Agile et flux",
      doodle: "kanban",
      newSheet: true,
      lines: [
        { chapter: "rôles Scrum et place du project manager" },
        { chapter: "backlog, épopées et histoires" },
        { chapter: "les quatre rendez-vous du sprint" },
        { chapter: "Kanban, flux et ==limites d'en-cours==" },
      ],
    },
    {
      slug: "risques",
      title: "Risques, qualité et changements",
      lines: [
        { chapter: "risque (peut arriver) ≠ problème (est là)" },
        { chapter: "qualité et recette métier" },
        { chapter: "demandes de changement" },
      ],
    },
    {
      slug: "equipe",
      title: "Équipe et communication",
      doodle: "workshop",
      lines: [
        { chapter: "animer l'équipe projet" },
        { chapter: "compte-rendu et ++météo++ du projet" },
        { chapter: "ateliers et désaccords" },
      ],
    },
    {
      slug: "moyens",
      title: "Budget et fournisseurs",
      newSheet: true,
      lines: [
        { chapter: "suivre le budget ((sans faire la compta))" },
        { chapter: "choisir et suivre un intégrateur" },
        { chapter: "lire un engagement sans faire le juriste" },
      ],
    },
    {
      slug: "pilotage",
      title: "Pilotage et clôture",
      doodle: "dashboard",
      lines: [
        { chapter: "des indicateurs qui font ==décider==" },
        { chapter: "faire décider un comité de pilotage" },
        { chapter: "clôturer et laisser une suite qui a un nom" },
      ],
    },
    {
      slug: "projet",
      title: "Projet de bout en bout",
      flow: ["brief flou", "cadrage", "plan court", "pilotage"],
      lines: [
        { chapter: "cadrer à partir d'un brief flou" },
        { chapter: "un plan de management court" },
        { project: "Projet guidé : la refonte livraison de Halte" },
      ],
    },
  ],
  remember: "À retenir : un projet réussi, c'est un ==résultat accepté== par ceux qui l'ont demandé, pas un planning tenu.",
  signoff: "keep it moving ✓",
};
