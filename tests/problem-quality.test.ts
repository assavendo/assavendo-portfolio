import test from "node:test";
import assert from "node:assert/strict";
import { problems } from "../content/problems.ts";
import { problemArtSignature } from "../lib/problem-art.ts";

test("qualité éditoriale du catalogue des problèmes", () => {
  const verification = new Set<string>();
  const artSignatures = new Set<string>();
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
    for (const value of [p.hook, p.symptom, ...p.deliverables]) {
      for (const fragment of forbidden) {
        assert.equal(value.includes(fragment), false, p.slug);
      }
    }
    verification.add(p.verification_test);
    artSignatures.add(problemArtSignature(p.slug, p.title));
  }

  assert.equal(verification.size, problems.length);
  assert.equal(artSignatures.size, problems.length);
  assert.equal(new Set(problems.map((p) => p.slug)).size, problems.length);
});
