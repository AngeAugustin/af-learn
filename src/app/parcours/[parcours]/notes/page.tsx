import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Layers, NotebookPen } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { getCourse } from "@/lib/queries";
import { getHandwrittenNotes, splitIntoSheets } from "@/lib/handwritten-notes";
import { HandwrittenNotesView } from "@/components/content/handwritten-notes";
import { HandwrittenNotesDownload } from "@/components/content/handwritten-notes-download";

type Params = { parcours: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const slug = (await params).parcours;
  const course = await getCourse(slug, null);
  if (!course || course.parcours.status === "hidden" || !getHandwrittenNotes(slug)) {
    return { title: "Notes manuscrites", robots: { index: false } };
  }
  return {
    title: `Notes manuscrites · ${course.parcours.title}`,
    description: `Tout le parcours ${course.parcours.title} résumé en notes manuscrites illustrées.`,
  };
}

export default async function NotesPage({ params }: { params: Promise<Params> }) {
  const { parcours: slug } = await params;
  const notes = getHandwrittenNotes(slug);
  if (!notes) notFound();
  const user = await getCurrentUser();
  const course = await getCourse(slug, user?.id ?? null);
  if (!course) notFound();
  const { parcours, modules } = course;
  if (parcours.status === "coming_soon") notFound();
  if (parcours.status === "hidden" && user?.role !== "admin") notFound();

  const sheetCount = splitIntoSheets(notes.modules).length;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:py-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Link
            href={`/parcours/${parcours.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-fg-muted transition hover:text-brand"
          >
            <ArrowLeft className="size-4" aria-hidden /> Retour au parcours
          </Link>
          <div className="mt-4 flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
              <NotebookPen className="size-5" aria-hidden />
            </span>
            <div>
              <p className="label-mono text-brand">Vue d&apos;ensemble</p>
              <h1 className="text-2xl font-bold tracking-tight text-fg sm:text-3xl">Notes manuscrites · {parcours.title}</h1>
            </div>
          </div>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-fg-muted">
            Tout le parcours sur quelques feuilles de cahier : les modules, les chapitres, les projets et l&apos;essentiel à
            retenir. À relire avant de commencer, puis au fil de votre progression.
          </p>
          <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-fg-subtle">
            <span className="inline-flex items-center gap-1.5">
              <Layers className="size-3.5" aria-hidden /> {modules.length} modules
            </span>
            <span className="inline-flex items-center gap-1.5">
              <NotebookPen className="size-3.5" aria-hidden /> {sheetCount} feuilles
            </span>
          </p>
        </div>
        <HandwrittenNotesDownload
          title={parcours.title}
          fileName={`notes-manuscrites-${parcours.slug}.pdf`}
          pageCount={sheetCount}
        />
      </div>

      <HandwrittenNotesView notes={notes} />
    </div>
  );
}
