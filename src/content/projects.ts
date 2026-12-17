// Add real, approved projects here. Never add concept work without labelling it, and never invent results.
//
// Images: ONE picture per project. Save it as  public/work/<slug>/main.png  (or .jpg / .webp). It shows on the project
//   page and as the card cover on the Our Work page. Nothing else needs to change.
export const projectCategories = ["Branding", "Websites", "Web Applications", "Mobile Applications", "Motion Design", "Video Production"] as const;
export type ProjectCategory = (typeof projectCategories)[number];

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  client?: string;
  role?: string;
  sector?: string;
  summary: string;
  objective?: string;
  servicesDelivered?: string[];
  challenge?: string;
  solution?: string;
  outcomes?: string[]; // verified outcomes only
  image?: string;
  url?: string;
  files?: string; // public Google Drive folder with the full project files
  concept?: boolean; // true = not a commissioned client project
};

// Covers stored in Google Drive (public files). Size via the w= suffix.
const drive = (id: string, w = 1600) => `https://lh3.googleusercontent.com/d/${id}=w${w}`;
const folder = (id: string) => `https://drive.google.com/drive/folders/${id}`;

export const projects: Project[] = [
  // Branding portfolio (personal concept projects, labelled as concepts). Images: public/work/<slug>/header.png, 1.png, 2.png ...
  {
    slug: "sunvia",
    title: "Sunvia",
    category: "Branding",
    sector: "Solar / Renewable energy",
    role: "Brand Identity Designer",
    summary: "A brand identity concept for a solar and renewable energy company, from logo research through to application mockups.",
    servicesDelivered: [
      "Logo research and conceptual exploration",
      "Logo sketching and ideation",
      "Logo formation and construction",
      "Logo grid system and geometry",
      "Logo variations (primary, secondary and symbol)",
      "Brand colour palette development",
      "Typography selection and hierarchy",
      "Brand graphic elements and patterns",
      "Logo clear space and minimum size",
      "Logo usage and placement",
      "Stationery design",
      "Brand application mockups",
      "Brand identity presentation",
    ],
    image: drive("1aoOexiS73idF6D_6B_k2vlrDkDBEQ9xy"),
    files: folder("1NziBZ6RogB5mei_Ft4Dvtq6l0BITCkpv"),
    concept: true,
  },
  {
    slug: "morova",
    title: "Morova",
    category: "Branding",
    sector: "Fintech",
    role: "Brand Identity Designer",
    summary: "A brand identity concept for a fintech brand, covering the logo system, colour, typography and usage rules.",
    servicesDelivered: [
      "Brand research and visual exploration",
      "Logo conceptualisation and sketching",
      "Logo formation and refinement",
      "Geometric logo construction",
      "Logo grid and proportion system",
      "Primary and secondary logo variations",
      "Brand colour system",
      "Typography system",
      "Brand visual elements",
      "Logo clear space and sizing",
      "Brand consistency and usage rules",
      "Brand identity presentation",
    ],
    concept: true,
  },
  {
    slug: "uru-collective",
    title: "URU Collective",
    category: "Branding",
    sector: "Creative production",
    summary: "A brand system for URU Collective, a creative production studio: logo and wordmarks, typography, social media kits and merchandise.",
    servicesDelivered: [
      "Logo and logo + wordmark lockups",
      "Wordmark family, including “an URU Collective Production”",
      "Colour variations (red, wine, green, lemon green, black)",
      "Typography system in Familjen Grotesk",
      "Visual identity presentation",
      "Social media banners (LinkedIn, X, Facebook)",
      "Instagram templates and profile layout",
      "Website and merchandise mockups",
    ],
    image: drive("17i_uKOVdBmwuwEbE-NgG8ojy-bLWZhLA"),
    files: folder("1Tza4DjN-ZZZK0b3ATMPeE6YxIvwP3r55"),
  },
  {
    slug: "lsg",
    title: "LSG",
    category: "Branding",
    sector: "Cleaning and maintenance",
    summary: "A brand identity for LSG, a premium cleaning and maintenance company: logo, colour palette, social media designs, a flyer and apparel.",
    servicesDelivered: [
      "Logo ideation and logo grid",
      "Full-colour and transparent logo versions",
      "Colour palette",
      "Social media designs and carousel",
      "Service flyer",
      "T-shirt and apparel mockups",
      "Brand mockups",
    ],
    image: drive("1NCzPZdMnKWvykjC32YCZj2FXNfuhVCmi"),
    files: folder("1-JThZcWn_O8LrWDJSYp9ciaHnBJX3v47"),
  },
  {
    slug: "well-of-wealth",
    title: "Well of Wealth",
    category: "Branding",
    sector: "Faith-based books and apparel",
    summary: "A brand identity for Well of Wealth, a faith-based brand creating books, apparel and practical resources, set in a luxury gold palette.",
    servicesDelivered: [
      "Mission and vision presentation",
      "Logo and visual identity",
      "Fonts and typeface selection",
      "Luxury gold colour palette",
      "Brand application mockups",
    ],
    image: drive("1jWffJTg9dSmhf6upzEmbR787C2FaQhus"),
    files: folder("1Ed_Z7YPbA2z5YnYGy_C2f0vYf5-ALZe4"),
  },
  {
    slug: "omco-hub",
    title: "OMCO Hub",
    category: "Branding",
    summary: "Visual identity and guidelines for OMCO Hub: logo, typeface, a dark violet colour system, stationery and social media templates.",
    servicesDelivered: [
      "Logo and visual identity",
      "Typeface selection (SFT Schrifted Sans)",
      "Dark violet and purple-blue colour system",
      "Business card and stationery",
      "Brand presentation",
      "Instagram profile and social media templates",
    ],
    image: drive("1H7VJ0o0FyV6BqQ1sn8BwN3ED3nPMNWDE"),
    files: folder("1v5TNp2tVs5PhvBmQFDNi3lkCJn1xL6OQ"),
  },
  {
    slug: "asaf-hub",
    title: "ASAF Hub",
    category: "Branding",
    sector: "Corporate / Multi-sector organisation",
    role: "Brand Identity Designer",
    summary: "A corporate brand identity concept for a multi-sector organisation, with a parent brand direction and sub-brand exploration.",
    servicesDelivered: [
      "Corporate brand research",
      "Parent brand visual direction",
      "Logo conceptualisation",
      "Logo construction and refinement",
      "Logo grid system",
      "Primary and secondary logo arrangements",
      "Corporate colour palette",
      "Typography system",
      "Sub-brand visual identity exploration",
    ],
    concept: true,
  },
  {
    slug: "asaf-international",
    title: "ASAF International",
    category: "Websites",
    client: "ASAF International Limited",
    summary: "A corporate website for a Nigerian multi-sector group spanning agriculture, technology, energy and real estate.",
    objective: "Present one group with several divisions as a single, credible company online.",
    servicesDelivered: ["Website design"],
    solution:
      "A divisions-led site: a clear homepage, a page for each division (Smart Agriculture, TechSolutions, EnergyWorks and Properties), About and Leadership pages, News & Insights, a filterable Gallery, downloadable registration certificates and easy contact through email and WhatsApp.",
    url: "https://asafhub.com/",
  },
  {
    slug: "emyjay-personal-care",
    title: "Emyjay Personal Care Products",
    category: "Websites",
    client: "Emyjay Personal Care Products Hub",
    summary: "An online shop for personal-care, oral-care and wellness products, with worldwide delivery.",
    objective: "Let customers browse the range and order without needing an account.",
    servicesDelivered: ["Website design"],
    solution:
      "A simple shop: a searchable product catalogue, featured collections, a cart, a plain four-step 'How it works' guide, and WhatsApp ordering and chat for customers who prefer to talk first.",
    url: "https://emyjaypersonalcareproducts.store",
  },
  {
    slug: "gramex-logistics",
    title: "Gramex Logistics",
    category: "Websites",
    client: "Gramex Logistics Ltd",
    summary: "A website for a Lagos logistics company covering interstate and local delivery, trucking and international express.",
    objective: "Make it quick for businesses and individuals to understand the services and ask for a price.",
    servicesDelivered: ["Website design"],
    solution:
      "A service-led site with a quote request form, a shipping calculator, shipment tracking for partner carriers, fleet and 'How it works' sections, shipping guides, customer reviews and a WhatsApp chat widget.",
    url: "https://gramexlogistics.com/",
  },
];
