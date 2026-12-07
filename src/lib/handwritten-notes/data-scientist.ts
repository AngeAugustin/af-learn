import type { HandwrittenNotes } from "./types";

export const dataScientistNotes: HandwrittenNotes = {
  parcours: "data-scientist",
  title: "Parcours Data Scientist",
  intro: [
    { text: "==Objectif== modéliser l'incertitude, construire des modèles utiles, évalués et déployables" },
    { text: "((prérequis : Python de base, maths du lycée ; un peu de SQL aide))" },
    { warning: "valider chaque chapitre avec au moins 75 % à l'éval" },
  ],
  modules: [
    {
      slug: "fondations",
      title: "Fondations du Data Scientist",
      doodle: "laptop",
      lines: [
        { chapter: "le métier → modéliser pour décider" },
        { chapter: "Python scientifique ((NumPy, pandas, scikit-learn))" },
        { chapter: "environnement d'expérience ==reproductible==" },
      ],
    },
    {
      slug: "maths-stats",
      title: "Mathématiques et statistiques",
      doodle: "loss-curve",
      lines: [
        { chapter: "vecteurs, matrices et jeux de données" },
        { chapter: "probabilités conditionnelles et ++Bayes++" },
        { chapter: "inférence : échantillon, biais, variance" },
        { chapter: "coût, gradient et descente" },
      ],
    },
    {
      slug: "features",
      title: "Données et feature engineering",
      flow: ["explorer", "nettoyer", "créer des variables", "pipeline"],
      lines: [
        { chapter: "explorer avant de modéliser" },
        { chapter: "valeurs manquantes ((supprimer ? imputer ?))" },
        { chapter: "fabriquer des variables utiles" },
        { chapter: "tout enchaîner dans un ==pipeline==" },
      ],
    },
    {
      slug: "supervise",
      title: "Apprentissage supervisé",
      doodle: "scatter",
      newSheet: true,
      lines: [
        { chapter: "régression linéaire et sa ==baseline==" },
        { chapter: "classifier avec une probabilité" },
        { chapter: "arbres, forêts et boosting" },
        { chapter: "marges et méthodes à noyau" },
      ],
    },
    {
      slug: "evaluation",
      title: "Évaluation et expérimentation",
      doodle: "checklist",
      lines: [
        { chapter: "métriques et validation croisée" },
        { chapter: "biais, variance et !!fuite de données!!" },
        { chapter: "suivre les expériences" },
      ],
    },
    {
      slug: "non-supervise",
      title: "Non supervisé et réduction de dimension",
      doodle: "clusters",
      lines: [
        { chapter: "clustering" },
        { chapter: "PCA et proximités simples" },
        { chapter: "détection d'anomalies" },
      ],
    },
    {
      slug: "series-nlp",
      title: "Séries temporelles et texte",
      doodle: "trend-up",
      newSheet: true,
      lines: [
        { chapter: "séries temporelles ((tendance, saison))" },
        { chapter: "prévoir une série → ~~mélanger~~ respecter le temps" },
        { chapter: "texte, les fondamentaux" },
        { chapter: "classer un texte" },
      ],
    },
    {
      slug: "deep-learning",
      title: "Deep learning appliqué",
      lines: [
        { chapter: "réseaux de neurones en pratique" },
        { chapter: "vision par convolution" },
        { chapter: "quand utiliser le deep learning ((pas toujours !))" },
      ],
    },
    {
      slug: "mlops",
      title: "Mise en production et responsabilité",
      doodle: "cloud",
      lines: [
        { chapter: "servir un modèle derrière une API" },
        { chapter: "surveiller la ==dérive==" },
        { chapter: "réentraîner et promouvoir" },
        { chapter: "éthique et explicabilité" },
      ],
    },
    {
      slug: "projet",
      title: "Projet scientifique",
      lines: [
        { chapter: "cadrer un problème de prédiction" },
        { chapter: "de la baseline au modèle" },
        { chapter: "rédiger un rapport d'expérience" },
        { project: "Projet final : le churn d'un opérateur" },
      ],
    },
  ],
  remember: "À retenir : d'abord une ==baseline== honnête, ensuite un modèle qui la bat sans fuite de données.",
  signoff: "keep experimenting ✓",
};
