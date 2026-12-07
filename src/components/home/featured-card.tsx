import type React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ParcoursRow } from "@/lib/queries";
import { JOBS, SIGLES } from "@/lib/home";
import { parcoursTone } from "@/components/ui/parcours-icon";

type Course = ParcoursRow & { module_count: number; chapter_count: number };

/** Carte « photo plein cadre » d'un parcours mis en avant sur l'accueil. */
export function FeaturedCard({ course: p }: { course: Course }) {
  const tone = parcoursTone(p.color);
  const sigle = SIGLES[p.slug] ?? p.title.slice(0, 2).toUpperCase();
  return (
    <Link
      href={`/parcours/${p.slug}`}
      className="group relative flex h-[380px] flex-col overflow-hidden rounded-[22px] p-4 text-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
      style={{ background: tone.color } as React.CSSProperties}
      title={p.cover ? `Photo : ${p.cover.author} (Unsplash)` : undefined}
    >
      {p.cover ? (
        <Image
          src={p.cover.src}
          alt={p.cover.alt}
          fill
          sizes="(min-width: 1024px) 290px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.18),transparent_45%),repeating-linear-gradient(135deg,rgba(255,255,255,0.07)_0_12px,transparent_12px_24px)]"
        />
      )}
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,16,12,0.05)_20%,rgba(10,16,12,0.88)_100%)]" />
      <div className="relative flex items-start justify-between">
        <span className="rounded-full border border-white/35 bg-white/20 px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm">{p.domain}</span>
        <span className="rounded-lg bg-black/35 px-2 py-1 font-mono text-[11px] font-semibold">{sigle}</span>
      </div>
      <div className="relative mt-auto">
        <p className="font-mono text-[11px] text-white/75">
          {p.module_count} modules · {p.chapter_count} chapitres
        </p>
        <h3 className="mt-1.5 text-xl font-bold leading-tight tracking-[-0.025em]">{p.title}</h3>
        <p className="mt-2 line-clamp-3 text-[12.5px] leading-normal text-white/80">{p.tagline}</p>
        <div className="mt-3.5 flex items-center justify-between gap-2.5">
          <span className="text-[11.5px] font-semibold text-saffron">{JOBS[p.slug] ?? ""}</span>
          <span className="flex size-[34px] shrink-0 items-center justify-center rounded-full bg-white text-[#14201a] transition group-hover:translate-x-1">
            <ArrowRight className="size-4" aria-hidden />
          </span>
        </div>
      </div>
    </Link>
  );
}
