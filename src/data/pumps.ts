// ════════════════════════════════════════
// SILO B: Product Models — Warman Equivalents
// ════════════════════════════════════════

export interface PumpModel {
  id: string;
  series: "AH" | "HH" | "L" | "M" | "G" | "GH" | "SP" | "SPR";
  modelCode: string; // e.g. "8/6E-AH"
  displayName: string;
  warmanEquivalent: string;
  description: string;
  inletMM: number;
  outletMM: number;
  maxFlowM3H: number;
  maxHeadM: number;
  maxSpeedRPM: number;
  materials: string[];
  applications: string[];
  slug: string;
}

export const pumpModels: PumpModel[] = [
  {
    id: "ah-1-5-1b",
    series: "AH",
    modelCode: "1.5/1B-AH",
    displayName: "1.5/1B-AH Slurry Pump",
    warmanEquivalent: "Warman 1.5/1B-AH",
    description: "Compact heavy-duty slurry pump for light abrasive duties. Ideal for chemical processing and mineral processing with low flow requirements.",
    inletMM: 38,
    outletMM: 25,
    maxFlowM3H: 68,
    maxHeadM: 45,
    maxSpeedRPM: 3800,
    materials: ["A05 High Chrome", "R55 Rubber"],
    applications: ["Chemical Processing", "Light Mining", "Industrial Cleaning"],
    slug: "ah-1-5-1b-slurry-pump",
  },
  {
    id: "ah-3-2c",
    series: "AH",
    modelCode: "3/2C-AH",
    displayName: "3/2C-AH Slurry Pump",
    warmanEquivalent: "Warman 3/2C-AH",
    description: "Medium-duty centrifugal slurry pump for moderate abrasive slurries. Common in sand & gravel operations and coal preparation plants.",
    inletMM: 76,
    outletMM: 51,
    maxFlowM3H: 200,
    maxHeadM: 52,
    maxSpeedRPM: 3200,
    materials: ["A05 High Chrome", "R55 Rubber", "Polyurethane"],
    applications: ["Sand Gravel", "Coal Washing", "Mineral Processing"],
    slug: "ah-3-2c-slurry-pump",
  },
  {
    id: "ah-4-3c",
    series: "AH",
    modelCode: "4/3C-AH",
    displayName: "4/3C-AH Slurry Pump",
    warmanEquivalent: "Warman 4/3C-AH",
    description: "Versatile medium-duty pump widely used in mining, dredging, and industrial processing. Excellent wear resistance with A05 chrome iron liners.",
    inletMM: 102,
    outletMM: 76,
    maxFlowM3H: 360,
    maxHeadM: 62,
    maxSpeedRPM: 2800,
    materials: ["A05 High Chrome", "R55 Rubber", "A49 Martensitic Steel"],
    applications: ["Mining", "Dredging", "Coal Preparation", "Tailing Transfer"],
    slug: "ah-4-3c-slurry-pump",
  },
  {
    id: "ah-6-4d-e",
    series: "AH",
    modelCode: "6/4E-AH / 6/4D-AH",
    displayName: "6/4E-AH Heavy Duty Slurry Pump",
    warmanEquivalent: "Warman 6/4E-AH / 6/4D-AH",
    description: "The most popular size in the AH series. Heavy-duty design handles abrasive slurries in mining, dredging, and industrial applications worldwide.",
    inletMM: 152,
    outletMM: 102,
    maxFlowM3H: 720,
    maxHeadM: 75,
    maxSpeedRPM: 2500,
    materials: ["A05 High Chrome", "R55 Rubber", "A49 Steel", "Ceramic Composite"],
    applications: ["Gold Mining", "Copper Mining", "River Dredging", "Coal Washing"],
    slug: "ah-6-4e-heavy-duty-slurry-pump",
  },
  {
    id: "ah-8-6e-f",
    series: "AH",
    modelCode: "8/6E-AH / 8/6F-AH",
    displayName: "8/6E-AH Heavy Duty Slurry Pump",
    warmanEquivalent: "Warman 8/6E-AH / 8/6F-AH",
    description: "High-capacity workhorse for large-scale mining and dredging operations. Handles high-density slurries up to SG 2.0.",
    inletMM: 203,
    outletMM: 152,
    maxFlowM3H: 1800,
    maxHeadM: 72,
    maxSpeedRPM: 2200,
    materials: ["A05 High Chrome", "R55 Rubber", "A49 Steel", "Ceramic Composite"],
    applications: ["Large Scale Mining", "Marine Dredging", "Tailings Transport", "Power Plant Ash"],
    slug: "ah-8-6e-heavy-duty-slurry-pump",
  },
  {
    id: "ah-10-8st",
    series: "AH",
    modelCode: "10/8ST-AH",
    displayName: "10/8ST-AH Slurry Pump",
    warmanEquivalent: "Warman 10/8ST-AH",
    description: "Extra-large frame pump for massive volume handling in major mining projects and large-scale dredging operations.",
    inletMM: 254,
    outletMM: 203,
    maxFlowM3H: 4500,
    maxHeadM: 65,
    maxSpeedRPM: 1850,
    materials: ["A05 High Chrome", "R55 Rubber", "A49 Steel"],
    applications: ["Open Pit Mining", "Deep Sea Dredging", "Tailings Pipeline", "Iron Ore Processing"],
    slug: "ah-10-8st-slurry-pump",
  },
  {
    id: "hh-6-4",
    series: "HH",
    modelCode: "6/4-HH",
    displayName: "6/4-HH High Head Slurry Pump",
    warmanEquivalent: "Warman 6/4-HH",
    description: "High-head variant for applications requiring extreme pressure. Multi-stage capable for deep mine dewatering and long-distance pumping.",
    inletMM: 152,
    outletMM: 102,
    maxFlowM3H: 650,
    maxHeadM: 120,
    maxSpeedRPM: 3000,
    materials: ["A05 High Chrome", "A49 Steel"],
    applications: ["Long-Distance Pipeline", "Mine Dewatering", "High Head Tailings"],
    slug: "hh-6-4-high-head-slurry-pump",
  },
  {
    id: "gh-8-6",
    series: "GH",
    modelCode: "8/6-GH Gravel Pump",
    displayName: "8/6-GH Gravel/Dredge Pump",
    warmanEquivalent: "Warman G/GH Series",
    description: "Heavy-duty gravel pump engineered for river dredging, land reclamation, and coarse particle transport. Large passage handles rocks and debris.",
    inletMM: 203,
    outletMM: 152,
    maxFlowM3H: 2500,
    maxHeadM: 55,
    maxSpeedRPM: 1600,
    materials: ["A05 High Chrome", "Hard Iron Alloy"],
    applications: ["River Dredging", "Land Reclamation", "Gravel Extraction", "Sand Mining"],
    slug: "gh-8-6-gravel-dredge-pump",
  },
  {
    id: "sp-r",
    series: "SP",
    modelCode: "SP/SPR Vertical Sump Pump",
    displayName: "SP Vertical Slurry Sump Pump",
    warmanEquivalent: "Warman SP/SPR Series",
    description: "Submerged vertical pump for sump cleaning, tank draining, and underwater slurry handling. No shaft sealing required below liquid level.",
    inletMM: 100,
    outletMM: 80,
    maxFlowM3H: 500,
    maxHeadM: 35,
    maxSpeedRPM: 1480,
    materials: ["A05 High Chrome", "R55 Rubber"],
    applications: ["Sump Cleaning", "Tank Drainage", "Underwater Dredging", "Mill Discharge"],
    slug: "sp-vertical-sump-slurry-pump",
  },
];

// ── Product Categories (for Silo B navigation) ──
export const productCategories = [
  { name: "Slurry Pumps", icon: "Pump", count: 12, desc: "Centrifugal slurry pumps for abrasive media" },
  { name: "Gravel Pumps", icon: "Shovel", count: 6, desc: "Coarse particle & rock handling pumps" },
  { name: "Vertical Pumps", icon: "ArrowDown", count: 4, desc: "Submerged sump & vertical slurry pumps" },
  { name: "Wear Parts", icon: "Cog", count: 280, desc: "Impellers, volute liners, shafts & more" },
];
