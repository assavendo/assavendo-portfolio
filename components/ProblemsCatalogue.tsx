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
              ? "Assavendo documente et traite des problèmes rencontrés sur des sites, applications web, boutiques et outils métier. Chaque fiche part d'un symptôme observable, identifie les causes techniques probables, précise les corrections à envisager et indique comment vérifier le résultat."
              : "Chaque fiche décrit un problème précis : ce que l'utilisateur voit, ce qu'il faut examiner dans le code et l'infrastructure, les corrections possibles et les contrôles à effectuer après intervention. Le diagnostic doit partir des faits, pas d'une hypothèse sur la technologie."}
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
              <p>Essayez un terme plus général ou décrivez directement votre situation. Un problème peut être diagnostiqué à partir de son comportement avant de connaître la cause exacte.</p>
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
                <p className="eyebrow">Périmètre technique</p>
                <h2 id="method-home">Une intervention full-stack, du navigateur à l'infrastructure</h2>
                <p className="muted" style={{ maxWidth: "72ch" }}>
                  Un dysfonctionnement visible dans l'interface peut venir du serveur, d'une requête API, d'une base de données, d'une intégration externe ou de la configuration d'hébergement. L'analyse couvre le chemin réellement exécuté avant de décider où corriger.
                </p>
              </div>
              <ol className="steps">
                <li><h3>Observer</h3><p>Reproduire le comportement et relever les éléments utiles : logs, requêtes réseau, données, configuration, navigateur et parcours utilisateur.</p></li>
                <li><h3>Expliquer</h3><p>Remonter jusqu'à la cause racine, vérifier les dépendances et identifier les effets de bord possibles avant toute modification.</p></li>
                <li><h3>Corriger</h3><p>Appliquer le changement au niveau approprié : interface, serveur, base de données, intégration, configuration ou infrastructure.</p></li>
                <li><h3>Vérifier</h3><p>Rejouer le scénario initial, couvrir les cas limites et contrôler qu'une correction n'introduit pas de régression ailleurs.</p></li>
              </ol>
            </div>
          </section>
          <section className="section-tight">
            <div className="wrap">
              <div className="cta-band">
                <div>
                  <h2>Vous ne trouvez pas votre problème ?</h2>
                  <p>Décrivez le symptôme, le contexte technique, les erreurs observées et ce qui a déjà été essayé. Le diagnostic peut commencer sans que vous connaissiez la cause.</p>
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
