import ttImage from "@/assets/portfolio-tt-new-energy.webp";
import ssImage from "@/assets/portfolio-satellite-solar.webp";

// Single source for client work, used by the Homepage (Selected Work) and the
// Portfolio page. Named clients have given permission. Keep every line factual.
export type CaseStudy = {
  client: string;
  meta: string;
  platform: string;
  url?: string;
  image?: string;
  imageAlt?: string;
  summary: string;
  /** Short list shown on the homepage. */
  highlights: string[];
  /** Extra detail shown only on the Portfolio page. */
  more?: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    client: "TT New Energy",
    meta: "Solar & Battery Distributor · Website Updates, Foundational SEO & AI Search Setup",
    platform: "Squarespace",
    url: "https://www.ttnewenergy.com.au/",
    image: ttImage,
    imageAlt: "TT New Energy website homepage showing WHES battery storage systems",
    summary:
      "Website improvements and a month of foundational SEO for the Australian distributor of WHES battery storage systems, putting the WHES brand first and showing the company's local support across Australia.",
    highlights: [
      "Website improvements, including a WHES battery landing page with brand-accurate styling",
      "Refined buttons and enquiry paths, so visitors know exactly where to go next",
      "An animated map showing the company's presence across Australian cities",
      "One month of foundational on-page SEO: WHES-first page titles, descriptions and page structure",
      "AI search setup: an llms.txt summary so tools like ChatGPT and Gemini describe WHES and TT's local Australian support accurately",
    ],
    more: ["WeChat integration guidance for the client's audience"],
  },
  {
    client: "Satellite Solar",
    meta: "Solar Installer · Website Creation & Management",
    platform: "Wix",
    url: "https://www.satellitesolar.com.au/",
    image: ssImage,
    imageAlt: "Satellite Solar website homepage with solar dashboard hero",
    summary:
      "A website for an Australian solar installer, built on Wix with a clear structure and the interactive tools customers use when comparing solar and battery options.",
    highlights: [
      "A clean, logical site structure built on Wix",
      "Responsive layouts that work smoothly on mobile and desktop",
      "Clear enquiry paths from every key page",
      "Product filtering and a solar savings calculator to help customers compare options",
    ],
    more: ["Animated sections and a video approach that keeps pages fast"],
  },
  {
    client: "Australian Hospitality & Club Venues",
    meta: "Confidential Agency Work · Website Management & Local SEO",
    platform: "WordPress · Wix · Squarespace · NDA",
    summary:
      "Behind-the-scenes website management for Australian clubs and hospitality venues through an Australian digital marketing agency.",
    highlights: [
      "Managing live websites for Australian clubs and hospitality venues since 2021",
      "Event, dining and promotion pages kept accurate and up to date",
      "Local SEO and page updates delivered to agency standards and deadlines",
      "Agency and venue names stay confidential",
    ],
  },
];
