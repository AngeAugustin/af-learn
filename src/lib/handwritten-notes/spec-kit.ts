import type { HandwrittenNotes } from "./types";

export const specKitNotes: HandwrittenNotes = {
  parcours: "spec-kit",
  title: "Parcours GitHub Spec Kit",
  intro: [
    { text: "==Objectif== un même flux de spécification dans Cursor, Claude Code, Codex et les autres agents" },
    { text: "((fil rouge : la liste d'attente d'Atelier Sève))" },
    { warning: "valider chaque chapitre avec au moins 75 % à l'éval" },
  ],
  modules: [
    {
      slug: "fondations",
      title: "Installer Spec Kit",
      doodle: "terminal",
      lines: [
        { chapter: "ce que Spec Kit change → la spec avant le code" },
        { chapter: "installer ++specify++" },
        { chapter: "ouvrir le dépôt Sève" },
        { chapter: "où vivent les artefacts ((dossier specs))" },
      ],
    },
    {
      slug: "constitution",
      title: "Constitution",
      doodle: "document",
      lines: [
        { chapter: "les principes de Sève" },
        { chapter: "écrire la ==constitution==" },
        { chapter: "la faire évoluer" },
      ],
    },
    {
      slug: "specification",
      title: "Spécifier",
      flow: ["constitution", "spec", "clarifier", "plan", "tâches", "code"],
      lines: [
        { chapter: "le ==quoi== et le ==pourquoi== ~~le comment~~" },
        { chapter: "écrire la spécification" },
        { chapter: "des critères que Léa peut constater" },
        { chapter: "spécifier sur un code déjà là" },
      ],
    },
    {
      slug: "cadrage",
      title: "Clarifier et planifier",
      newSheet: true,
      lines: [
        { chapter: "clarifier avant le plan" },
        { chapter: "choisir la pile dans le plan" },
        { chapter: "lire le plan avant les tâches" },
      ],
    },
    {
      slug: "decouper",
      title: "Découper et contrôler",
      doodle: "checklist",
      lines: [
        { chapter: "des tâches dans l'ordre" },
        { chapter: "la checklist de qualité" },
        { chapter: "==analyser== avant de coder" },
      ],
    },
    {
      slug: "construire",
      title: "Construire et converger",
      doodle: "agent-loop",
      lines: [
        { chapter: "implémenter une phase" },
        { chapter: "converger jusqu'au code" },
        { chapter: "!!relire le diff avec la spec!!" },
      ],
    },
    {
      slug: "agents",
      title: "Cursor, Claude Code, Codex",
      newSheet: true,
      doodle: "network",
      lines: [
        { chapter: "Spec Kit dans Cursor" },
        { chapter: "Spec Kit dans Claude Code" },
        { chapter: "Spec Kit dans Codex" },
        { chapter: "plusieurs agents, ==une seule spec==" },
        { chapter: "permissions des workflows" },
      ],
    },
    {
      slug: "projet",
      title: "Projet Sève",
      lines: [
        { chapter: "cadrer la fonctionnalité Sève" },
        { chapter: "mener l'attente jusqu'au plan" },
        { project: "Projet final : l'attente de Sève avec Spec Kit" },
      ],
    },
  ],
  remember: "À retenir : la spec est la source de vérité. ==L'agent change, la spec reste.==",
  signoff: "spec first ✓",
};
