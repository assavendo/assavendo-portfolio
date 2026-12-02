import test from "node:test";
import assert from "node:assert/strict";
import { problems } from "../content/problems.ts";

test("qualité éditoriale des 100 problèmes", () => {
  assert.equal(problems.length, 100);
  const verification = new Set<string>();
  const covers = new Set<string>();
  const forbidden = [
    "Le symptôme est visible rapidement :",
    "Le temps perdu est souvent visible dans le quotidien :",
    "La difficulté devient concrète dès que",
    "Diagnostic technique documenté, avec reproduction du symptôme",
    "Cartographie du processus réel et des exceptions",
    "Audit des langues, contenus, navigation et contraintes techniques",
    "Reproduction du problème sur le parcours concerné",
    "Profilage des données et relevé des incohérences",
    "Inventaire des formats, usages et contraintes de diffusion",
    "Cartographie du flux actuel et des points de décision",
  ];

  for (const p of problems) {
    assert.ok(p.what_we_do.trim().length >= 80, p.slug);
    assert.ok(p.verification_test?.trim().length >= 120, p.slug);
    assert.match(p.verification_test ?? "", /Critère de réussite\s*:/i, p.slug);
    assert.ok(p.cover_url?.startsWith("https://images.unsplash.com/"), p.slug);
    assert.ok(p.cover_alt.trim().length >= 20, p.slug);
    assert.match(p.cover_credit ?? "", /Unsplash/i, p.slug);

    for (const value of [p.hook, p.symptom, ...p.deliverables]) {
      for (const fragment of forbidden) {
        assert.equal(value.includes(fragment), false, p.slug);
      }
    }
    verification.add(p.verification_test);
    if (p.cover_url) covers.add(p.cover_url);
  }

  assert.equal(verification.size, 100);
  assert.ok(covers.size >= 8);
});
