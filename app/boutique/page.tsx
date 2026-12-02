import type { Metadata } from "next";
import { getCatalog } from "@/lib/catalog";
import { parseFilters } from "@/lib/search";
import { CatalogView } from "@/components/CatalogView";

export const metadata: Metadata = {
  title: "Catalogue numérique et services",
  description: "Produits numériques et services Assavendo : recherche, filtres et informations détaillées.",
  alternates: { canonical: "/boutique" },
};
export const revalidate = 60;

export default async function Boutique({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const catalog = await getCatalog();
  const filters = parseFilters(sp);
  const page = Number(Array.isArray(sp.page) ? sp.page[0] : sp.page) || 1;
  return <CatalogView catalog={catalog} filters={filters} basePath="/boutique" page={page} title={filters.q ? "Résultats de recherche" : "Catalogue numérique et services"} intro={filters.q ? undefined : "Parcourez les produits numériques et les services web disponibles dans le catalogue Assavendo."} />;
}
