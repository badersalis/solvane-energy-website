import type { SolutionSlug } from "@/lib/quote";
import type { L, LList } from "./types";

export type Solution = {
  slug: SolutionSlug;
  image: string;
  title: L;
  short: L;
  who: L;
  sizeRange: L;
  intro: L;
  includes: LList;
  steps: LList;
  faq: { q: L; a: L }[];
  related: string[]; // project slugs
};

export const solutions: Solution[] = [
  {
    slug: "residential",
    image: "res-house-1",
    title: { en: "Residential solar", fr: "Solaire résidentiel" },
    short: {
      en: "Rooftop systems sized to your bill, with optional battery backup.",
      fr: "Des installations en toiture dimensionnées selon votre facture, avec batterie en option.",
    },
    who: { en: "Homeowners and small residences", fr: "Propriétaires et petites résidences" },
    sizeRange: { en: "3 – 25 kWp", fr: "3 – 25 kWc" },
    intro: {
      en: "Cut your electricity bill and keep the lights on during outages. We design around how your household actually uses power, not around a catalogue.",
      fr: "Réduisez votre facture et gardez la lumière pendant les coupures. Nous concevons autour de votre consommation réelle, pas d’un catalogue.",
    },
    includes: {
      en: ["Site visit and roof assessment", "Tier-1 panels and hybrid inverter", "Optional lithium battery backup", "App-based monitoring", "10-year workmanship warranty"],
      fr: ["Visite et étude de toiture", "Panneaux Tier-1 et onduleur hybride", "Batterie lithium en option", "Suivi depuis une application", "Garantie main-d’œuvre de 10 ans"],
    },
    steps: {
      en: ["Free estimate online", "Site visit within a week", "Installation in one to two days", "Monitoring from day one"],
      fr: ["Estimation gratuite en ligne", "Visite sous une semaine", "Installation en un à deux jours", "Suivi dès le premier jour"],
    },
    faq: [
      {
        q: { en: "Will it work during a power cut?", fr: "Est-ce que ça fonctionne pendant une coupure ?" },
        a: {
          en: "With a battery, yes: essential circuits switch over automatically. Without one, grid-tied systems shut down for safety.",
          fr: "Avec une batterie, oui : les circuits essentiels basculent automatiquement. Sans batterie, un système raccordé s’arrête par sécurité.",
        },
      },
      {
        q: { en: "How long do panels last?", fr: "Quelle est la durée de vie des panneaux ?" },
        a: {
          en: "Quality panels typically carry 25-year performance warranties. Inverters usually need replacing once in that period.",
          fr: "Les panneaux de qualité ont en général une garantie de performance de 25 ans. L’onduleur est souvent remplacé une fois sur cette période.",
        },
      },
    ],
    related: ["cocody-residence"],
  },
  {
    slug: "commercial-industrial",
    image: "ci-roof-2",
    title: { en: "Commercial & Industrial", fr: "Commercial & industriel" },
    short: {
      en: "Lower operating costs and visible ESG progress for sites of any size.",
      fr: "Des coûts d’exploitation réduits et des progrès ESG visibles, quelle que soit la taille du site.",
    },
    who: { en: "Warehouses, factories, offices, retail", fr: "Entrepôts, usines, bureaux, commerces" },
    sizeRange: { en: "50 kWp – 5 MWp", fr: "50 kWc – 5 MWc" },
    intro: {
      en: "Turn idle roofs and car parks into a predictable energy asset. Purchase, lease or power purchase agreement, structured around your balance sheet.",
      fr: "Transformez toitures et parkings inutilisés en actif énergétique prévisible. Achat, location ou contrat d’achat d’électricité, selon votre bilan.",
    },
    includes: {
      en: ["Load-profile analysis", "Structural and grid studies", "Turnkey EPC delivery", "Performance guarantee", "ESG reporting dashboard"],
      fr: ["Analyse du profil de charge", "Études structure et réseau", "Livraison EPC clé en main", "Garantie de performance", "Tableau de bord ESG"],
    },
    steps: {
      en: ["Energy audit", "Feasibility and financing", "Build with zero downtime", "Operate and report"],
      fr: ["Audit énergétique", "Faisabilité et financement", "Chantier sans arrêt d’activité", "Exploitation et reporting"],
    },
    faq: [
      {
        q: { en: "Do we need to pay upfront?", fr: "Faut-il payer d’avance ?" },
        a: {
          en: "No. Under a power purchase agreement you pay only for the energy produced, at a rate below your grid tariff.",
          fr: "Non. Avec un contrat d’achat d’électricité, vous ne payez que l’énergie produite, à un tarif inférieur à celui du réseau.",
        },
      },
      {
        q: { en: "Will installation disrupt operations?", fr: "L’installation perturbe-t-elle l’activité ?" },
        a: {
          en: "Work is phased roof section by roof section; the final connection is scheduled during a planned shutdown or weekend.",
          fr: "Le chantier avance par section de toiture ; le raccordement final est planifié lors d’un arrêt prévu ou d’un week-end.",
        },
      },
    ],
    related: ["port-logistics-hub", "health-campus-microgrid"],
  },
  {
    slug: "solar-farms-hybrid",
    image: "wind-green",
    title: { en: "Solar farms & hybrid", fr: "Centrales & hybrides" },
    short: {
      en: "Utility-scale solar and wind-solar hybrids for communities and partners.",
      fr: "Du solaire à grande échelle et des hybrides éolien-solaire pour les collectivités et partenaires.",
    },
    who: { en: "Utilities, IPPs, municipalities, investors", fr: "Producteurs, IPP, collectivités, investisseurs" },
    sizeRange: { en: "5 – 100 MW", fr: "5 – 100 MW" },
    intro: {
      en: "Wind and sun peak at different hours. Pairing them on one grid connection delivers a steadier output profile and better use of every kilometre of line.",
      fr: "Le vent et le soleil culminent à des heures différentes. Les associer sur un même raccordement donne une production plus régulière et rentabilise chaque kilomètre de ligne.",
    },
    includes: {
      en: ["Resource assessment (solar + wind)", "Permitting and community engagement", "Grid studies and interconnection", "EPC and commissioning", "Long-term O&M"],
      fr: ["Évaluation des ressources (solaire + vent)", "Permis et concertation locale", "Études réseau et raccordement", "EPC et mise en service", "Exploitation et maintenance long terme"],
    },
    steps: {
      en: ["Site prospecting", "Development and permits", "Construction", "Decades of operation"],
      fr: ["Prospection de sites", "Développement et permis", "Construction", "Des décennies d’exploitation"],
    },
    faq: [
      {
        q: { en: "Why hybrid instead of solar only?", fr: "Pourquoi l’hybride plutôt que le solaire seul ?" },
        a: {
          en: "Wind often blows at night and in the rainy season, when solar output dips, so the shared grid connection is used for more hours of the year.",
          fr: "Le vent souffle souvent la nuit et en saison des pluies, quand le solaire baisse : le raccordement partagé est utilisé plus d’heures dans l’année.",
        },
      },
    ],
    related: ["korhogo-solar-park", "thies-hybrid", "alentejo-agrivoltaics"],
  },
  {
    slug: "storage",
    image: "solar-farm-wide",
    title: { en: "Storage & management", fr: "Stockage & pilotage" },
    short: {
      en: "Batteries and smart controls that keep power on when the grid is not.",
      fr: "Batteries et contrôle intelligent pour garder le courant quand le réseau fait défaut.",
    },
    who: { en: "Hospitals, telecoms, industry, off-grid sites", fr: "Hôpitaux, télécoms, industrie, sites isolés" },
    sizeRange: { en: "100 kWh – 50 MWh", fr: "100 kWh – 50 MWh" },
    intro: {
      en: "Storage turns solar into power you can count on at 2 a.m. Our energy management system decides, every second, when to store, use or sell.",
      fr: "Le stockage transforme le solaire en énergie fiable à 2 h du matin. Notre système de pilotage décide, chaque seconde, quand stocker, consommer ou revendre.",
    },
    includes: {
      en: ["Backup and peak-shaving design", "LFP battery systems", "Microgrid controller", "Remote monitoring 24/7", "Performance reporting"],
      fr: ["Conception secours et écrêtage", "Batteries LFP", "Contrôleur de micro-réseau", "Supervision 24 h/24", "Rapports de performance"],
    },
    steps: {
      en: ["Outage and load analysis", "System design", "Install and commission", "Optimise continuously"],
      fr: ["Analyse des coupures et charges", "Conception du système", "Installation et mise en service", "Optimisation continue"],
    },
    faq: [
      {
        q: { en: "Can storage replace our diesel generator?", fr: "Le stockage peut-il remplacer notre groupe électrogène ?" },
        a: {
          en: "Often it can cut generator runtime sharply; for long outages we size a hybrid where the generator becomes the rare backup.",
          fr: "Il réduit souvent fortement le temps de marche du groupe ; pour les longues coupures, nous dimensionnons un hybride où le groupe devient un secours rare.",
        },
      },
    ],
    related: ["health-campus-microgrid", "cocody-residence"],
  },
];

export const getSolution = (slug: string) => solutions.find((s) => s.slug === slug);
