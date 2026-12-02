import type { DomainSlug } from "./domains.ts";

export type DraftSeed = {
  slug: string; domain: DomainSlug; title: string; who: string; symptom: string; cause: string; what_we_do: string;
  stack: string[]; audiences: ("entreprise" | "particulier")[]; sort: number;
};

/** Aucun brouillon initial restant. Toute nouvelle fiche doit être complétée avant publication. */
export const drafts: DraftSeed[] = [];
