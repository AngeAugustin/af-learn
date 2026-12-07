import type { HandwrittenNotes } from "./types";

export const projetClaudeCodeNotes: HandwrittenNotes = {
  parcours: "projet-claude-code",
  title: "Un projet de bout en bout avec Claude Code",
  intro: [
    { text: "==Objectif== mener un vrai produit depuis le terminal, du brief au diff relu" },
    { text: "((fil rouge : Atelier Sève, la réservation que Léa utilise))" },
    { warning: "valider chaque chapitre avec au moins 75 % à l'éval" },
  ],
  modules: [
    {
      slug: "fondations",
      title: "La session",
      doodle: "terminal",
      lines: [
        { chapter: "ce que Claude Code change dans un projet" },
        { chapter: "installer et ouvrir une session" },
        { chapter: "session, ==permissions== et mode plan" },
        { chapter: "faire lire le dépôt avant de coder" },
      ],
    },
    {
      slug: "memoire",
      title: "Mémoire du projet",
      lines: [
        { chapter: "écrire un ==CLAUDE.md== utile" },
        { chapter: "réglages, allowlist et fichiers locaux" },
        { chapter: "skills et commandes dans .claude" },
        { chapter: "contexte, compaction et reprise" },
      ],
    },
    {
      slug: "cadrage",
      title: "Cadrer avant d'écrire",
      flow: ["brief", "tâches vérifiables", "plan validé"],
      lines: [
        { chapter: "poser le brief d'Atelier Sève dans le terminal" },
        { chapter: "découper en tâches vérifiables" },
        { chapter: "un plan ~~après~~ avant toute écriture" },
      ],
    },
    {
      slug: "construire",
      title: "Construire dans le terminal",
      newSheet: true,
      doodle: "agent-loop",
      lines: [
        { chapter: "lancer le premier incrément" },
        { chapter: "la boucle ==lire, modifier, vérifier==" },
        { chapter: "déléguer à un sous-agent" },
        { chapter: "reprendre une session sans tout réexpliquer" },
      ],
    },
    {
      slug: "garde-fous",
      title: "Garde-fous",
      doodle: "checklist",
      lines: [
        { chapter: "poser des ++hooks++ de contrôle" },
        { chapter: "faire tourner les tests dans la session" },
        { chapter: "!!relire le diff!! avant de committer" },
      ],
    },
    {
      slug: "depot",
      title: "Dépôt et outils",
      lines: [
        { chapter: "branches, commits et demandes de revue" },
        { chapter: "connecter un outil ==MCP==" },
        { chapter: "cinq outils, et quand les laisser coupés" },
        { chapter: "garder l'éditeur à côté du terminal" },
      ],
    },
    {
      slug: "livraison",
      title: "Vérifier et livrer",
      newSheet: true,
      doodle: "persona",
      lines: [
        { chapter: "vérifier le parcours de Léa en local" },
        { chapter: "revue et contrôle continu" },
        { chapter: "secrets, permissions et limites" },
      ],
    },
    {
      slug: "securite",
      title: "Sécurité et limites",
      doodle: "shield",
      lines: [
        { chapter: "une !!consigne cachée!! dans le dépôt" },
        { chapter: "ce qui part avec le prompt" },
        { chapter: "interdire la lecture d'un fichier" },
        { chapter: "relire une dépendance avant le oui" },
        { chapter: "sécuriser la page que Léa ouvre" },
      ],
    },
    {
      slug: "projet",
      title: "Projet Sève",
      lines: [
        { chapter: "cadrer le projet Sève avec Claude Code" },
        { chapter: "livrer la réservation des 8 places" },
        { project: "Projet final : Sève réservable avec Claude Code" },
      ],
    },
  ],
  remember: "À retenir : un CLAUDE.md clair, un plan validé, des tests qui tournent, et ==un diff relu avant chaque commit==.",
  signoff: "keep building ✓",
};
