-- Garde-fou du catalogue publié : le seed/migration ne doit jamais réintroduire des tests génériques ou incomplets.
do $catalogue$
declare
  published_count integer;
  short_count integer;
  duplicate_count integer;
  forbidden_count integer;
begin
  select count(*) into published_count
  from public.problems
  where status = 'published';

  select count(*) into short_count
  from public.problems
  where status = 'published'
    and length(trim(coalesce(verification_test, ''))) < 700;

  select count(*) into duplicate_count
  from (
    select verification_test
    from public.problems
    where status = 'published'
    group by verification_test
    having count(*) > 1
  ) duplicates;

  select count(*) into forbidden_count
  from public.problems
  where status = 'published'
    and (
      verification_test ilike 'Rejouer le calcul ou l''expérience sur un jeu de données figé.%'
      or verification_test ilike 'Parcours de paiement en environnement de test, du panier à la confirmation serveur%'
      or verification_test ilike 'Envoyer un message de test vers plusieurs boîtes, inspecter SPF/DKIM/DMARC%'
      or verification_test ilike 'Tester la même page dans les langues prévues, puis en largeur mobile et avec du texte RTL.%'
    );

  if published_count <> 100 then raise exception 'Catalogue publié inattendu : % au lieu de 100', published_count; end if;
  if short_count <> 0 then raise exception 'Tests de vérification trop courts : %', short_count; end if;
  if duplicate_count <> 0 then raise exception 'Tests de vérification dupliqués : %', duplicate_count; end if;
  if forbidden_count <> 0 then raise exception 'Anciens templates de vérification détectés : %', forbidden_count; end if;
  if exists (select 1 from pg_extension where extname = 'pg_net')
     and exists (
       select 1
       from pg_extension
       where extname = 'pg_net'
         and extnamespace::regnamespace::text = 'public'
     )
  then raise exception 'pg_net doit être installé hors du schéma public'; end if;
end $catalogue$;
