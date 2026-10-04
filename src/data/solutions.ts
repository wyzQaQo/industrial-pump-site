// ════════════════════════════════════════
// SILO A: Application Solutions
// ════════════════════════════════════════

export interface Solution {
  id: string;
  title: string;
  slug: string;
  description: string;
  longDescription: string;
  icon: string; // emoji for now
  industries: string[];
  keywords: string[]; // SEO keywords for this page
  recommendedModels: string[];
  challenges: string[];
  benefits: string[];
  imageAlt: string;
}

export const solutionsData: Solution[] = [
  {
    id: "s1",
    title: "Gold & Mineral Mining Slurry Solution",
    slug: "gold-mining-slurry-pump-solution",
    description:
      "Complete slurry handling system for gold extraction, mineral processing, and tailings transport. From grinding circuit discharge to CIP/CIL plant feed.",
    longDescription:
      "Our mining slurry solutions handle every stage of your operation — from primary grinding discharge through flotation feed, concentrate transfer, and final tailings disposal. Each system is engineered for maximum wear life in high-density, highly abrasive ore slurries with specific gravity up to 2.4.",
    icon: "⛏️",
    industries: ["Gold Mining", "Copper Mining", "Iron Ore", "Zinc-Lead"],
    keywords: [
      "gold mining slurry pump",
      "mineral processing pump",
      "tailings pump",
      "grinding circuit pump",
      "flotation feed pump",
      "CIP slurry pump",
      "mining tailings disposal pump",
    ],
    recommendedModels: ["6/4E-AH", "8/6E-AH", "10/8ST-AH", "6/4-HH"],
    challenges: [
      "High abrasive content (quartz, pyrite)",
      "Variable slurry density (SG 1.2–2.4)",
      "Corrosive process water (cyanide leach)",
      "Continuous 24/7 operation requirement",
    ],
    benefits: [
      "30-50% lower cost vs OEM replacement",
      "A05 chrome iron lasts 40% longer in quartz-rich ore",
      "48-hour emergency spare dispatch",
      "Pre-configured complete wet-end kits available",
    ],
    imageAlt:
      "Heavy-duty 8/6E-AH slurry pump operating at gold mine processing plant with high density ore slurry",
  },
  {
    id: "s2",
    title: "Coal Washing / Coal Preparation Plant Pump",
    slug: "coal-washing-plant-slurry-pump",
    description:
      "Specialized pumps for coal preparation plants handling raw coal slurry, clean coal product, refuse, and magnetite medium separation circuits.",
    longDescription:
      "Coal prep plants demand pumps that can handle abrasive coal fines, corrosive process water, and heavy magnetite media. Our A05 and rubber-lined options are field-proven in major Chinese and international coal washing facilities.",
    icon: "🪨",
    industries: ["Coal Preparation", "Thermal Coal", "Metallurgical Coal"],
    keywords: [
      "coal washing plant pump",
      "coal preparation slurry pump",
      "Dense Medium Separation pump",
      "magnetite media pump",
      "clean coal pump",
      "coal refuse pump",
      "cyclone feed pump coal",
    ],
    recommendedModels: ["4/3C-AH", "6/4E-AH", "8/6E-AH"],
    challenges: [
      "Abrasive coal particles + magnetite media",
      "High solids concentration (up to 65% by weight)",
      "Corrosive from sulfuric acid formation",
      "Tight space constraints in existing plants",
    ],
    benefits: [
      "Rubber R55 liners for fine coal (superior impact resistance)",
      "A05 chrome for magnetite circuits",
      "Compact footprint for retrofits",
      "Quick-change liner design minimizes downtime",
    ],
    imageAlt:
      "Centrifugal slurry pump for dense medium separation in coal preparation plant - magnetite media handling",
  },
  {
    id: "s3",
    title: "River Dredging & Sand Gravel Extraction",
    slug: "river-dredging-sand-gravel-pump",
    description:
      "Heavy-duty dredge pumps for river sand extraction, land reclamation, channel maintenance, and marine aggregate production.",
    longDescription:
      "Our G/GH series gravel pumps are purpose-built for the toughest dredging conditions — from shallow river sand extraction to deep-sea aggregate mining. Large particle passage, robust construction, and field-replaceable wear parts keep your dredger running season after season.",
    icon: "🌊",
    industries: [
      "River Dredging",
      "Marine Aggregate",
      "Land Reclamation",
      "Channel Maintenance",
    ],
    keywords: [
      "river dredging sand pump",
      "sand gravel pump dredging",
      "dredge pump for sale",
      "marine aggregate pump",
      "sand extraction pump",
      "river sand suction pump",
      "large particle dredge pump",
    ],
    recommendedModels: ["8/6-GH", "10/8-GH", "12/10-GH", "14/12-GH"],
    challenges: [
      "Large rocks and debris in suction",
      "Long suction lines with head loss",
      "Continuous operation during tidal windows",
      "Saltwater corrosion in marine environments",
    ],
    benefits: [
      "Up to 200mm solid passage capability",
      "Hard iron alloy for rock impact resistance",
      "Marine-grade shaft sealing options",
      "On-site service teams in SE Asia ports",
    ],
    imageAlt:
      "Large capacity GH series gravel pump on dredging barge extracting sand from river bed - industrial dredging equipment",
  },
  {
    id: "s4",
    title: "Power Plant Fly Ash & Bottom Ash Handling",
    slug: "power-plant-fly-ash-slurry-pump",
    description:
      "Reliable ash handling pumps for power station fly ash, bottom ash, gypsum slurry, and FGD wastewater systems.",
    longDescription:
      "Power generation facilities require absolutely reliable ash handling — unplanned shutdowns cost millions per day. Our pumps are engineered for continuous-duty fly ash sluicing, bottom ash crusher-discharge, and FGD limestone/gypsum slurry transport.",
    icon: "💡",
    industries: [
      "Coal-Fired Power",
      "Waste-to-Energy",
      "Biomass Power",
      "FGD Systems",
    ],
    keywords: [
      "fly ash slurry pump",
      "power plant ash handling pump",
      "bottom ash pump",
      "FGD gypsum pump",
      "ash sluice pump",
      "power station slurry handling",
      "fly ash disposal pump",
    ],
    recommendedModels: ["6/4E-AH", "8/6E-AH", "SP Vertical Sump Pump"],
    challenges: [
      "Fine abrasive fly ash particles (microscopic wear)",
      "Highly corrosive FGD environment (pH 1-4)",
      "Intermittent vs continuous duty cycling",
      "Stringent emissions compliance requirements",
    ],
    benefits: [
      "Ceramic composite option for extreme wear zones",
      "Duplex stainless steel for FGD corrosion",
      "Seal-less magnetic drive option available",
      "24-month warranty on standard applications",
    ],
    imageAlt:
      "Centrifugal slurry pump for power plant fly ash handling system - industrial ash disposal equipment",
  },
  {
    id: "s5",
    title: "Quarry & Aggregate Processing",
    slug: "quarry-aggregate-processing-pump",
    description:
      "Rugged pumps for quarry crushing circuits, aggregate washing, and concrete recycling operations handling coarse stone and sand slurries.",
    longDescription:
      "From crusher discharge to sand classification, our pumps deliver the durability needed in harsh quarry environments. High-chrome iron construction handles crushed granite, basalt, and limestone slurries with minimal downtime.",
    icon: "🔧",
    industries: ["Quarry", "Aggregate Production", "Concrete Recycling", "Construction Materials"],
    keywords: [
      "quarry slurry pump",
      "aggregate processing pump",
      "crusher discharge pump",
      "sand classifier pump",
      "concrete recycling pump",
      "stone slurry pump",
      "aggregate wash pump",
    ],
    recommendedModels: ["6/4E-AH", "8/6E-AH", "GH Series"],
    challenges: [
      "Very coarse and sharp-edged particles",
      "Impact damage from large stones",
      "Dusty/dry operating conditions affecting seals",
      "Seasonal peak demand requiring rapid scaling",
    ],
    benefits: [
      "Extra-thick impeller vanes for impact resistance",
      "Expeller seal option eliminates water flush",
      "Modular design allows field upgrades",
      "Stock program covers top 50 models",
    ],
    imageAlt:
      "Heavy duty centrifugal slurry pump in quarry aggregate washing plant - crushed stone slurry handling",
  },
  {
    id: "s6",
    title: "Industrial Process & Chemical Slurry",
    slug: "industrial-process-chemical-slurry-pump",
    description:
      "Chemical-resistant slurry pumps for phosphoric acid, alumina refining, paper pulp, and other corrosive/abrasive hybrid processes.",
    longDescription:
      "When your process combines abrasion AND corrosion, standard pumps fail fast. We offer specialized metallurgies including duplex stainless steel, CD4MCu, ceramic composites, and custom alloys for the most demanding chemical slurry environments.",
    icon: "⚙️",
    industries: [
      "Phosphoric Acid Production",
      "Alumina Refining (Bayer Process)",
      "Pulp & Paper",
      "Fertilizer Manufacturing",
    ],
    keywords: [
      "chemical slurry pump",
      "corrosive abrasive pump",
      "phosphoric acid pump",
      "alumina refinery pump",
      "pulp slurry pump",
      "acid resistant slurry pump",
      "duplex stainless steel slurry pump",
    ],
    recommendedModels: ["3/2C-AH", "4/3C-AH", "6/4E-AH (SS variant)"],
    challenges: [
      "Combined corrosion + abrasion (worst-case wear)",
      "Extreme temperature variations (-20°C to +180°C)",
      "Toxic/hazardous material containment",
      "Strict environmental leak prevention",
    ],
    benefits: [
      "CD4MCu / 2507 duplex stainless options",
      "Zero-leakage magnetic drive configuration",
      "ATEX certified versions for hazardous areas",
      "Material compatibility testing included",
    ],
    imageAlt:
      "Chemical-resistant centrifugal slurry pump for phosphoric acid production - duplex stainless steel construction",
  },
];

// ── Industries served ──
export const industries = [
  { name: "Mining & Metals", count: 280, icon: "⛏️" },
  { name: "Dredging & Marine", count: 95, icon: "🚢" },
  { name: "Power Generation", count: 62, icon: "⚡" },
  { name: "Quarry & Aggregates", count: 78, icon: "🪨" },
  { name: "Coal Preparation", count: 54, icon: "🏭" },
  { name: "Chemical Processing", count: 41, icon: "🧪" },
];
