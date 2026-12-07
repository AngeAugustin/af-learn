import { Check, Lock } from "lucide-react";
import { PASS_THRESHOLD } from "@/lib/quiz";

type PreviewProps = {
  parcoursTitle: string;
  moduleTitle: string;
  /** Titres des chapitres du module (les quatre premiers sont affichés). */
  chapters: string[];
  /** Index du chapitre « en cours » dans la liste. */
  current: number;
  /** Numéro du chapitre en cours dans le parcours. */
  number: number;
  duration: number;
};

/**
 * Aperçu de l'espace d'apprentissage sous le héros : liste des chapitres (validé, en cours, verrouillé),
 * leçon en cours, puis deux cartes flottantes (évaluation au-dessus du seuil, attestation).
 * Décoratif : l'état affiché est un exemple, pas la progression du visiteur.
 */
export function CoursePreview({ parcoursTitle, moduleTitle, chapters, current, number, duration }: PreviewProps) {
  const shown = chapters.slice(0, 4);
  const score = 86;
  return (
    <div className="relative mx-auto mt-14 max-w-[900px] pb-12 text-left lg:mt-16" aria-hidden>
      <div className="pointer-events-none absolute left-1/2 top-[-90px] -z-10 h-[560px] w-[1100px] max-w-[100vw] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,var(--brand-soft)_0%,transparent_65%)]" />
      <div className="overflow-hidden rounded-[22px] border border-border bg-bg-elevated shadow-[0_30px_60px_-30px_rgba(20,32,26,0.28)]">
        <div className="flex h-11 items-center gap-2 border-b border-border px-4">
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
          <span className="ml-3 truncate text-xs text-fg-subtle">
            {parcoursTitle} · {moduleTitle}
          </span>
        </div>
        <div className="flex">
          <div className="hidden w-[220px] shrink-0 border-r border-border bg-bg px-3 py-4 text-xs sm:block">
            <p className="label-mono mb-2.5 ml-1.5 text-[10px] text-fg-subtle">Chapitres</p>
            {shown.map((title, i) => (
              <div
                key={title}
                className={`flex items-center gap-2 rounded-[10px] px-1.5 py-2 ${
                  i === current ? "bg-brand-soft font-semibold text-brand" : i < current ? "text-fg-muted" : "text-fg-subtle"
                }`}
              >
                {i < current ? (
                  <span className="flex size-[18px] shrink-0 items-center justify-center rounded-full bg-success text-white">
                    <Check className="size-2.5" strokeWidth={4} />
                  </span>
                ) : i === current ? (
                  <span className="size-[18px] shrink-0 rounded-full border-2 border-brand" />
                ) : (
                  <Lock className="size-[18px] shrink-0 p-px" />
                )}
                <span className="truncate">{title}</span>
              </div>
            ))}
            <div className="mx-1.5 mt-5 h-1.5 rounded-full bg-border">
              <div className="h-1.5 w-[38%] rounded-full bg-brand" />
            </div>
            <p className="mx-1.5 mt-1.5 text-[11px] text-fg-subtle">Parcours terminé à 38 %</p>
          </div>
          <div className="min-w-0 flex-1 px-5 pb-6 pt-5 sm:px-6">
            <p className="font-mono text-[10.5px] uppercase text-brand">
              Chapitre {number} · {duration} min
            </p>
            <p className="mb-3.5 mt-1.5 text-lg font-bold tracking-[-0.02em] text-fg sm:text-xl">{shown[current]}</p>
            <div className="h-2 w-[96%] rounded bg-bg-muted" />
            <div className="mt-2 h-2 w-[88%] rounded bg-bg-muted" />
            <div className="mt-2 h-2 w-[70%] rounded bg-bg-muted" />
            <div className="mt-4 rounded-xl bg-[var(--code-bg)] px-3.5 py-3 font-mono text-[11px] leading-[1.7] text-[#cfd8d1]">
              <span className="text-saffron">scores</span> = bm25(q) + dense(q)
              <br />
              <span className="text-saffron">top_k</span> = rerank(q, scores)[:5]
            </div>
            <div className="mt-4 flex gap-2">
              <span className="rounded-[10px] bg-bg-muted px-3 py-1.5 text-[11.5px] font-semibold text-fg">Exercice corrigé</span>
              <span className="rounded-[10px] bg-bg-muted px-3 py-1.5 text-[11.5px] font-semibold text-fg">Sketchnote</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-2 w-[260px] rounded-[18px] border border-border bg-bg-elevated px-4 py-3.5 shadow-[0_20px_40px_-20px_rgba(20,32,26,0.35)] sm:-left-12 sm:w-[280px]">
        <div className="flex items-baseline justify-between">
          <p className="text-[12.5px] font-semibold text-fg">Évaluation du chapitre</p>
          <p className="text-[22px] font-bold tracking-[-0.03em] text-success">{score} %</p>
        </div>
        <div className="relative mt-2.5 h-2 rounded-full bg-border">
          <div className="h-2 rounded-full bg-success" style={{ width: `${score}%` }} />
          <div className="absolute -top-1 h-4 w-0.5 bg-fg" style={{ left: `${PASS_THRESHOLD}%` }} />
        </div>
        <p className="mt-2 text-[11.5px] text-fg-muted">Seuil {PASS_THRESHOLD} % atteint · chapitre suivant débloqué</p>
      </div>

      <div className="absolute right-2 top-16 hidden items-center gap-2.5 rounded-[14px] bg-[var(--code-bg)] px-3.5 py-2.5 text-white shadow-[0_16px_30px_-16px_rgba(20,32,26,0.5)] sm:-right-10 sm:flex">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--saffron)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="9" r="6" />
          <path d="M8.5 14L7 22l5-3 5 3-1.5-8" />
        </svg>
        <span className="text-xs font-semibold">Attestation vérifiable</span>
      </div>
    </div>
  );
}
