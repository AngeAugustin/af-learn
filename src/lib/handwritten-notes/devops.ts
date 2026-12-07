import type { HandwrittenNotes } from "./types";

export const devopsNotes: HandwrittenNotes = {
  parcours: "devops",
  title: "Parcours DevOps",
  intro: [
    { text: "==Objectif== livrer souvent, sans surprise, de l'intégration jusqu'à la production" },
    { text: "((prérequis : terminal, un peu de Git ; ni Kubernetes ni Terraform requis))" },
    { warning: "valider chaque chapitre avec au moins 75 % à l'éval" },
  ],
  modules: [
    {
      slug: "fondations",
      title: "Fondations DevOps",
      doodle: "terminal",
      lines: [
        { chapter: "le métier DevOps" },
        { chapter: "culture et ==collaboration== dev + ops" },
        { chapter: "Linux et réseau pour déployer" },
      ],
    },
    {
      slug: "git",
      title: "Git et flux de livraison",
      lines: [
        { chapter: "Git au quotidien" },
        { chapter: "==branches courtes== et revues" },
        { chapter: "versionner ce qui part en prod" },
      ],
    },
    {
      slug: "cicd",
      title: "Intégration et déploiement continus",
      flow: ["commit", "build", "tests", "déploiement"],
      lines: [
        { chapter: "principes du pipeline" },
        { chapter: "un pipeline en pratique" },
        { chapter: "qualité automatique ((lint, tests, scan))" },
        { chapter: "stratégies : ++blue-green++, canary, rollback" },
      ],
    },
    {
      slug: "conteneurs",
      title: "Conteneurs",
      doodle: "containers",
      newSheet: true,
      lines: [
        { chapter: "images et conteneurs" },
        { chapter: "Compose sur le poste" },
        { chapter: "registres et images de ==confiance==" },
      ],
    },
    {
      slug: "kubernetes",
      title: "Kubernetes",
      lines: [
        { chapter: "les objets : Pod, Deployment, Service" },
        { chapter: "réplicas, sondes et ressources" },
        { chapter: "Helm sans catalogue" },
        { chapter: "ConfigMap, Secret et .env ~~en clair dans Git~~" },
      ],
    },
    {
      slug: "infrastructure",
      title: "Infrastructure as code",
      doodle: "cloud",
      lines: [
        { chapter: "l'infra comme du code ((revue, historique))" },
        { chapter: "++Terraform++, l'essentiel" },
        { chapter: "dev, staging, production" },
      ],
    },
    {
      slug: "observabilite",
      title: "Observabilité et incidents",
      doodle: "trend-up",
      newSheet: true,
      lines: [
        { chapter: "logs, métriques et traces" },
        { chapter: "alertes, ==SLI et SLO==" },
        { chapter: "conduire un incident ((sans chercher de coupable))" },
      ],
    },
    {
      slug: "fiabilite",
      title: "Sécurité et fiabilité",
      doodle: "shield",
      lines: [
        { chapter: "DevSecOps dans le pipeline" },
        { chapter: "!!secrets!! et identités" },
        { chapter: "fiabilité et budget d'erreur" },
        { chapter: "coût et capacité" },
      ],
    },
    {
      slug: "projet",
      title: "Plateforme de livraison",
      lines: [
        { chapter: "la plateforme minimale" },
        { chapter: "le pipeline de référence" },
        { project: "Projet final : l'API de commandes" },
      ],
    },
  ],
  remember: "À retenir : petits changements, ==souvent==, automatisés et observés. Un rollback doit être banal.",
  signoff: "ship it ✓",
};
