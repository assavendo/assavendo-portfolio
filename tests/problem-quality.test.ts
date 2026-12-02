import test from "node:test";
import assert from "node:assert/strict";
import { problems } from "../content/problems.ts";
import { problemArtSignature } from "../lib/problem-art.ts";

const stopWords = new Set(["nous","votre","notre","avec","dans","pour","sans","puis","avant","après","selon","entre","comme","côté","chaque","toutes","leurs","leur","plus","moins","site","outil","outils","page","pages","client","clients","application","applications","mécanisme","parcours"]);
function coreVerification(value: string) { return value.replace(/\s*Cas ciblé\s*:[\s\S]*$/i, "").trim(); }
function methodTerms(value: string) { const tokens = value.toLocaleLowerCase().match(/[a-zà-ÿ0-9-]{7,}/g) ?? []; return [...new Set(tokens)].filter((t) => !stopWords.has(t)); }

test("qualité professionnelle du catalogue", () => {
  assert.equal(problems.length, 100);
  const cores = new Set<string>();
  const art = new Set<string>();
  const forbidden = ["Rejouer le calcul ou l'expérience sur un jeu de données figé.", "Parcours de paiement en environnement de test, du panier à la confirmation serveur", "Envoyer un message de test vers plusieurs boîtes, inspecter SPF/DKIM/DMARC", "Tester la même page dans les langues prévues, puis en largeur mobile et avec du texte RTL."];
  for (const p of problems) {
    const v = p.verification_test?.trim() ?? "";
    assert.ok(p.what_we_do.trim().length >= 80, p.slug);
    assert.ok(v.length >= 700, p.slug);
    assert.match(v, /^Préconditions\s*:/, p.slug);
    assert.match(v, /Action\s*:/, p.slug);
    assert.match(v, /Observations\s*:/, p.slug);
    assert.match(v, /Critère de réussite\s*:/, p.slug);
    assert.match(v, /Cas limite \/ non-régression\s*:/, p.slug);
    assert.match(v, /Cas ciblé\s*:/, p.slug);
    assert.ok(v.includes(p.symptom), p.slug + ": le symptôme source doit être testé");
    for (const fragment of forbidden) assert.equal(v.includes(fragment), false, p.slug);
    const overlap = methodTerms(p.what_we_do).filter((term) => v.toLocaleLowerCase().includes(term)).slice(0, 3);
    assert.ok(overlap.length >= 1, p.slug + ": aucun mécanisme de la méthode dans le test");
    const titleTokens = p.title.toLocaleLowerCase().match(/[a-zà-ÿ0-9-]{5,}/g) ?? [];
    const titleTerms = [...new Set(titleTokens)].filter((term) => !stopWords.has(term) && v.toLocaleLowerCase().includes(term));
    assert.ok(titleTerms.length >= 1, p.slug + ": le test ne relie pas explicitement le scénario au problème");
    cores.add(coreVerification(v));
    art.add(problemArtSignature(p.slug, p.title));
  }
  assert.equal(cores.size, problems.length);
  assert.equal(art.size, problems.length);
  assert.equal(new Set(problems.map((p) => p.slug)).size, problems.length);
});
