import type { Testimonial, PricingPlan, FAQItem, Feature, HowItWorksStep } from "@/types/dashboard";

export const heroContent = {
  headline: "De zero a dashboard en",
  headlineAccent: "5 minutes",
  subheadline:
    "PulseBoard transforme vos donnees SaaS en tableaux de bord interactifs. Suivez votre MRR, churn, cohortes et plus encore — sans configuration complexe.",
  cta: "Commencer gratuitement",
  ctaSecondary: "Voir la demo",
  socialProof: "1 200+ startups nous font confiance",
};

export const howItWorksSteps: HowItWorksStep[] = [
  {
    step: 1,
    title: "Connectez",
    description: "Importez vos donnees depuis Stripe, ChartMogul ou un simple CSV. Configuration en 2 clics.",
    icon: "Plug",
  },
  {
    step: 2,
    title: "Suivez",
    description: "Vos metriques cles apparaissent instantanement : MRR, ARR, churn, LTV, cohortes.",
    icon: "BarChart3",
  },
  {
    step: 3,
    title: "Partagez",
    description: "Generez des rapports investisseurs en un clic. Partagez avec votre equipe en temps reel.",
    icon: "Share2",
  },
];

export const features: Feature[] = [
  {
    icon: "Activity",
    title: "Live Metrics",
    description: "Suivez votre MRR, ARR, ARPU et plus de 20 metriques SaaS en temps reel avec des mises a jour automatiques.",
  },
  {
    icon: "Users",
    title: "Analyse Cohortes",
    description: "Visualisez la retention de vos clients par cohorte. Identifiez les tendances et optimisez votre onboarding.",
  },
  {
    icon: "FileText",
    title: "Rapports Investisseurs",
    description: "Generez des rapports professionnels en un clic. Format PDF ou lien partageable pour vos board meetings.",
  },
  {
    icon: "UserPlus",
    title: "Partage Equipe",
    description: "Invitez votre equipe avec des roles granulaires. Chaque membre voit les donnees qui le concernent.",
  },
  {
    icon: "Bell",
    title: "Detection Anomalies",
    description: "Recevez des alertes intelligentes quand une metrique devie de sa tendance. Ne ratez plus aucun signal.",
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Marie Dupont",
    role: "Fondatrice & CEO",
    company: "DataFlow",
    content:
      "PulseBoard nous a fait gagner 10h par semaine sur le reporting. Nos investisseurs adorent les rapports automatiques.",
    rating: 5,
    initials: "MD",
  },
  {
    name: "Thomas Leroy",
    role: "Head of Growth",
    company: "ScaleUp",
    content:
      "L'analyse de cohortes est incroyable. On a identifie un probleme de retention au mois 3 qu'on n'aurait jamais vu autrement.",
    rating: 5,
    initials: "TL",
  },
  {
    name: "Sophie Martin",
    role: "CFO",
    company: "CloudSync",
    content:
      "Enfin un outil qui comprend les metriques SaaS. Le dashboard est clair, precis et nos board meetings sont transformes.",
    rating: 5,
    initials: "SM",
  },
];

export const pricingPlans: PricingPlan[] = [
  {
    name: "Gratuit",
    price: 0,
    priceAnnual: 0,
    description: "Pour decouvrir PulseBoard",
    features: [
      "1 source de donnees",
      "5 metriques de base",
      "Dashboard partage (lecture)",
      "Export CSV",
    ],
    cta: "Commencer gratuitement",
  },
  {
    name: "Pro",
    price: 49,
    priceAnnual: 39,
    description: "Pour les startups en croissance",
    features: [
      "Sources illimitees",
      "Toutes les metriques",
      "Analyse de cohortes",
      "Rapports investisseurs",
      "Alertes intelligentes",
      "Support prioritaire",
    ],
    cta: "Essai gratuit 14 jours",
    popular: true,
  },
  {
    name: "Equipe",
    price: 149,
    priceAnnual: 119,
    description: "Pour les equipes ambitieuses",
    features: [
      "Tout dans Pro",
      "Membres illimites",
      "Roles & permissions",
      "API access",
      "SSO / SAML",
      "Account manager dedie",
      "SLA 99.9%",
    ],
    cta: "Contacter les ventes",
  },
];

export const faqItems: FAQItem[] = [
  {
    question: "Combien de temps faut-il pour configurer PulseBoard ?",
    answer:
      "Moins de 5 minutes. Connectez votre source de donnees (Stripe, ChartMogul, CSV) et votre dashboard est pret instantanement.",
  },
  {
    question: "Quelles sources de donnees supportez-vous ?",
    answer:
      "Nous supportons Stripe, ChartMogul, Baremetrics, ProfitWell, et l'import CSV/Excel. D'autres integrations arrivent chaque mois.",
  },
  {
    question: "Mes donnees sont-elles en securite ?",
    answer:
      "Absolument. Vos donnees sont chiffrees en transit (TLS 1.3) et au repos (AES-256). Nous sommes conformes RGPD et SOC 2 Type II.",
  },
  {
    question: "Puis-je annuler a tout moment ?",
    answer:
      "Oui, sans engagement. Vous pouvez annuler votre abonnement a tout moment depuis les parametres de votre compte.",
  },
  {
    question: "Proposez-vous une reduction pour les startups early-stage ?",
    answer:
      "Oui ! Notre programme Startup offre 50% de reduction la premiere annee pour les entreprises de moins de 2 ans et levant moins de 2M EUR.",
  },
  {
    question: "Comment fonctionne le partage d'equipe ?",
    answer:
      "Invitez vos collaborateurs par email. Attribuez des roles (admin, editeur, lecteur) pour controler qui voit et modifie quoi.",
  },
];

export const footerLinks = {
  produit: [
    { label: "Fonctionnalites", href: "#features" },
    { label: "Tarifs", href: "#pricing" },
    { label: "Changelog", href: "#" },
    { label: "Documentation", href: "#" },
  ],
  entreprise: [
    { label: "A propos", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Carrieres", href: "#" },
    { label: "Contact", href: "#" },
  ],
  legal: [
    { label: "Confidentialite", href: "#" },
    { label: "CGU", href: "#" },
    { label: "Mentions legales", href: "#" },
  ],
};
