import type { HandwrittenNotes } from "./types";

export const fullstackVibeCodingNotes: HandwrittenNotes = {
  parcours: "fullstack-vibe-coding",
  title: "Parcours Fullstack & Vibe coding",
  intro: [
    { text: "==Objectif== des applis web complètes, de l'interface à la base de données, avec l'IA" },
    { text: "((prérequis : ordinateur et ligne de commande ; aucune expérience web requise))" },
    { warning: "valider chaque chapitre avec au moins 75 % à l'éval" },
  ],
  modules: [
    {
      slug: "fondations-web",
      title: "Fondations du web",
      doodle: "browser",
      lines: [
        { chapter: "comment fonctionne le web ((requête, réponse))" },
        { chapter: "HTML ==sémantique== et accessible" },
        { chapter: "CSS moderne et responsive" },
      ],
    },
    {
      slug: "javascript-typescript",
      title: "JavaScript et TypeScript",
      lines: [
        { chapter: "JavaScript moderne" },
        { chapter: "asynchrone et fetch ((async / await))" },
        { chapter: "++TypeScript++ → les bugs avant l'exécution" },
        { chapter: "Node.js, npm et l'outillage" },
      ],
    },
    {
      slug: "frontend-react",
      title: "Interfaces avec React",
      flow: ["composant", "props", "état", "rendu"],
      lines: [
        { chapter: "les fondamentaux de React" },
        { chapter: "l'état et les ==hooks==" },
        { chapter: "composition et bonnes pratiques" },
        { chapter: "Tailwind, composants, état de l'appli" },
      ],
    },
    {
      slug: "nextjs",
      title: "Applications fullstack avec Next.js",
      newSheet: true,
      lines: [
        { chapter: "les fondamentaux de Next.js" },
        { chapter: "composants ==serveur== et chargement de données" },
        { chapter: "Server Actions et mutations" },
        { chapter: "référencement, accessibilité, i18n" },
      ],
    },
    {
      slug: "backend-donnees",
      title: "Backend, API et bases de données",
      doodle: "sql-table",
      lines: [
        { chapter: "concevoir une API REST" },
        { chapter: "bases de données et SQL" },
        { chapter: "un ORM : ++Prisma++" },
        { chapter: "fonctionnalités backend courantes ((mails, fichiers…))" },
      ],
    },
    {
      slug: "qualite-securite",
      title: "Authentification, tests et qualité",
      doodle: "padlock",
      lines: [
        { chapter: "authentification et autorisation web" },
        { chapter: "tests et qualité du code" },
        { chapter: "sécurité et performance web" },
      ],
    },
    {
      slug: "deploiement",
      title: "Git, déploiement et architecture",
      doodle: "cloud",
      newSheet: true,
      lines: [
        { chapter: "Git et collaboration" },
        { chapter: "déploiement et mise en production" },
        { chapter: "architecture, conteneurs, montée en charge" },
      ],
    },
    {
      slug: "vibe-coding",
      title: "Vibe coding, IA et projet final",
      doodle: "agent-loop",
      lines: [
        { chapter: "les principes du vibe coding" },
        { chapter: "bien prompter et !!relire le code de l'IA!!" },
        { chapter: "intégrer un LLM dans une appli web" },
        { chapter: "travailler avec un agent de code" },
        { project: "Projet final : une application fullstack" },
      ],
    },
  ],
  remember: "À retenir : l'IA écrit vite, toi tu ==comprends, relis et testes==. Le code livré reste le tien.",
  signoff: "keep building ✓",
};
