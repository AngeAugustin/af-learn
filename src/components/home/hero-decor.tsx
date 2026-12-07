import { Brain, Check, Code2, ShieldCheck } from "lucide-react";
import { PASS_THRESHOLD } from "@/lib/quiz";
import { CHAPTER_DRAW } from "@/lib/memorisation";

const card = "absolute border border-border bg-bg-elevated shadow-[0_12px_24px_-12px_rgba(20,32,26,0.25)]";

/**
 * Décor du héros : grille de points sur les bords et petits éléments flottants (un par domaine ou étape
 * de la méthode) de part et d'autre du titre. Purement décoratif, masqué sous 1024 px.
 */
export function HeroDecor() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-[-120px] top-0 -z-10 hidden h-[600px] lg:block">
      <div className="absolute inset-0 bg-[radial-gradient(circle,color-mix(in_oklab,var(--fg)_12%,transparent)_1px,transparent_1.6px)] bg-[size:22px_22px] [mask-image:radial-gradient(ellipse_70%_80%_at_50%_40%,transparent_35%,black_75%)]" />

      {/* gauche */}
      <div className={`${card} left-[70px] top-10 grid size-14 -rotate-[8deg] place-items-center rounded-2xl text-brand`}>
        <Brain className="size-[26px]" strokeWidth={1.8} />
      </div>
      <div className="absolute left-[120px] top-[170px] -rotate-[4deg] rounded-[10px] bg-[var(--code-bg)] px-3 py-2 font-mono text-[11px] text-[#cfd8d1] shadow-[0_12px_24px_-12px_rgba(20,32,26,0.4)]">
        <span className="text-saffron">SELECT</span> * FROM ventes
      </div>
      <div className={`${card} left-10 top-[290px] flex h-16 w-[92px] rotate-6 items-end gap-1.5 rounded-[14px] px-3 py-2.5`}>
        {[40, 70, 55, 100].map((h, i) => (
          <span
            key={i}
            className="flex-1 rounded-[3px]"
            style={{ height: `${h}%`, background: i === 3 ? "var(--success)" : `color-mix(in oklab, var(--success) ${i === 0 ? 15 : 35}%, transparent)` }}
          />
        ))}
      </div>
      <div className={`${card} left-[110px] top-[430px] flex -rotate-3 items-center gap-1.5 rounded-full py-1.5 pl-2 pr-3 text-xs font-semibold text-fg`}>
        <span className="flex size-5 items-center justify-center rounded-full bg-success text-white">
          <Check className="size-3" strokeWidth={3.5} />
        </span>
        Chapitre validé
      </div>

      {/* droite */}
      <div
        className="absolute right-[90px] top-[30px] grid size-14 rotate-[8deg] place-items-center rounded-2xl shadow-[0_12px_24px_-12px_rgba(20,32,26,0.25)]"
        style={{ background: "var(--tone-blue-soft)", color: "var(--tone-blue)" }}
      >
        <Code2 className="size-[26px]" />
      </div>
      <div className={`${card} right-10 top-[150px] rotate-[5deg] rounded-[14px] px-3.5 py-2.5 text-left`}>
        <p className="text-[10.5px] text-fg-subtle">Évaluation</p>
        <p className="mt-0.5 text-[17px] font-bold tracking-[-0.02em] text-success">
          {CHAPTER_DRAW - 1} / {CHAPTER_DRAW}
        </p>
      </div>
      <div
        className="absolute right-[120px] top-[290px] grid size-[52px] -rotate-6 place-items-center rounded-[15px] shadow-[0_12px_24px_-12px_rgba(20,32,26,0.25)]"
        style={{ background: "var(--tone-rose-soft)", color: "var(--tone-rose)" }}
      >
        <ShieldCheck className="size-6" />
      </div>
      <div className="absolute right-[50px] top-[420px] rotate-[4deg] rounded-full bg-saffron px-3.5 py-2 font-mono text-xs font-semibold text-[#14201a] shadow-[0_12px_24px_-12px_rgba(138,106,0,0.45)]">
        seuil ≥ {PASS_THRESHOLD} %
      </div>

      {/* petites touches */}
      <span className="absolute left-[250px] top-[120px] size-2.5 rounded-full bg-brand opacity-35" />
      <span className="absolute right-[240px] top-[380px] size-2 rounded-full opacity-40" style={{ background: "var(--tone-blue)" }} />
      <span className="absolute left-[260px] top-[520px] size-3 rotate-[20deg] rounded-[3px] border-2 border-saffron" />
      <span className="absolute right-[260px] top-20 size-3 -rotate-[15deg] rounded-[3px] border-2 border-success opacity-60" />
    </div>
  );
}
