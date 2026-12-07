import Link from "next/link";
import { ArrowRight, Check, Minus } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { getCourse, getPlatformStats, listParcours } from "@/lib/queries";
import { PASS_THRESHOLD } from "@/lib/quiz";
import { CHAPTER_DRAW } from "@/lib/memorisation";
import { FEATURED, domainKey } from "@/lib/home";
import { ParcoursIcon, parcoursTone } from "@/components/ui/parcours-icon";
import { CoursePreview } from "@/components/home/course-preview";
import { FeaturedCard } from "@/components/home/featured-card";
import { HeroDecor } from "@/components/home/hero-decor";
import { VerifyForm } from "./verifier/verify-form";

export const dynamic = "force-dynamic";

const fr = (n: number) => n.toLocaleString("fr-FR");

const METHOD = [
  { n: "01", title: "Lire", text: "Des sections courtes, illustrées de schémas et de code vérifié." },
  { n: "02", title: "Pratiquer", text: "Des exercices concrets, avec la correction détaillée à déplier." },
  { n: "03", title: "Valider", text: `${CHAPTER_DRAW} questions tirées au hasard. ${PASS_THRESHOLD} % minimum pour continuer.`, highlight: true },
  { n: "04", title: "Débloquer", text: "Le chapitre suivant s'ouvre. En fin de parcours : examen final, puis attestation." },
];

const OUT_OF_SCOPE = ["langues", "gestion", "culture générale", "options"];

export default async function HomePage() {
  const [user, stats, parcours, course] = await Promise.all([getCurrentUser(), getPlatformStats(), listParcours(), getCourse("ai-engineering", null)]);
  const primaryHref = user ? "/tableau-de-bord" : "/inscription";
  const published = parcours.filter((p) => p.status === "published");

  // Parcours mis en avant : la sélection éditoriale, complétée par les premiers du catalogue si l'un manque.
  const featured = [
    ...FEATURED.map((slug) => published.find((p) => p.slug === slug)).filter((p) => p !== undefined),
    ...published.filter((p) => !FEATURED.includes(p.slug)),
  ].slice(0, 4);

  // Domaines du catalogue, dans l'ordre des parcours, avec l'icône et la couleur du premier parcours de chacun.
  const domains = [...new Set(published.filter((p) => p.domain).map((p) => p.domain))].map((label) => {
    const items = published.filter((p) => p.domain === label);
    return { key: domainKey(label), label, count: items.length, icon: items[0].icon, tone: parcoursTone(items[0].color) };
  });

  // Aperçu du héros : un vrai module du parcours AI Engineering, centré sur le chapitre de recherche vectorielle.
  const chapter = course?.chapters.find((c) => c.slug === "recherche-vectorielle") ?? course?.chapters[2];
  const mod = course?.modules.find((m) => m.chapters.some((c) => c.id === chapter?.id));
  const moduleChapters = mod?.chapters ?? [];
  const index = Math.max(0, moduleChapters.findIndex((c) => c.id === chapter?.id));
  const start = Math.max(0, Math.min(index - 1, moduleChapters.length - 4));

  return (
    <>
      {/* Héros centré, puis l'aperçu de l'espace d'apprentissage */}
      <section className="relative overflow-hidden">
        <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-12 text-center sm:px-6 lg:pt-20">
          <HeroDecor />
          <p className="relative inline-flex items-center gap-2 rounded-full border border-border bg-bg-elevated px-3 py-1.5 text-xs text-fg-muted">
            <span className="size-2 rounded-full bg-success" aria-hidden />
            {published.length} parcours métiers · gratuits
          </p>
          <h1 className="mx-auto mt-6 max-w-4xl text-[2.5rem] font-bold leading-[1.03] tracking-[-0.045em] text-fg sm:text-6xl lg:text-[4.25rem]">
            Apprenez un métier du numérique.{" "}
            <em className="relative whitespace-nowrap not-italic text-brand">
              Prouvez-le
              <svg aria-hidden viewBox="0 0 200 14" preserveAspectRatio="none" className="absolute -bottom-[0.12em] left-[-2%] h-[0.2em] w-[104%] text-saffron">
                <path d="M3 9 C 50 3, 120 2, 197 7" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
                <path d="M20 12 C 70 8, 130 8, 180 11" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
              </svg>
            </em>{" "}
            à chaque chapitre.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-fg-muted">
            Pour chaque métier,{" "}
            <mark className="bg-transparent bg-[linear-gradient(transparent_60%,color-mix(in_oklab,var(--saffron)_55%,transparent)_60%)] font-semibold text-fg">
              l&apos;essentiel des compétences
            </mark>{" "}
            qu&apos;un diplômé de la filière est censé maîtriser en arrivant sur le marché de l&apos;emploi. Pas tout : l&apos;essentiel, prêt à servir.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href={primaryHref}
              className="inline-flex items-center justify-center gap-2.5 rounded-[14px] bg-brand px-6 py-3.5 text-[15px] font-semibold text-brand-fg shadow-[0_10px_24px_-10px_var(--brand)] transition hover:bg-brand-strong active:scale-[0.99]"
            >
              {user ? "Reprendre ma formation" : "Commencer gratuitement"}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <a
              href="#parcours"
              className="inline-flex items-center justify-center rounded-[14px] border border-border-strong bg-bg-elevated px-6 py-3.5 text-[15px] font-semibold text-fg transition hover:bg-bg-muted"
            >
              Explorer les parcours
            </a>
          </div>
          <dl className="mt-9 flex flex-wrap justify-center gap-x-7 gap-y-4">
            {[
              [fr(stats?.chapters ?? 0), "chapitres"],
              [`${PASS_THRESHOLD} %`, "pour valider un chapitre"],
              ["1", "attestation vérifiable"],
            ].map(([value, label], i) => (
              <div key={label} className={`flex flex-col-reverse ${i > 0 ? "sm:border-l sm:border-border sm:pl-7" : ""}`}>
                <dt className="text-[12.5px] text-fg-subtle">{label}</dt>
                <dd className="text-[26px] font-bold tracking-[-0.03em] text-fg">{value}</dd>
              </div>
            ))}
          </dl>

          {course && mod && (
            <CoursePreview
              parcoursTitle={course.parcours.title}
              moduleTitle={mod.title}
              chapters={moduleChapters.slice(start, start + 4).map((c) => c.title)}
              current={index - start}
              number={chapter?.global_position ?? index + 1}
              duration={chapter?.duration_minutes ?? 15}
            />
          )}
        </div>
      </section>

      {/* Domaines du catalogue */}
      <section className="mx-auto max-w-6xl px-4 pb-6 sm:px-6">
        <ul className="flex flex-wrap justify-center gap-3">
          {domains.map((d) => (
            <li key={d.key}>
              <Link
                href={`/parcours?domaine=${d.key}`}
                className="flex items-center gap-2.5 rounded-2xl border border-border bg-bg-elevated py-2.5 pl-2.5 pr-4 text-left transition hover:-translate-y-0.5 hover:border-border-strong"
              >
                <span className="flex size-[38px] items-center justify-center rounded-[11px]" style={{ background: d.tone.soft, color: d.tone.color }}>
                  <ParcoursIcon icon={d.icon} className="size-[18px]" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-fg">{d.label}</span>
                  <span className="block text-[11.5px] text-fg-subtle">{d.count} parcours</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Parcours mis en avant */}
      <section id="parcours" className="mx-auto max-w-6xl scroll-mt-20 px-4 pb-20 pt-12 sm:px-6 lg:pb-24">
        <div className="text-center">
          <p className="label-mono text-brand">{published.length} parcours</p>
          <h2 className="mt-2.5 text-3xl font-bold leading-tight tracking-[-0.035em] text-fg sm:text-[34px]">Choisissez votre métier.</h2>
        </div>
        <div className="mt-8 grid gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => (
            <FeaturedCard key={p.id} course={p} />
          ))}
        </div>
        <div className="mt-7 text-center">
          <Link
            href="/parcours"
            className="inline-flex items-center gap-2.5 rounded-[14px] border border-border-strong bg-bg-elevated px-6 py-3.5 text-[14.5px] font-semibold text-fg transition hover:bg-bg-muted"
          >
            Voir plus · les {published.length} parcours <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </section>

      {/* Promesse : l'essentiel attendu à l'embauche, pas un cursus complet */}
      <section id="promesse" className="border-y border-border bg-bg-elevated">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="label-mono text-brand">Notre promesse</p>
            <h2 className="mb-4 mt-3 text-3xl font-bold leading-[1.08] tracking-[-0.04em] text-fg sm:text-[42px]">
              L&apos;essentiel du métier, prêt pour votre premier poste.
            </h2>
            <p className="max-w-[480px] leading-relaxed text-fg-muted">
              Chaque parcours rassemble ce qu&apos;on attend d&apos;un profil junior le jour de l&apos;embauche : les compétences qu&apos;un diplômé de la
              filière est censé maîtriser. Le reste viendra avec l&apos;expérience.
            </p>
            <div className="mt-7 grid max-w-[480px] gap-3">
              <div className="flex items-start gap-3.5 rounded-2xl bg-[color-mix(in_oklab,var(--success)_12%,transparent)] px-[18px] py-4">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-[9px] bg-success text-white">
                  <Check className="size-4" strokeWidth={3} aria-hidden />
                </span>
                <p className="text-sm text-fg">
                  <b>Ce que vous trouverez ici :</b> les compétences cœur du métier, du concret (exercices corrigés, projets guidés) et une preuve vérifiable.
                </p>
              </div>
              <div className="flex items-start gap-3.5 rounded-2xl bg-bg-muted px-[18px] py-4">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-[9px] bg-fg-subtle text-bg">
                  <Minus className="size-4" strokeWidth={3} aria-hidden />
                </span>
                <p className="text-sm text-fg-muted">
                  <b className="text-fg">Ce que ce n&apos;est pas :</b> un cursus universitaire complet, ni toutes les compétences transversales (langues, gestion,
                  culture générale…).
                </p>
              </div>
            </div>
          </div>
          <div className="flex justify-center" aria-hidden>
            <div className="relative aspect-square w-full max-w-[440px]">
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-border-strong bg-bg" />
              <p className="absolute inset-x-0 top-[9%] text-center text-[12.5px] leading-snug text-fg-subtle">
                Tout ce qu&apos;un cursus complet
                <br />
                peut couvrir
              </p>
              {OUT_OF_SCOPE.map((label, i) => (
                <span
                  key={label}
                  className="absolute rounded-full border border-border bg-bg-elevated px-2.5 py-1 text-[11.5px] text-fg-subtle"
                  style={[{ top: "30%", left: "1%" }, { top: "30%", right: "1%" }, { bottom: "16%", left: "-1%" }, { bottom: "16%", right: "1%" }][i]}
                >
                  {label}
                </span>
              ))}
              <div className="absolute inset-x-[20%] bottom-[14%] top-[25%] flex flex-col items-center justify-center rounded-full bg-brand text-center text-brand-fg shadow-[0_24px_50px_-20px_var(--brand)]">
                <p className="text-lg font-bold leading-tight tracking-[-0.02em] sm:text-xl">
                  L&apos;essentiel
                  <br />
                  attendu à l&apos;embauche
                </p>
                <p className="mt-2 text-xs opacity-80">ce que couvre chaque parcours</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Méthode */}
      <section id="methode" className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-20 sm:px-6 lg:pt-24">
        <div className="rounded-[24px] bg-[var(--code-bg)] px-6 py-12 text-[#eef2ee] sm:rounded-[32px] sm:px-14 sm:py-16">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="label-mono text-saffron">Comment on apprend ici</p>
              <h2 className="mt-3 max-w-2xl text-3xl font-bold leading-[1.08] tracking-[-0.04em] text-white sm:text-[40px]">
                Un chapitre, quatre temps. Le troisième ne se négocie pas.
              </h2>
            </div>
            <p className="max-w-sm text-[14.5px] leading-relaxed text-[#a8b3ab]">
              Tentatives illimitées, nouveau tirage à chaque essai, correction côté serveur, puis révisions espacées.
            </p>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {METHOD.map((m, i) => (
              <li key={m.n} className={`rounded-[20px] p-5 ${m.highlight ? "bg-saffron text-[#14201a]" : "bg-white/[0.06]"}`}>
                <MethodVisual step={i} />
                <p className={`mt-[18px] font-mono text-[11px] ${m.highlight ? "text-[#7a6520]" : "text-[#75816f]"}`}>{m.n}</p>
                <h3 className={`mb-1.5 mt-1 text-xl font-semibold ${m.highlight ? "font-bold" : "text-white"}`}>{m.title}</h3>
                <p className={`text-[13px] leading-relaxed ${m.highlight ? "text-[#4a4020]" : "text-[#a8b3ab]"}`}>{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Révision et attestation */}
      <section className="mx-auto grid max-w-6xl gap-5 px-4 pt-20 sm:px-6 lg:grid-cols-2 lg:pt-24">
        <div className="flex flex-col rounded-[28px] border border-border bg-bg-elevated p-7 sm:p-9">
          <p className="label-mono text-brand">Pour réviser</p>
          <h3 className="mb-2 mt-2.5 text-2xl font-bold leading-tight tracking-[-0.03em] text-fg sm:text-[26px]">Sketchnotes et notes manuscrites, en PDF.</h3>
          <p className="text-sm leading-relaxed text-fg-muted">
            Une sketchnote à la fin de chacun des {fr(stats?.sketchnotes ?? stats?.chapters ?? 0)} chapitres, et chaque parcours résumé sur quelques feuilles de
            cahier illustrées.
          </p>
          <Link
            href="/parcours/ai-engineering/notes"
            className="sketch-font relative mt-6 block -rotate-1 rounded-[14px] border border-border bg-[#fdfcf6] bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_27px,#c9dcef_27px,#c9dcef_28px)] py-2.5 pl-14 pr-5 text-xl leading-[28px] text-[#2b2a27] transition hover:rotate-0"
          >
            <span aria-hidden className="absolute inset-y-0 left-[42px] border-l-[1.5px] border-[#e8a3a3]" />
            <span className="block text-[26px] text-[#0c447c]">Parcours AI Engineering</span>
            <span className="block">
              <span className="bg-[#fde68a] px-1">Objectif</span> mettre en prod des applis à base de LLM
            </span>
            <span className="block text-[#0c447c]">5. RAG</span>
            <span className="block pl-4">
              b) recherche <span className="bg-[#bfe3f7] px-1">hybride</span>, reranking
            </span>
            <span className="block pl-4 text-[#854f0b]">★ Projet : assistant RAG évalué</span>
          </Link>
        </div>
        <div className="flex flex-col rounded-[28px] bg-brand-soft p-7 sm:p-9">
          <p className="label-mono text-brand">En fin de parcours</p>
          <h3 className="mb-2 mt-2.5 text-2xl font-bold leading-tight tracking-[-0.03em] text-fg sm:text-[26px]">Une attestation que tout recruteur peut vérifier.</h3>
          <p className="text-sm leading-relaxed text-fg-muted">Chaque attestation porte un identifiant unique, vérifiable ici en quelques secondes.</p>
          <div className="mt-6 rounded-2xl bg-bg-elevated p-5 shadow-[0_20px_40px_-24px_var(--brand)] sm:p-6">
            <p className="label-mono mb-3 text-[10px] text-fg-subtle">Vérifier une attestation</p>
            <VerifyForm />
          </div>
        </div>
      </section>

      {/* Appel final */}
      <section className="mx-auto max-w-6xl px-4 pb-8 pt-20 sm:px-6 lg:pt-24">
        <div className="flex flex-wrap items-center justify-between gap-7 rounded-[24px] bg-brand px-7 py-12 text-brand-fg sm:rounded-[32px] sm:px-14 sm:py-16">
          <div>
            <h2 className="max-w-2xl text-3xl font-bold leading-[1.05] tracking-[-0.045em] sm:text-[44px]">
              {user ? "Votre prochain chapitre vous attend." : "Votre premier chapitre se valide aujourd'hui."}
            </h2>
            <p className="mt-3.5 opacity-80">{user ? "Reprenez votre parcours là où vous l'avez laissé." : "Créez un compte gratuit, lisez, pratiquez, validez."}</p>
          </div>
          <Link
            href={primaryHref}
            className="inline-flex items-center gap-2 rounded-[14px] bg-white px-6 py-4 text-[15px] font-bold text-[#a41623] transition hover:bg-white/90"
          >
            {user ? "Accéder à mon tableau de bord" : "Commencer gratuitement"} <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </section>
    </>
  );
}

/** Petites illustrations des quatre temps de la méthode. */
function MethodVisual({ step }: { step: number }) {
  if (step === 0)
    return (
      <div aria-hidden className="h-[110px] rounded-[14px] bg-white/[0.06] p-4">
        {["70%", "92%", "84%", "55%"].map((w) => (
          <div key={w} className="mb-2.5 h-[7px] rounded bg-white/15" style={{ width: w }} />
        ))}
      </div>
    );
  if (step === 1)
    return (
      <div aria-hidden className="h-[110px] rounded-[14px] bg-black/30 px-4 py-3.5 font-mono text-[11px] leading-[1.8] text-[#8fa596]">
        <span className="text-saffron">def</span> nettoyer(df):
        <br />
        &nbsp;&nbsp;df = df.dropna()
        <br />
        &nbsp;&nbsp;<span className="text-saffron">return</span> df
        <br />
        <span className="text-[#6fc48f]">✓ solution détaillée</span>
      </div>
    );
  if (step === 2)
    return (
      <div aria-hidden className="h-[110px] rounded-[14px] bg-white px-4 py-3.5">
        <p className="text-[11.5px] font-semibold">Question 4 sur {CHAPTER_DRAW}</p>
        <div className="mt-2.5 grid gap-1.5">
          <div className="h-[18px] rounded-md border-[1.5px] border-[#ebe8e1]" />
          <div className="h-[18px] rounded-md border-[1.5px] border-[#2f8a52] bg-[#eef7f1]" />
          <div className="h-[18px] rounded-md border-[1.5px] border-[#ebe8e1]" />
        </div>
      </div>
    );
  return (
    <div aria-hidden className="grid h-[110px] place-items-center rounded-[14px] bg-white/[0.06]">
      <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#6fc48f" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="5" y="11" width="14" height="10" rx="2" />
        <path d="M8 11V7a4 4 0 0 1 7.8-1.2" />
        <path d="M12 15v2" />
      </svg>
    </div>
  );
}
