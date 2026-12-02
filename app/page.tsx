import type { Metadata } from "next";
import { ProblemsCatalogue } from "@/components/ProblemsCatalogue";

export const metadata: Metadata = {
  title: "Problèmes web, développement full-stack et solutions numériques",
  description: "Catalogue technique de problèmes web : symptômes, causes, corrections et vérifications. Assavendo intervient sur le front-end, le back-end, les données, les intégrations et l'infrastructure.",
  alternates: { canonical: "/" },
};

export default function Home({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return <ProblemsCatalogue searchParams={searchParams} home />;
}
