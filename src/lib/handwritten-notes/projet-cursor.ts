import type { HandwrittenNotes } from "./types";

export const projetCursorNotes: HandwrittenNotes = {
  parcours: "projet-cursor",
  title: "Un projet de bout en bout avec Cursor",
  intro: [
    { text: "==Objectif== mener un vrai produit dans l'éditeur, du brief au diff accepté" },
    { text: "((fil rouge : Atelier Sève, la réservation que Léa utilise))" },
    { warning: "valider chaque chapitre avec au moins 75 % à l'éval" },
  ],
  modules: [
    {
      slug: "fondations",
      title: "Le poste de travail",
      doodle: "laptop",
      lines: [
        { chapter: "ce que Cursor change dans un projet" },
        { chapter: "installer Cursor et ouvrir le dépôt" },
        { chapter: "les modes : ==Agent, Plan, Ask== et Tab" },
        { chapter: "complétion Tab et édition en ligne" },
      ],
    },
    {
      slug: "contexte",
      title: "Contexte et règles",
      lines: [
        { chapter: "le bon contexte avec ++@++ ((fichiers, docs))" },
        { chapter: "règles de projet et ==AGENTS.md==" },
        { chapter: "skills et commandes réutilisables" },
        { chapter: "tenir la fenêtre de contexte" },
      ],
    },
    {
      slug: "cadrage",
      title: "Cadrer avant de coder",
      flow: ["brief", "incréments", "mode Plan"],
      lines: [
        { chapter: "écrire le brief d'Atelier Sève" },
        { chapter: "découper en incréments" },
        { chapter: "passer par le mode Plan ~~coder direct~~" },
      ],
    },
    {
      slug: "construire",
      title: "Construire dans l'éditeur",
      newSheet: true,
      doodle: "agent-loop",
      lines: [
        { chapter: "construire le premier incrément" },
        { chapter: "accepter un changement sur plusieurs fichiers" },
        { chapter: "!!relire le diff!! avant d'accepter" },
        { chapter: "revenir au plan quand l'agent dérive" },
      ],
    },
    {
      slug: "qualite",
      title: "Qualité",
      doodle: "checklist",
      lines: [
        { chapter: "faire écrire et lancer les tests" },
        { chapter: "déboguer dans l'éditeur" },
        { chapter: "revue avant le commit" },
      ],
    },
    {
      slug: "outils",
      title: "Git, outils, aperçu",
      lines: [
        { chapter: "Git depuis l'éditeur" },
        { chapter: "brancher un outil avec ==MCP==" },
        { chapter: "cinq outils, et quand les laisser coupés" },
        { chapter: "vérifier l'écran dans le navigateur" },
      ],
    },
    {
      slug: "livraison",
      title: "Livrer et itérer",
      newSheet: true,
      doodle: "persona",
      lines: [
        { chapter: "déployer et vérifier le parcours de Léa" },
        { chapter: "secrets, limites, ce qu'on ne délègue pas" },
        { chapter: "itérer avec le retour de Léa" },
      ],
    },
    {
      slug: "securite",
      title: "Sécurité et limites",
      doodle: "shield",
      lines: [
        { chapter: "une !!consigne cachée!! dans un fichier" },
        { chapter: "ce qui quitte la machine" },
        { chapter: "exclure un fichier du contexte" },
        { chapter: "relire une dépendance nouvelle" },
        { chapter: "sécuriser la page que Léa ouvre" },
      ],
    },
    {
      slug: "projet",
      title: "Projet Sève",
      lines: [
        { chapter: "cadrer le projet Sève dans Cursor" },
        { chapter: "livrer la réservation des 8 places" },
        { project: "Projet final : Sève réservable avec Cursor" },
      ],
    },
  ],
  remember: "À retenir : plan d'abord, petits incréments, et ==aucun diff accepté sans l'avoir lu==.",
  signoff: "keep building ✓",
};
