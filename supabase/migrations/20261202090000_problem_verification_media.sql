-- Enrichissement des fiches « problèmes » : test de vérification explicite.
alter table public.problems
  add column if not exists verification_test text not null default '';

comment on column public.problems.verification_test is
  'Test reproductible et critère observable utilisés pour vérifier la correction de la fiche.';
