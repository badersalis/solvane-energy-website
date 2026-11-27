import pagesFr from "./pages-fr";
import type { Dictionary } from "./en";

const fr: Dictionary = {
  meta: {
    title: "Solvane Energy | L’énergie propre, pensée pour le grand ciel",
    description:
      "Solaire, éolien et stockage pour les particuliers, les entreprises et les collectivités. Une marque concept conçue et développée par bader.salis.",
  },
  a11y: {
    skip: "Aller au contenu",
    menuOpen: "Ouvrir le menu",
    menuClose: "Fermer le menu",
    primaryNav: "Principale",
    language: "Langue",
    switchTo: "Switch to English",
  },
  nav: {
    solutions: "Solutions",
    projects: "Projets",
    estimator: "Simulateur",
    about: "À propos",
    contact: "Contact",
    quote: "Demander un devis",
    menu: "Menu",
  },
  hero: {
    eyebrow: "Solaire · Éolien · Stockage",
    titleLines: ["L’énergie propre,", "pensée pour", "le grand ciel."],
    lede: "Des systèmes solaires, éoliens et de stockage conçus, installés et entretenus pour les particuliers, les entreprises et les collectivités, d’Abidjan au reste du monde.",
    primary: "Demander un devis",
    secondary: "Estimer mes économies",
    impact: {
      label: "Impact",
      value: "48",
      unit: "MWc",
      text: "de capacité propre sur 120 sites en Afrique de l’Ouest et en Europe.",
      note: "Chiffre concept illustratif",
    },
    steps: {
      label: "Notre méthode",
      items: ["Étude", "Conception", "Installation", "Suivi"],
      text: "Une seule équipe, de la première visite à des décennies de performance.",
    },
    scroll: "Faites défiler",
  },
  teaser: {
    label: "Ce que nous construisons",
    title: "Des systèmes énergétiques adaptés à votre façon de vivre et de travailler.",
    items: [
      { title: "Solaire résidentiel", text: "Des installations en toiture dimensionnées selon votre facture, avec batterie en option." },
      { title: "Commercial & industriel", text: "Des coûts d’exploitation réduits et des progrès ESG visibles, quelle que soit la taille du site." },
      { title: "Centrales & hybrides", text: "Du solaire à grande échelle et des hybrides éolien-solaire pour les collectivités et partenaires." },
      { title: "Stockage & pilotage", text: "Batteries et contrôle intelligent pour garder le courant quand le réseau fait défaut." },
    ],
  },
  ...pagesFr,
  footer: {
    disclaimer:
      "Solvane Energy est une marque fictive : un concept de design et de développement par bader.salis. Les projets, témoignages et chiffres sont illustratifs.",
    credit: "Conçu & développé par bader.salis",
    portfolio: "Voir le portfolio",
    privacy: "Confidentialité",
  },
};

export default fr;
