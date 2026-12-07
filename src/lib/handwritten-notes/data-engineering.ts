import type { HandwrittenNotes } from "./types";

export const dataEngineeringNotes: HandwrittenNotes = {
  parcours: "data-engineering",
  title: "Parcours Data Engineering",
  intro: [
    { text: "==Objectif== des pipelines de données fiables, de l'ingestion à l'entrepôt et au temps réel" },
    { text: "((prérequis : savoir coder, Python idéalement, ligne de commande ; SQL pas nécessaire))" },
    { warning: "valider chaque chapitre avec au moins 75 % à l'éval" },
  ],
  modules: [
    {
      slug: "fondations",
      title: "Fondations du Data Engineering",
      doodle: "terminal",
      lines: [
        { chapter: "le métier → amener la bonne donnée, propre, au bon endroit" },
        { chapter: "Python pour la donnée ((fichiers, API, scripts))" },
        { chapter: "outillage : Linux, ++Git++ et ++Docker++" },
      ],
    },
    {
      slug: "sql",
      title: "SQL et bases relationnelles",
      doodle: "sql-table",
      lines: [
        { chapter: "fondamentaux : SELECT, WHERE, GROUP BY" },
        { chapter: "SQL avancé pour l'analytique ((fenêtres, CTE))" },
        { chapter: "modélisation relationnelle → clés, normalisation" },
        { chapter: "performance, ==transactions== et chargement" },
      ],
    },
    {
      slug: "stockage",
      title: "Stockage et formats",
      lines: [
        { chapter: "formats de fichiers : CSV ~~suffit~~ Parquet, compression" },
        { chapter: "data lake et ==lakehouse==" },
        { chapter: "entrepôts de données analytiques" },
        { chapter: "NoSQL et systèmes distribués" },
      ],
    },
    {
      slug: "modelisation",
      title: "Modélisation analytique et dbt",
      doodle: "star-schema",
      newSheet: true,
      lines: [
        { chapter: "modélisation dimensionnelle → faits + dimensions" },
        { chapter: "Data Vault, One Big Table et compagnie" },
        { chapter: "transformer avec ==dbt== ((SQL versionné et testé))" },
        { chapter: "dbt en production" },
      ],
    },
    {
      slug: "batch",
      title: "Ingestion et traitement",
      flow: ["sources", "ingestion", "transformation", "entrepôt"],
      lines: [
        { chapter: "ingérer de façon fiable ((idempotence, reprise))" },
        { chapter: "moteurs modernes : DuckDB, Polars, Trino" },
        { chapter: "traitement distribué avec ++Spark++" },
      ],
    },
    {
      slug: "orchestration",
      title: "Orchestration des pipelines",
      lines: [
        { chapter: "principes : DAG, dépendances, reprises" },
        { chapter: "Airflow et Dagster en pratique" },
      ],
    },
    {
      slug: "streaming",
      title: "Streaming et temps réel",
      doodle: "network",
      lines: [
        { chapter: "concepts du streaming ((événement, fenêtre, retard))" },
        { chapter: "Apache ==Kafka==" },
        { chapter: "CDC et architectures orientées événements" },
        { chapter: "traiter les flux avec Spark et Flink" },
      ],
    },
    {
      slug: "qualite-gouvernance",
      title: "Qualité, gouvernance et organisation",
      doodle: "checklist",
      newSheet: true,
      lines: [
        { chapter: "!!qualité des données!! → tester comme du code" },
        { chapter: "gouvernance, sécurité et conformité ((RGPD))" },
        { chapter: "équipes, produits de données, data mesh" },
      ],
    },
    {
      slug: "usages",
      title: "Mise à disposition et usages",
      lines: [
        { chapter: "servir : BI, couche sémantique, reverse ETL, API" },
        { chapter: "données pour le ML et l'IA générative" },
      ],
    },
    {
      slug: "production",
      title: "Production, architecture et projet final",
      doodle: "cloud",
      lines: [
        { chapter: "cloud et Infrastructure as Code" },
        { chapter: "==DataOps== : tests, CI/CD, exploitation" },
        { chapter: "concevoir une architecture de données" },
        { project: "Projet final : une plateforme analytique de bout en bout" },
      ],
    },
  ],
  remember: "À retenir : un pipeline ==idempotent==, testé et observé vaut mieux qu'un pipeline rapide.",
  signoff: "keep shipping data ✓",
};
