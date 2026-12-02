export const domains = [
  { slug: "sites-performance-referencement", name: "Sites web, performance et référencement", sort: 10, intro: "Performance, architecture, accessibilité de base et indexation : identifier ce qui ralentit ou empêche un site d'être compris et utilisé." },
  { slug: "e-commerce-paiements", name: "E-commerce et paiements", sort: 20, intro: "Panier, paiement, stock, commandes et intégrations : traiter les erreurs de parcours et les incohérences de traitement." },
  { slug: "securite-conformite-fiabilite", name: "Sécurité, conformité et fiabilité", sort: 30, intro: "Accès, protections navigateur, sauvegardes, surveillance et contrôles défensifs : réduire l'exposition et préparer la reprise." },
  { slug: "marketing-acquisition", name: "Marketing et acquisition", sort: 40, intro: "Attribution, campagnes, contenus et conversion : relier les actions à des mesures compréhensibles avant de décider." },
  { slug: "contenu-video-design", name: "Contenu, vidéo et design", sort: 50, intro: "Production, formats, accessibilité et droits : créer des livrables utilisables et reproductibles sur les supports visés." },
  { slug: "automatisation-ia", name: "Automatisation et IA", sort: 60, intro: "Flux répétitifs, intégrations et IA : automatiser avec des contrôles, des limites, des journaux et des mécanismes de reprise." },
  { slug: "donnees-finance-gestion", name: "Données, finance et gestion", sort: 70, intro: "Imports, indicateurs, rapprochements et tableaux : rendre les données cohérentes, explicables et reproductibles." },
  { slug: "formation-produits-numeriques", name: "Formation et produits numériques", sort: 80, intro: "Cours, fichiers, accès et progression : sécuriser la livraison et simplifier l'expérience de l'utilisateur." },
  { slug: "services-rh-metiers", name: "Services, RH et métiers", sort: 90, intro: "Processus administratifs et outils métier : réduire les manipulations et garder une trace exploitable des opérations." },
  { slug: "multilingue-accessibilite", name: "Multilingue, accessibilité et marchés émergents", sort: 100, intro: "Langues, formats, navigation, réseau et moyens de paiement : concevoir pour des contextes d'usage réellement différents." },
] as const;
export type DomainSlug = (typeof domains)[number]["slug"];
