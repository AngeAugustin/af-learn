"use client";

import { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { buildImagesPdf } from "@/lib/pdf/image-pdf";
import { rasterizeSketchnoteFigure, triggerPdfDownload } from "@/lib/pdf/sketchnote-canvas";

/** Télécharge les feuilles de notes manuscrites de la page (data-notes-sheet) en un PDF, une page A4 par feuille. */
export function HandwrittenNotesDownload({
  title,
  fileName,
  pageCount,
}: {
  title: string;
  fileName: string;
  pageCount: number;
}) {
  const [state, setState] = useState<"idle" | "working" | "error">("idle");
  const [progress, setProgress] = useState(0);

  async function download() {
    const sheets = [...document.querySelectorAll<HTMLElement>("[data-notes-sheet]")];
    if (sheets.length === 0) return;
    setState("working");
    setProgress(0);
    try {
      const pages = [];
      for (let i = 0; i < sheets.length; i++) {
        pages.push(
          await rasterizeSketchnoteFigure(sheets[i], `Cursus · ${title} · notes manuscrites · ${i + 1} / ${sheets.length}`),
        );
        setProgress(i + 1);
      }
      triggerPdfDownload(buildImagesPdf(pages, { title: `Notes manuscrites : ${title}` }), fileName);
      setState("idle");
      setProgress(0);
    } catch (error) {
      console.error(error);
      setState("error");
    }
  }

  return (
    <div className="flex flex-col items-start gap-1.5 sm:items-end">
      <button
        type="button"
        onClick={download}
        disabled={state === "working"}
        className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-brand-fg shadow-card transition hover:bg-brand-strong disabled:cursor-wait disabled:opacity-70"
      >
        {state === "working" ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Download className="size-4" aria-hidden />}
        {state === "working" ? `Préparation… ${progress}/${pageCount}` : `Télécharger le PDF (${pageCount} pages)`}
      </button>
      {state === "error" && (
        <p role="alert" className="text-xs text-danger">
          Le PDF n&apos;a pas pu être généré. Réessayez dans un instant.
        </p>
      )}
    </div>
  );
}
