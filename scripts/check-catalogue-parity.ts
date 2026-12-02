import { createClient } from "@supabase/supabase-js";
import { problems } from "../content/problems.ts";

const url = process.env.SUPABASE_URL;
const secret = process.env.SUPABASE_SECRET_KEY;
if (!url || !secret) {
  console.error("Parité catalogue impossible : SUPABASE_URL et SUPABASE_SECRET_KEY sont requis.");
  process.exit(2);
}

const client = createClient(url, secret, { auth: { autoRefreshToken: false, persistSession: false } });
const { data, error } = await client
  .from("problems")
  .select("slug, verification_test")
  .eq("status", "published");

if (error) {
  console.error("Lecture Supabase échouée :", error.message);
  process.exit(1);
}

const expected = new Map(problems.map((p) => [p.slug, p.verification_test?.trim() ?? ""]));
const actual = new Map((data ?? []).map((p) => [p.slug, (p.verification_test ?? "").trim()]));
const errors: string[] = [];

for (const slug of expected.keys()) {
  if (!actual.has(slug)) errors.push(`problème absent en production : ${slug}`);
  else if (actual.get(slug) !== expected.get(slug)) errors.push(`verification_test différent : ${slug}`);
}
for (const slug of actual.keys()) if (!expected.has(slug)) errors.push(`problème publié non présent dans le catalogue Git : ${slug}`);
if (actual.size !== expected.size) errors.push(`nombre de fiches différent : Git=${expected.size}, Supabase=${actual.size}`);

if (errors.length) {
  console.error(`Parité catalogue refusée (${errors.length} anomalie(s)) :`);
  for (const error of errors.slice(0, 50)) console.error(`- ${error}`);
  process.exit(1);
}
console.log(`Parité catalogue OK : ${expected.size} fiches publiées synchronisées.`);
