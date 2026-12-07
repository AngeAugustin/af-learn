import type { HandwrittenNotes } from "./types";

export const productManagerNotes: HandwrittenNotes = {
  parcours: "product-manager",
  title: "Parcours Product Manager",
  intro: [
    { text: "==Objectif== choisir le bon problème à résoudre, y compris quand le produit repose sur l'IA" },
    { text: "((prérequis : curiosité produit, savoir écrire un problème en quelques phrases))" },
    { warning: "valider chaque chapitre avec au moins 75 % à l'éval" },
  ],
  modules: [
    {
      slug: "fondations",
      title: "Fondations du Product Manager",
      doodle: "target",
      lines: [
        { chapter: "le métier de product manager" },
        { chapter: "la ==discovery continue==" },
        { chapter: "écrire le problème et l'opportunité" },
      ],
    },
    {
      slug: "utilisateurs",
      title: "Utilisateurs",
      doodle: "persona",
      lines: [
        { chapter: "les entretiens utilisateurs" },
        { chapter: "++Jobs to be done++" },
        { chapter: "insights, citations ≠ opinions" },
      ],
    },
    {
      slug: "strategie",
      title: "Vision et roadmap",
      flow: ["maintenant", "ensuite", "plus tard"],
      lines: [
        { chapter: "vision et proposition de valeur" },
        { chapter: "==outcomes== ~~outputs~~" },
        { chapter: "les OKR produit" },
        { chapter: "la roadmap maintenant, ensuite, plus tard" },
      ],
    },
    {
      slug: "priorisation",
      title: "Priorisation et spécification",
      doodle: "document",
      newSheet: true,
      lines: [
        { chapter: "prioriser ce qui change la promesse" },
        { chapter: "une histoire qu'on peut découper" },
        { chapter: "des critères qui ==prouvent la fin==" },
      ],
    },
    {
      slug: "delivery",
      title: "Travailler avec l'équipe",
      doodle: "workshop",
      lines: [
        { chapter: "apporter le problème au design" },
        { chapter: "tenir la promesse avec l'engineering" },
        { chapter: "découper la release qui apprend" },
        { chapter: "accepter un incrément sans surprise" },
      ],
    },
    {
      slug: "metriques",
      title: "Métriques et expérimentation",
      doodle: "funnel",
      lines: [
        { chapter: "choisir les métriques du produit" },
        { chapter: "où le produit ==fuit==" },
        { chapter: "décider après une expérience" },
      ],
    },
    {
      slug: "produit-ia",
      title: "Produit d'IA",
      doodle: "agent-loop",
      newSheet: true,
      lines: [
        { chapter: "cadrer un produit d'IA" },
        { chapter: "les données qui tiennent la promesse" },
        { chapter: "!!évaluer!! ce que le magasin vit vraiment" },
        { chapter: "le coût et la promesse qu'on écrit" },
      ],
    },
    {
      slug: "lancement",
      title: "Risques, lancement, itération",
      lines: [
        { chapter: "risques, confiance et recours" },
        { chapter: "lancer pour que ça serve" },
        { chapter: "itérer sans tout mettre sur le modèle" },
      ],
    },
    {
      slug: "projet",
      title: "Du problème au lancement",
      lines: [
        { chapter: "un cas de discovery flou" },
        { chapter: "la spec et trois métriques" },
        { project: "Projet final : le brief du matin" },
      ],
    },
  ],
  remember: "À retenir : tomber amoureux du ==problème==, pas de la solution. Mesurer l'outcome, pas la livraison.",
  signoff: "keep learning ✓",
};
