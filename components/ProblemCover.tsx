import type { Problem } from "@/lib/types";
import { ProblemArt } from "./ProblemArt";

/**
 * Visuel de fiche : illustration technique originale et déterministe.
 * Chaque problème possède une composition différente calculée depuis son slug,
 * avec un motif sémantique choisi à partir de son sujet. Aucune photo générique
 * ou ressource distante n'est utilisée comme substitut.
 */
export function ProblemCover({ p }: { p: Pick<Problem, "slug" | "title" | "domains">; priority?: boolean; sizes?: string }) {
  return <ProblemArt slug={p.slug} title={p.title} />;
}
