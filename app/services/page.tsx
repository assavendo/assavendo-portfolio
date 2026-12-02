import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedProblems } from "@/lib/data";
import { offers, steps } from "@/lib/site-content";
import { DomainArt } from "@/components/DomainArt";

export const revalidate = 120;
export const metadata: Metadata = {
  title: "Services et solutions web",
  description: "Développement, correction, sécurité, performance, e-commerce et automatisation : problèmes décrits, périmètre défini, résultats vérifiés.",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage() {
  const problems = await getPublishedProblems();
  const count = (slug: string) => problems.filter((p) => p.domains?.slug === slug).length;
  return (
    <div>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">Développement web full-stack</p>
            <h1>Diagnostiquer, corriger et vérifier un problème web.</h1>
            <p className="lede">Assavendo intervient sur des sites, applications web, boutiques et outils métier. L'analyse couvre, selon le besoin, l'interface, le serveur, les API, la base de données, les intégrations et l'infrastructure. L'objectif est de corriger la cause du problème et de vérifier le comportement après intervention.</p>
            <div className="hero-actions"><Link className="btn btn-signal btn-lg" href="/contact?sujet=Demande%20de%20diagnostic">Demander un diagnostic</Link><Link className="btn btn-ghost btn-lg" href="/problemes">Voir les problèmes</Link></div>
          </div>
          <div className="hero-proof"><ul>
            <li><b>Analyse du système</b><span>Code, données, API, configuration, intégrations, logs et parcours utilisateur selon le problème.</span></li>
            <li><b>Corrections regroupées</b><span>Les changements liés sont traités dans un même lot afin de ne pas corriger un symptôme en laissant la cause intacte.</span></li>
            <li><b>Validation technique</b><span>Le scénario initial est rejoué, les cas limites sont contrôlés et les limites restantes sont documentées.</span></li>
          </ul></div>
        </div>
      </section>

      <section className="section" aria-labelledby="offres-titre">
        <div className="wrap">
          <div className="section-head"><p className="eyebrow">Domaines d'intervention</p><h2 id="offres-titre">Les problèmes fréquents que nous traitons</h2><p className="muted">Chaque domaine regroupe des problèmes concrets et des corrections que l'on peut vérifier techniquement.</p></div>
          <div className="offers">
            {offers.map((o) => <article key={o.domain} className="offer"><div className="offer-icon" style={{ overflow: "hidden", padding: 0 }}><DomainArt slug={o.domain} /></div><h3>{o.title}</h3><p>{o.text}</p><ul>{o.points.map((x) => <li key={x}>{x}</li>)}</ul><Link className="more" href={"/problemes?domaine="+o.domain}>Voir les fiches ({count(o.domain)}) →</Link></article>)}
          </div>
        </div>
      </section>

      <section className="section-tight" aria-labelledby="methode-titre">
        <div className="wrap">
          <div className="section-head"><p className="eyebrow">Méthode</p><h2 id="methode-titre">Du symptôme à une correction vérifiable</h2></div>
          <ol className="steps">{steps.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>)}</ol>
        </div>
      </section>

      <section className="section-tight">
        <div className="wrap"><div className="cta-band"><div><h2>Votre problème n'est pas documenté ?</h2><p>Décrivez le symptôme, le contexte technique et ce qui a déjà été essayé. Nous partons de ces éléments pour cadrer le diagnostic.</p></div><Link className="btn btn-signal btn-lg" href="/contact?sujet=Demande%20de%20diagnostic">Décrire le problème</Link></div></div>
      </section>
    </div>
  );
}
