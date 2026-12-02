import type { Metadata } from "next";
import { ProblemsCatalogue } from "@/components/ProblemsCatalogue";

export const metadata: Metadata = {
  title: "Problèmes web : symptômes, causes et corrections",
  description: "Fiches techniques sur les problèmes de sites, e-commerce, sécurité, automatisation, données et accessibilité, avec corrections et points de vérification.",
  alternates: { canonical: "/problemes" },
};

export default function Problemes({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return <ProblemsCatalogue searchParams={searchParams} />;
}
