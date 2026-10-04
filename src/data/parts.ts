// ════════════════════════════════════════
// SILO C: Wear Parts — Part Codes & Materials
// ════════════════════════════════════════

export interface Part {
  id: string;
  partCode: string;
  name: string;
  category: "Impeller" | "Volute Liner" | "Throatbush" | "Frame Plate" | "Shaft" | "Mechanical Seal" | "Bearing Assembly" | "Shaft Sleeve";
  material: string;
  materialCode?: string; // e.g. "A05"
  compatibleModels: string[];
  description: string;
  specs: Record<string, string>;
  imageAlt: string;
  slug: string;
}

export const partsData: Part[] = [
  {
    id: "p1",
    partCode: "F6147A05",
    name: "High Chrome Impeller",
    category: "Impeller",
    material: "High Chrome Iron (27% Cr)",
    materialCode: "A05",
    compatibleModels: ["6/4E-AH", "8/6E-AH", "6/4D-AH", "8/6F-AH"],
    description: "Closed impeller with 5-vane design for maximum efficiency and wear resistance in high-abrasive slurry applications. Hardness HRC 58+.",
    specs: {
      Material: "A05 High Chrome (27% Cr)",
      Hardness: "HRC 58-63",
      "Chrome Content": "26-28%",
      "Surface Treatment": "Polished flow surfaces",
      Weight: "Varies by model",
      Tolerance: "ISO 2768-mk",
    },
    imageAlt: "F6147A05 High Chrome Iron Impeller for Warman AH slurry pump - 5 vane closed impeller",
    slug: "f6147a05-chrome-iron-impeller",
  },
  {
    id: "p2",
    partCode: "E4145A05",
    name: "Volute Liner (Wet End)",
    category: "Volute Liner",
    material: "High Chrome Iron (27% Cr)",
    materialCode: "A05",
    compatibleModels: ["4/3C-AH", "3/2C-AH"],
    description: "Precision-matched volute liner with spiral profile for optimal hydraulic performance. Interchangeable with OEM Warman parts.",
    specs: {
      Material: "A05 High Chrome (27% Cr)",
      Hardness: "HRC 56-62",
      Profile: "Spiral volute",
      "Surface Finish": "Ra < 1.6um",
      Dimensional: "100% interchangeable with OEM",
    },
    imageAlt: "E4145A05 Volute liner replacement for Warman 4/3C-AH slurry pump - chrome iron wet end",
    slug: "e4145a05-volute-liner-replacement",
  },
  {
    id: "p3",
    partCode: "E4032R55",
    name: "Rubber Lined Impeller",
    category: "Impeller",
    material: "Natural Rubber (R55)",
    materialCode: "R55",
    compatibleModels: ["8/6E-AH", "10/8ST-AH", "6/4E-AH"],
    description: "Natural rubber impeller for corrosive and fine abrasive slurries where impact resistance is critical. Superior corrosion resistance in acidic media.",
    specs: {
      Material: "Natural Rubber R55",
      "Shore Hardness": "55 ± 5 A",
      Elongation: ">400%",
      "Abrasion Loss": "<80 mm³",
      "Temperature Range": "-20C to +80C",
    },
    imageAlt: "E4032R55 Natural rubber impeller for 8/6E-AH slurry pump - corrosion resistant wear part",
    slug: "e4032r55-rubber-impeller",
  },
  {
    id: "p4",
    partCode: "F6110A05",
    name: "Throatbush / Suction Plate",
    category: "Throatbush",
    material: "High Chrome Iron (27% Cr)",
    materialCode: "A05",
    compatibleModels: ["6/4E-AH", "8/6E-AH", "6/4D-AH"],
    description: "Heavy-duty throatbush providing wear protection at pump inlet. Critical component preventing suction-side wear-through.",
    specs: {
      Material: "A05 High Chrome (27% Cr)",
      Hardness: "HRC 58+",
      Function: "Inlet wear protection",
      Fitment: "Press fit into frame plate",
    },
    imageAlt: "F6110A05 High chrome iron throatbush for Warman 6/4E-AH slurry pump inlet protection",
    slug: "f6110a05-throatbush-suction-plate",
  },
  {
    id: "p5",
    partCode: "SH-4140",
    name: "Pump Shaft (4140 Steel)",
    category: "Shaft",
    material: "Alloy Steel 4140",
    compatibleModels: ["All AH Series", "HH Series", "G/GH Series"],
    description: "Heat-treated 4140 alloy steel shaft with precision ground journals. Designed for maximum fatigue resistance under heavy radial loads.",
    specs: {
      Material: "AISI 4140 Alloy Steel",
      "Heat Treat": "Quenched & Tempered",
      "Yield Strength": ">=690 MPa",
      "Tensile Strength": ">=850 MPa",
      "Surface Finish": "Ground Ra 0.8um",
      Runout: "< 0.02mm/meter",
    },
    imageAlt: "4140 alloy steel pump shaft for centrifugal slurry pump - precision ground journal shaft",
    slug: "4140-alloy-steel-pump-shaft",
  },
  {
    id: "p6",
    partCode: "MS-CARBON-SIC",
    name: "Mechanical Seal (Carbide/SiC)",
    category: "Mechanical Seal",
    material: "Tungsten Carbide / Silicon Carbide",
    compatibleModels: ["6/4E-AH", "8/6E-AH", "3/2C-AH", "4/3C-AH"],
    description: "Double mechanical seal with tungsten carbide faces for extreme pressure and temperature applications in chemical processing and mining.",
    specs: {
      "Face Material": "Tungsten Carbide vs SiC",
      "Secondary Seals": "Viton O-ring",
      Configuration: "Double cartridge type",
      "Pressure Rating": "Up to 25 bar",
      Temperature: "-40°C to +200°C",
      Life: ">12,000 hours typical",
    },
    imageAlt: "Double mechanical seal assembly for Warman slurry pump - tungsten carbide silicon carbide face seal",
    slug: "mechanical-seal-carbide-sic-slurry-pump",
  },
];

// ── Part categories for navigation ──
export const partCategories = [
  "Impellers",
  "Volute Liners",
  "Throatbushes",
  "Frame Plates",
  "Shafts & Sleeves",
  "Seals & Glands",
  "Bearing Assemblies",
];
