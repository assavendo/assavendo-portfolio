export type ProblemArtKind =
  | "search" | "shield" | "mail" | "payment" | "commerce" | "analytics" | "experiment"
  | "performance" | "calendar" | "data" | "workflow" | "document" | "media" | "language"
  | "accessibility" | "learning" | "people" | "server" | "legal" | "logistics" | "network";

const rules: Array<[RegExp, ProblemArtKind]> = [
  [/google|referencement|seo|maps|recherche|invisible|classement/, "search"],
  [/securite|pirat|mot-de-passe|hacking|api-publiee|cookie|confidentialite|certificat/, "shield"],
  [/email|spam|newsletter|mail|candidatures|faux-email/, "mail"],
  [/paiement|panier|carte|chargeback|mobile-money|don|encaisser|abonnement/, "payment"],
  [/produit|stock|boutique|marketplace|commerce|livraison|frais-de-livraison/, "commerce"],
  [/publicitaire|rentabilite|vente|conversion|prospects|trafic|avis|analytics|rapport-mensuel|indicateur|chiffre/, "analytics"],
  [/test-ab|statistique|experience/, "experiment"],
  [/image|photo|lent|vitesse|quatre-secondes|connexion-lente|connexion-coupee|ralentit/, "performance"],
  [/rendez-vous|planning|calendrier|reunion|agenda/, "calendar"],
  [/csv|donnee|donnees|exports|releve|tableur|classeur|fichier|factures-saisies|clients-en-double/, "data"],
  [/automatisation|ia-|chatbot|assistant|questions-de-clients|veille|reponses-de-l-ia/, "workflow"],
  [/facture|devis|prix|tresorerie|argent|financ|a-court-de-tresorerie/, "document"],
  [/video|audio|presentation|visuel|logo|graphiste|livre-blanc|guide/, "media"],
  [/tradu|langue|arabe|multilingue/, "language"],
  [/accessibilite|handicap|clavier|inscription-impossible-sans-adresse-email/, "accessibility"],
  [/formation|cours|apprenants|vocabulaire|examen|apprendre|certificat/, "learning"],
  [/cv|employe|rh|recrut|candidature|association/, "people"],
  [/serveur|infrastructure|wordpress|site-qui-tombe|site-tombe|donnees-faute-de-sauvegarde/, "server"],
  [/mentions-legales|politique|droit|legal|cookies|perimetre|mission-qui-derape/, "legal"],
  [/colis|restaurant|immobiliere|artisan|devis-impossibles|demande-de-devis/, "logistics"],
  [/dns|https|domaine|reseau|api|connexion/, "network"],
];

export function problemArtKind(slug: string, title = ""): ProblemArtKind {
  const hay = `${slug} ${title}`.toLowerCase();
  return rules.find(([pattern]) => pattern.test(hay))?.[1] ?? "workflow";
}

export function problemArtSeed(slug: string): number {
  let h = 2166136261;
  for (let i = 0; i < slug.length; i++) {
    h ^= slug.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Signature stable : le visuel change avec chaque problème, sans dépendre d'une ressource distante. */
export function problemArtSignature(slug: string, title = ""): string {
  return `${problemArtKind(slug, title)}:${problemArtSeed(slug).toString(16)}`;
}

export function artNumbers(seed: number) {
  return {
    a: seed % 61,
    b: Math.floor(seed / 61) % 61,
    c: Math.floor(seed / 3721) % 61,
    d: Math.floor(seed / 226981) % 61,
  };
}
