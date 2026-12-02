/** Contenu éditorial commun. Ton professionnel, descriptif et vérifiable. */
export const offers = [
  { domain: "sites-performance-referencement", title: "Performance, architecture et visibilité", text: "Analyser le rendu, le chargement, l'indexation et la structure du site avant de prioriser les corrections.", points: ["Mesures avant intervention", "Plan de correction par impact", "Tests après modification"] },
  { domain: "e-commerce-paiements", title: "Parcours d'achat et intégrations", text: "Sécuriser le panier, le paiement, les commandes et les échanges avec les services externes.", points: ["États de paiement cohérents", "Webhooks et idempotence", "Tests du parcours complet"] },
  { domain: "securite-conformite-fiabilite", title: "Sécurité et fiabilité", text: "Réduire l'exposition, durcir les accès et vérifier les protections du code et de l'infrastructure.", points: ["Revue technique", "Contrôles de sécurité", "Surveillance et reprise documentées"] },
  { domain: "automatisation-ia", title: "Automatisation et IA contrôlée", text: "Automatiser les tâches répétitives avec des limites, une traçabilité et une validation humaine lorsque les actions sont sensibles.", points: ["Flux définis avant implémentation", "Journalisation des étapes", "Modes simulation et reprise"] },
] as const;

export const steps = [
  { title: "Diagnostic", text: "Nous partons du comportement observé : code, configuration, base de données, logs, intégrations et parcours utilisateur concernés." },
  { title: "Périmètre", text: "La proposition précise les objectifs, les livrables, les dépendances, le délai et le prix avant toute modification." },
  { title: "Réalisation", text: "Les changements sont regroupés, testés et documentés. Les dépendances et régressions potentielles sont traitées dans le même lot." },
  { title: "Validation", text: "Le scénario concerné est retesté après correction, puis les limites restantes et les recommandations de suivi sont documentées." },
] as const;

export const faq = [
  { q: "Quels problèmes pouvez-vous prendre en charge ?", a: "Sites vitrines, applications web, boutiques, paiements, bases de données, intégrations API, automatisation, sécurité, performance, accessibilité et outils métier. La première étape est de vérifier le périmètre technique réel." },
  { q: "Comment se passe un diagnostic ?", a: "Nous commençons par le symptôme et le contexte. Selon le cas, nous examinons le code, les logs, la configuration, la base, les appels réseau et le parcours utilisateur avant de proposer une correction." },
  { q: "De quels accès avez-vous besoin ?", a: "Uniquement des accès nécessaires au diagnostic ou à la correction : dépôt, hébergement, domaine, base ou service concerné. Les accès dédiés sont préférés afin de pouvoir les retirer après la mission." },
  { q: "Combien coûte une intervention ?", a: "Le prix dépend du périmètre et des risques techniques. Vous recevez une proposition écrite avec les livrables, les dépendances, le délai et le prix avant engagement." },
  { q: "Que se passe-t-il après la correction ?", a: "Le scénario concerné est retesté. Les changements effectués, les vérifications réalisées et les points restant à surveiller sont remis dans une documentation courte et exploitable." },
  { q: "Utilisez-vous de l'IA ?", a: "Uniquement lorsque l'usage apporte un gain réel et que le flux peut être contrôlé. Une décision technique, une correction de sécurité ou une modification de production ne doit pas dépendre d'une réponse non vérifiée." },
] as const;
