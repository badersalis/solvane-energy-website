import type { SolutionSlug } from "@/lib/quote";
import type { L, LList } from "./types";

export type ProjectCategory = "residential" | "ci" | "utility" | "storage";
export type Region = "ci" | "west-africa" | "europe";

export type Project = {
  slug: string;
  category: ProjectCategory;
  region: Region;
  solution: SolutionSlug;
  year: number;
  capacity: L; // illustrative
  location: L;
  images: string[]; // first is the cover
  title: L;
  summary: L;
  challenge: L;
  solutionText: L;
  outcomes: LList; // illustrative
};

/** All projects are fictional and their figures illustrative (see footer disclaimer, AC-02). */
export const projects: Project[] = [
  {
    slug: "cocody-residence",
    category: "residential",
    region: "ci",
    solution: "residential",
    year: 2025,
    capacity: { en: "12 kWp + 15 kWh", fr: "12 kWc + 15 kWh" },
    location: { en: "Abidjan, Côte d'Ivoire", fr: "Abidjan, Côte d’Ivoire" },
    images: ["res-house-1", "res-house-2", "install-2"],
    title: { en: "A family home that rides through outages", fr: "Une maison familiale à l’abri des coupures" },
    summary: {
      en: "Rooftop solar with battery backup for a four-bedroom home with frequent evening outages.",
      fr: "Solaire en toiture avec batterie pour une maison de quatre chambres soumise à des coupures en soirée.",
    },
    challenge: {
      en: "Evening outages interrupted work-from-home and spoiled food; the diesel generator was noisy and costly.",
      fr: "Les coupures du soir interrompaient le télétravail et gâchaient les denrées ; le groupe électrogène était bruyant et coûteux.",
    },
    solutionText: {
      en: "A 12 kWp array across two roof faces, a hybrid inverter and a 15 kWh battery covering fridge, lights, Wi-Fi and fans automatically.",
      fr: "Un champ de 12 kWc sur deux pans, un onduleur hybride et une batterie de 15 kWh qui alimente automatiquement réfrigérateur, éclairage, Wi-Fi et ventilateurs.",
    },
    outcomes: {
      en: ["~70 % lower grid bill", "Generator retired", "Backup for essential circuits"],
      fr: ["Facture réseau réduite d’environ 70 %", "Groupe électrogène retiré", "Secours des circuits essentiels"],
    },
  },
  {
    slug: "port-logistics-hub",
    category: "ci",
    region: "ci",
    solution: "commercial-industrial",
    year: 2024,
    capacity: { en: "1.2 MWp rooftop", fr: "1,2 MWc en toiture" },
    location: { en: "Abidjan port area", fr: "Zone portuaire d’Abidjan" },
    images: ["ci-roof-2", "ci-roof-1", "install-2"],
    title: { en: "Cold-chain warehouse running on its own roof", fr: "Un entrepôt frigorifique alimenté par son toit" },
    summary: {
      en: "A 1.2 MWp rooftop plant under a power purchase agreement for a cold-chain logistics operator.",
      fr: "Une centrale de 1,2 MWc en toiture sous contrat d’achat d’électricité pour un logisticien du froid.",
    },
    challenge: {
      en: "Refrigeration runs 24/7 and energy was the second-largest operating cost, with no capital budget for a plant.",
      fr: "La réfrigération tourne 24 h/24 et l’énergie était le deuxième poste de coûts, sans budget d’investissement.",
    },
    solutionText: {
      en: "A zero-capex PPA: Solvane finances, builds and operates; the client buys the energy below grid tariff. Installed in phases without stopping operations.",
      fr: "Un PPA sans investissement : Solvane finance, construit et exploite ; le client achète l’énergie sous le tarif réseau. Installation par phases sans arrêt.",
    },
    outcomes: {
      en: ["~35 % of site demand from solar", "No upfront cost", "Monthly ESG report"],
      fr: ["~35 % de la demande couverte par le solaire", "Aucun coût initial", "Rapport ESG mensuel"],
    },
  },
  {
    slug: "korhogo-solar-park",
    category: "utility",
    region: "ci",
    solution: "solar-farms-hybrid",
    year: 2025,
    capacity: { en: "18 MWp", fr: "18 MWc" },
    location: { en: "Northern Côte d'Ivoire", fr: "Nord de la Côte d’Ivoire" },
    images: ["solar-farm-wide", "solar-aerial-rows", "solar-plant-desert"],
    title: { en: "A solar park for the northern grid", fr: "Une centrale solaire pour le réseau du Nord" },
    summary: {
      en: "Ground-mounted single-axis trackers feeding a regional substation.",
      fr: "Des trackers mono-axe au sol raccordés à un poste régional.",
    },
    challenge: {
      en: "Strong sunshine but long transmission lines from southern plants meant losses and weak voltage at the end of the line.",
      fr: "Un fort ensoleillement, mais de longues lignes depuis les centrales du Sud entraînaient pertes et tension faible en bout de réseau.",
    },
    solutionText: {
      en: "Generation placed close to demand, with trackers to stretch the production curve into late afternoon.",
      fr: "Une production placée près de la demande, avec des trackers pour étirer la courbe jusqu’en fin d’après-midi.",
    },
    outcomes: {
      en: ["Local generation for the region", "Trackers: longer production day", "Community employment during build"],
      fr: ["Production locale pour la région", "Trackers : journée de production plus longue", "Emplois locaux pendant le chantier"],
    },
  },
  {
    slug: "thies-hybrid",
    category: "utility",
    region: "west-africa",
    solution: "solar-farms-hybrid",
    year: 2026,
    capacity: { en: "24 MW wind + 10 MWp solar", fr: "24 MW éolien + 10 MWc solaire" },
    location: { en: "Thiès region, Senegal", fr: "Région de Thiès, Sénégal" },
    images: ["wind-green", "wind-aerial", "solar-aerial-blue"],
    title: { en: "Wind by night, sun by day", fr: "Le vent la nuit, le soleil le jour" },
    summary: {
      en: "A hybrid plant sharing one grid connection between turbines and a solar field.",
      fr: "Une centrale hybride qui partage un raccordement entre éoliennes et champ solaire.",
    },
    challenge: {
      en: "A single grid connection with limited capacity, and evening demand peaks after the sun sets.",
      fr: "Un raccordement unique à capacité limitée, et une pointe de demande le soir après le coucher du soleil.",
    },
    solutionText: {
      en: "Turbines sized for coastal evening winds, solar for midday, and a plant controller that keeps the shared export within limits.",
      fr: "Des éoliennes dimensionnées pour les vents côtiers du soir, du solaire pour la mi-journée, et un contrôleur qui respecte la limite d’injection partagée.",
    },
    outcomes: {
      en: ["Higher use of the grid connection", "Steadier output profile", "Shared roads and substation"],
      fr: ["Meilleure utilisation du raccordement", "Production plus régulière", "Pistes et poste mutualisés"],
    },
  },
  {
    slug: "alentejo-agrivoltaics",
    category: "utility",
    region: "europe",
    solution: "solar-farms-hybrid",
    year: 2024,
    capacity: { en: "6 MWp agrivoltaic", fr: "6 MWc agrivoltaïque" },
    location: { en: "Alentejo, Portugal", fr: "Alentejo, Portugal" },
    images: ["solar-plant-green", "solar-aerial-blue", "wind-field"],
    title: { en: "Panels and pasture on the same land", fr: "Panneaux et pâturage sur la même terre" },
    summary: {
      en: "Raised solar rows that leave room for sheep grazing beneath.",
      fr: "Des rangées surélevées qui laissent paître les moutons dessous.",
    },
    challenge: {
      en: "Farmland could not be taken out of production, and the local community wanted a visible benefit.",
      fr: "Les terres ne pouvaient pas sortir de la production agricole et la commune voulait un bénéfice visible.",
    },
    solutionText: {
      en: "Elevated structures with wider row spacing, grazing agreements with local farmers and a community benefit fund.",
      fr: "Des structures surélevées et espacées, des accords de pâturage avec les éleveurs et un fonds de bénéfice local.",
    },
    outcomes: {
      en: ["Land stays agricultural", "Shade for livestock in summer", "Community fund"],
      fr: ["La terre reste agricole", "De l’ombre pour le bétail l’été", "Fonds communautaire"],
    },
  },
  {
    slug: "health-campus-microgrid",
    category: "storage",
    region: "ci",
    solution: "storage",
    year: 2026,
    capacity: { en: "800 kWp + 2 MWh", fr: "800 kWc + 2 MWh" },
    location: { en: "Central Côte d'Ivoire", fr: "Centre de la Côte d’Ivoire" },
    images: ["solar-aerial-rows", "ci-roof-1", "solar-farm-wide"],
    title: { en: "A health campus that never goes dark", fr: "Un campus de santé qui ne s’éteint jamais" },
    summary: {
      en: "Solar, batteries and a microgrid controller protecting critical care loads.",
      fr: "Solaire, batteries et contrôleur de micro-réseau pour protéger les charges critiques.",
    },
    challenge: {
      en: "Outages put critical equipment at risk and diesel generators consumed a growing share of the budget.",
      fr: "Les coupures menaçaient les équipements critiques et le gazole absorbait une part croissante du budget.",
    },
    solutionText: {
      en: "Carport and rooftop solar, a 2 MWh LFP battery and a controller that islands the campus within milliseconds of a grid fault.",
      fr: "Ombrières et toitures solaires, une batterie LFP de 2 MWh et un contrôleur qui îlote le campus en quelques millisecondes.",
    },
    outcomes: {
      en: ["Seamless backup for critical loads", "Generator runtime cut sharply", "24/7 remote supervision"],
      fr: ["Secours sans coupure des charges critiques", "Temps de marche du groupe fortement réduit", "Supervision à distance 24 h/24"],
    },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
