import Link from "next/link";
import { getDomains, searchProblems } from "@/lib/data";
import { ProblemCard } from "@/components/ProblemCard";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export async function ProblemsCatalogue({ searchParams, home = false }: { searchParams: SearchParams; home?: boolean }) {
  const sp = await searchParams;
  const one = (key: string) => {
    const value = sp[key];
    return (Array.isArray(value) ? value[0] : value) ?? "";
  };
  const [domains, results] = await Promise.all([
    getDomains(),
    searchProblems({
      q: one("q").slice(0, 80),
      domain: one("domaine"),
      format: one("format"),
      audience: one("public"),
    }),
  ]);
  const active = Boolean(one("q") || one("domaine") || one("format") || one("public"));

  return (
    <>
      <section className={home ? "hero" : "section"}>
        <div className="wrap">
          <p className="eyebrow">{home ? "Développement web full-stack" : "Catalogue des problèmes web"}</p>
          <h1>{home ? "Un problème concret. Une analyse technique. Une correction vérifiée." : "Problèmes web : symptômes, causes et corrections"}</h1>
          <p className="lede" style={{ maxWidth: "78ch" }}>
            {home
              ? "Assavendo intervient sur des sites, applications web, e-commerce et outils métier. Chaque fiche part d'un symptôme réel : ce que l'utilisateur observe, ce que le code ou l'infrastructure révèle, la correction à appliquer et la manière de vérifier qu'elle tient dans le temps."
              : "Une fiche ne sert pas à vendre une promesse générique. Elle décrit ce que vous pouvez observer, ce qu'il faut contrôler, les corrections possibles et les éléments à vérifier avant de considérer le problème comme traité."}
          </p>

          <form className="filters" role="search" aria-label="Rechercher un problème">
            <label className="field">Rechercher
              <input className="input" type="search" name="q" defaultValue={one("q")} placeholder="Paiement, lenteur, DNS, sécurité…" />
            </label>
            <label className="field">Domaine
              <select className="input" name="domaine" defaultValue={one("domaine")}>
                <option value="">Tous les domaines</option>
                {domains.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}
              </select>
            </label>
            <label className="field">Format
              <select className="input" name="format" defaultValue={one("format")}>
                <option value="">Tous</option>
                <option value="tool">Avec un outil</option>
                <option value="study">Étude et correction</option>
              </select>
            </label>
            <label className="field">Public
              <select className="input" name="public" defaultValue={one("public")}>
                <option value="">Tous</option>
                <option value="entreprise">Entreprise</option>
                <option value="particulier">Particulier</option>
              </select>
            </label>
            <button className="btn btn-primary" type="submit">Rechercher</button>
          </form>

          <p aria-live="polite" className="muted">
            {results.length} {results.length > 1 ? "problèmes" : "problème"} correspondant{results.length > 1 ? "s" : ""} à ces critères
            {active ? <> · <Link href={home ? "/" : "/problemes"}>Réinitialiser</Link></> : null}
          </p>

          {results.length ? (
            <div className="cards">{results.map((p) => <ProblemCard key={p.id} p={p} />)}</div>
          ) : (
            <div className="panel">
              <h2 style={{ fontSize: "1.3rem" }}>Aucun résultat</h2>
              <p>Essayez un terme plus général ou décrivez directement votre situation. Le diagnostic peut partir du symptôme plutôt que du nom de la technologie.</p>
              <Link className="btn btn-primary" href="/contact?sujet=Demande%20de%20diagnostic">Décrire le problème</Link>
            </div>
          )}
        </div>
      </section>

      {home ? (
        <>
          <section className="section-tight" aria-labelledby="method-home">
            <div className="wrap">
              <div className="section-head">
                <p className="eyebrow">Une démarche d'ingénierie</p>
                <h2 id="method-home">Comprendre avant de modifier</h2>
                <p className="muted" style={{ maxWidth: "72ch" }}>
                  Lecture du code et de l'infrastructure concernés, reproduction du problème, correction ciblée, tests de non-régression puis vérification en conditions réelles. Les outils servent à établir des faits et des mesures ; ils ne remplacent pas l'analyse du contexte.
                </p>
              </div>
              <ol className="steps">
                <li><h3>Observer</h3><p>Partir du comportement réel : logs, requêtes, navigateur, données et parcours utilisateur selon le cas.</p></li>
                <li><h3>Expliquer</h3><p>Identifier la cause racine, les dépendances et les effets de bord possibles avant de modifier le code.</p></li>
                <li><h3>Corriger</h3><p>Appliquer le changement au bon niveau : interface, serveur, base de données, intégration ou infrastructure.</p></li>
                <li><h3>Vérifier</h3><p>Rejouer le scénario initial, tester les cas limites et documenter ce qui a été modifié et vérifié.</p></li>
              </ol>
            </div>
          </section>
          <section className="section-tight">
            <div className="wrap">
              <div className="cta-band">
                <div>
                  <h2>Vous ne trouvez pas votre problème ?</h2>
                  <p>Décrivez le symptôme, le contexte technique et ce qui a déjà été essayé. Le diagnostic commence par ces éléments.</p>
                </div>
                <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                  <Link className="btn btn-signal btn-lg" href="/contact?sujet=Demande%20de%20diagnostic">Demander un diagnostic</Link>
                  <Link className="btn btn-ghost btn-lg" href="/numerique">Voir les produits numériques</Link>
                </div>
              </div>
            </div>
          </section>
        </>
      ) : null}
    </>
  );
}
