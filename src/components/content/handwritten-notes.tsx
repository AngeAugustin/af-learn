import "@fontsource/kalam/300.css";
import "@fontsource/kalam/400.css";
import { Fragment } from "react";
import {
  notesMeta,
  parseRich,
  splitIntoSheets,
  type HandwrittenNotes,
  type NoteLine,
  type NotesModule,
  type Rich,
} from "@/lib/handwritten-notes";
import { NotesDoodle, NotesFlow } from "./notes-doodles";

const LETTERS = "abcdefghijklmnopqrstuvwxyz";

function RichText({ value }: { value: Rich }) {
  return (
    <>
      {parseRich(value).map((t, i) => {
        switch (t.kind) {
          case "highlight":
            return <mark key={i} className="nb-hl">{t.text}</mark>;
          case "highlight-blue":
            return <mark key={i} className="nb-hl nb-hl-blue">{t.text}</mark>;
          case "highlight-pink":
            return <mark key={i} className="nb-hl nb-hl-pink">{t.text}</mark>;
          case "strike":
            return <s key={i} className="nb-strike">{t.text}</s>;
          case "underline":
            return <u key={i} className="nb-underline">{t.text}</u>;
          case "aside":
            return <span key={i} className="nb-aside">({t.text})</span>;
          default:
            return <Fragment key={i}>{t.text}</Fragment>;
        }
      })}
    </>
  );
}

function Line({ line, index }: { line: NoteLine; index: number }) {
  if ("chapter" in line) {
    return (
      <p className="nb-line nb-indent">
        <span className="nb-letter">{LETTERS[index] ?? "•"})</span> <RichText value={line.chapter} />
      </p>
    );
  }
  if ("project" in line) {
    return (
      <p className="nb-line nb-indent nb-project">
        <span aria-hidden>★ </span>
        <RichText value={line.project} />
      </p>
    );
  }
  if ("warning" in line) {
    return (
      <p className="nb-line nb-warning">
        <span aria-hidden>! </span>
        <RichText value={line.warning} />
      </p>
    );
  }
  return (
    <p className="nb-line nb-indent">
      <RichText value={line.text} />
    </p>
  );
}

/** Rang de chaque ligne parmi les chapitres (pour la lettre a, b, c…). */
function chapterIndexes(lines: NoteLine[]): number[] {
  return lines.map((_, i) => lines.slice(0, i).filter((l) => "chapter" in l).length);
}

function Lines({ lines, offset = 0 }: { lines: NoteLine[]; offset?: number }) {
  const indexes = chapterIndexes(lines);
  return (
    <>
      {lines.map((line, i) => (
        <Line key={i} line={line} index={offset + indexes[i]} />
      ))}
    </>
  );
}

function ModuleNotes({ module: m, number }: { module: NotesModule; number: number }) {
  const inlineDoodle = m.doodle && m.doodlePlacement === "inline";
  const inline = inlineDoodle || (m.flow && m.flow.length > 0);
  const side = m.doodle && !inlineDoodle;
  // Dessin en largeur : juste après la première ligne (souvent la définition ou le premier chapitre)
  const [first, ...rest] = m.lines;
  return (
    <section className="nb-module" aria-labelledby={`nb-${m.slug}`}>
      <span className="nb-margin" aria-hidden>
        M{number}
      </span>
      <div className={side ? "nb-split" : undefined}>
        <div className="min-w-0">
          <h2 id={`nb-${m.slug}`} className="nb-title">
            {number}. {m.title}
            {m.aside && (
              <>
                {" "}
                <span className="nb-aside nb-title-aside">({m.aside})</span>
              </>
            )}
          </h2>
          {inline ? (
            <>
              {first && <Lines lines={[first]} />}
              <div className="nb-inline-doodle">
                {inlineDoodle ? <NotesDoodle name={m.doodle!} /> : <NotesFlow steps={m.flow!} />}
              </div>
              <Lines lines={rest} offset={first && "chapter" in first ? 1 : 0} />
            </>
          ) : (
            <Lines lines={m.lines} />
          )}
        </div>
        {side && (
          <div className="nb-side-doodle">
            <NotesDoodle name={m.doodle!} />
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * Notes manuscrites illustrées d'un parcours, sur une ou plusieurs feuilles de cahier.
 * Chaque feuille porte data-notes-sheet pour l'export PDF (une page A4 par feuille).
 */
export function HandwrittenNotesView({ notes }: { notes: HandwrittenNotes }) {
  const sheets = splitIntoSheets(notes.modules);
  return (
    <div className="space-y-8">
      {sheets.map((sheet, si) => (
        <figure key={si} data-notes-sheet className="notebook" aria-label={`Feuille ${si + 1} sur ${sheets.length}`}>
          {si === 0 && (
            <header className="nb-header">
              <div className="nb-split nb-baseline">
                <p className="nb-heading">{notes.title}</p>
                <p className="nb-aside">{notesMeta(notes)}</p>
              </div>
              <Lines lines={notes.intro} />
            </header>
          )}
          {sheet.map((m) => (
            <ModuleNotes key={m.slug} module={m} number={notes.modules.indexOf(m) + 1} />
          ))}
          {si === sheets.length - 1 && (
            <footer className="nb-footer">
              <p className="nb-remember">
                <span aria-hidden>★ </span>
                <RichText value={notes.remember} />
              </p>
              {notes.signoff && <p className="nb-signoff">{notes.signoff}</p>}
            </footer>
          )}
          <p className="nb-pageno" aria-hidden>
            {si + 1} / {sheets.length}
          </p>
        </figure>
      ))}
    </div>
  );
}
