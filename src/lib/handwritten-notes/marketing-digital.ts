import type { HandwrittenNotes } from "./types";

export const marketingDigitalNotes: HandwrittenNotes = {
  parcours: "marketing-digital",
  title: "Parcours Marketing digital",
  intro: [
    { text: "==Objectif== attirer, convaincre et retenir, en mesurant ce que chaque canal rapporte" },
    { text: "((prérequis : lire un taux, un coût, un graphique ; aucune base en pub ou SEO))" },
    { warning: "valider chaque chapitre avec au moins 75 % à l'éval" },
  ],
  modules: [
    {
      slug: "fondations",
      title: "Fondations du marketing digital",
      doodle: "funnel",
      lines: [
        { chapter: "le métier du marketing digital" },
        { chapter: "l'entonnoir, ==un chiffre par étage==" },
        { chapter: "segment utile ~~persona décoratif~~" },
        { chapter: "le marché et ce qu'on ne copie pas" },
      ],
    },
    {
      slug: "offre",
      title: "Offre et message",
      doodle: "megaphone",
      lines: [
        { chapter: "le ==positionnement== en une phrase" },
        { chapter: "un message, plusieurs déclinaisons" },
        { chapter: "le ton et le contenu utile" },
      ],
    },
    {
      slug: "seo",
      title: "SEO et contenu",
      flow: ["intention", "page", "titre", "liens"],
      lines: [
        { chapter: "intention, page, titre" },
        { chapter: "cinq requêtes, cinq pages" },
        { chapter: "liens, piliers, pages orphelines" },
        { chapter: "mesurer ((sans score magique))" },
      ],
    },
    {
      slug: "paid",
      title: "Acquisition payante",
      doodle: "target",
      newSheet: true,
      lines: [
        { chapter: "mécaniques de la publicité ((enchères, ciblage))" },
        { chapter: "campagnes search et social" },
        { chapter: "budget et créatifs" },
        { chapter: "mesurer le ==retour== ((coût d'acquisition))" },
      ],
    },
    {
      slug: "crm",
      title: "CRM et rétention",
      lines: [
        { chapter: "segmentation et bases" },
        { chapter: "e-mails de cycle de vie" },
        { chapter: "scénarios automatiques" },
        { chapter: "fidélisation → garder coûte moins que conquérir" },
      ],
    },
    {
      slug: "mesure",
      title: "Mesure",
      doodle: "dashboard",
      lines: [
        { chapter: "analytics web" },
        { chapter: "!!attribution!! et indicateurs" },
        { chapter: "tableau de pilotage marketing" },
      ],
    },
    {
      slug: "croissance",
      title: "Croissance et cadre",
      doodle: "trend-up",
      newSheet: true,
      lines: [
        { chapter: "expérimenter sans se raconter d'histoire" },
        { chapter: "boucles et canaux payants" },
        { chapter: "éthique, ==consentement== et prospection" },
      ],
    },
    {
      slug: "projet",
      title: "Plan d'acquisition",
      lines: [
        { chapter: "brief de campagne" },
        { chapter: "plan d'acquisition" },
        { project: "Projet guidé : la campagne Lumen" },
      ],
    },
  ],
  remember: "À retenir : un canal ne vaut que ce qu'il ==rapporte vraiment==, mesuré avec le consentement des gens.",
  signoff: "keep testing ✓",
};
