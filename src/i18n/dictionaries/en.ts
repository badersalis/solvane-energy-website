import pagesEn from "./pages-en";
const en = {
  meta: {
    title: "Solvane Energy | Clean energy, engineered for open skies",
    description:
      "Solar, wind and storage systems for homes, businesses and communities. A concept brand designed and built by bader.salis.",
  },
  a11y: {
    skip: "Skip to content",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    primaryNav: "Primary",
    language: "Language",
    switchTo: "Passer en français",
  },
  nav: {
    solutions: "Solutions",
    projects: "Projects",
    estimator: "Estimator",
    about: "About",
    contact: "Contact",
    quote: "Get a quote",
    menu: "Menu",
  },
  hero: {
    eyebrow: "Solar · Wind · Storage",
    titleLines: ["Clean energy,", "engineered for", "open skies."],
    lede: "Solar, wind and storage systems designed, installed and cared for, for homes, businesses and communities from Abidjan to the world.",
    primary: "Get a quote",
    secondary: "Estimate your savings",
    impact: {
      label: "Impact",
      value: "48",
      unit: "MWp",
      text: "of clean capacity across 120 sites in West Africa and Europe.",
      note: "Illustrative concept figure",
    },
    steps: {
      label: "How it works",
      items: ["Assess", "Design", "Install", "Monitor"],
      text: "One team from the first site visit to decades of performance.",
    },
    scroll: "Scroll to explore",
  },
  teaser: {
    label: "What we build",
    title: "Energy systems that fit the way you live and work.",
    items: [
      { title: "Residential solar", text: "Rooftop systems sized to your bill, with optional battery backup." },
      { title: "Commercial & Industrial", text: "Lower operating costs and visible ESG progress for sites of any size." },
      { title: "Solar farms & hybrid", text: "Utility-scale solar and wind-solar hybrids for communities and partners." },
      { title: "Storage & management", text: "Batteries and smart controls that keep power on when the grid is not." },
    ],
  },
  ...pagesEn,
  footer: {
    disclaimer:
      "Solvane Energy is a fictional brand: a design & development concept by bader.salis. Projects, testimonials and figures are illustrative.",
    credit: "Designed & built by bader.salis",
    portfolio: "See the portfolio",
    privacy: "Privacy",
  },
};

export default en;
export type Dictionary = typeof en;
