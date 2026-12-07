import { Search } from "lucide-react";

/**
 * Champ de recherche de l'en-tête : envoie la requête au catalogue (/parcours?q=…), qui filtre les parcours
 * par titre, compétences, objectifs, modules et chapitres. Fonctionne sans JavaScript.
 */
export function SiteSearch({ className = "", defaultValue = "" }: { className?: string; defaultValue?: string }) {
  return (
    <form action="/parcours" method="get" role="search" className={className}>
      <label className="flex h-10 items-center gap-2.5 rounded-xl border border-transparent bg-bg-muted px-3.5 text-fg-subtle transition focus-within:border-border-strong focus-within:bg-bg-elevated">
        <Search className="size-4 shrink-0" aria-hidden />
        <span className="sr-only">Rechercher un métier ou une compétence</span>
        <input
          type="search"
          name="q"
          defaultValue={defaultValue}
          placeholder="Rechercher un métier, une compétence…"
          maxLength={80}
          className="w-full min-w-0 bg-transparent text-[13.5px] text-fg outline-none placeholder:text-fg-subtle"
        />
      </label>
    </form>
  );
}
