/**
 * Notes manuscrites illustrées d'un parcours : une page de cahier qui résume tout le parcours,
 * module par module, avec surlignages, ratures et petits dessins.
 *
 * Texte enrichi (« Rich ») : quelques marqueurs simples, comme dans un cahier.
 *   ==mot==  surligné jaune      ++mot++  surligné bleu      !!mot!!  surligné rose
 *   ~~mot~~  raturé              __mot__  souligné           ((note)) remarque grise au crayon
 */

export type Rich = string;

export type DoodleName =
  | "laptop"
  | "loss-curve"
  | "transformer"
  | "json-postit"
  | "rag-pipeline"
  | "agent-loop"
  | "checklist"
  | "shield"
  | "sql-table"
  | "bar-chart"
  | "trend-up"
  | "funnel"
  | "star-schema"
  | "dashboard"
  | "kanban"
  | "gantt"
  | "padlock"
  | "cloud"
  | "containers"
  | "target"
  | "persona"
  | "megaphone"
  | "terminal"
  | "browser"
  | "bell-curve"
  | "scatter"
  | "network"
  | "workshop"
  | "document"
  | "clusters";

export type NoteLine =
  /** Un chapitre : numéroté automatiquement a), b), c)… */
  | { chapter: Rich }
  /** Une ligne libre (idée, définition) : ne compte pas comme un chapitre */
  | { text: Rich }
  /** Un chapitre projet, guidé ou TP, marqué d'une étoile */
  | { project: Rich }
  /** Un avertissement, écrit en rouge */
  | { warning: Rich };

export type NotesModule = {
  /** Slug du module dans parcours.yaml */
  slug: string;
  title: string;
  /** Petite précision grise à côté du titre */
  aside?: string;
  lines: NoteLine[];
  doodle?: DoodleName;
  /** Où placer le dessin : à droite des notes ou sous le titre (schéma en largeur) */
  doodlePlacement?: "side" | "inline";
  /** Petit schéma en étapes (« A → B → C »), dessiné après la première ligne */
  flow?: string[];
  /** Commence une nouvelle feuille de cahier (et une nouvelle page du PDF) */
  newSheet?: boolean;
};

export type HandwrittenNotes = {
  /** Slug du parcours */
  parcours: string;
  title: string;
  intro: NoteLine[];
  modules: NotesModule[];
  remember: Rich;
  signoff?: string;
};
