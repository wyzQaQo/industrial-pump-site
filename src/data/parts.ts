import type { LocalizedText } from "@/data/pumps";

export interface Part {
  id: string;
  partCode: string;
  slug: string;
  anchorGroup: "ceramic" | "impellers" | "volute-liners" | "throatbushes" | "shafts-seals";
  isBlueOcean?: boolean;
  image: string;
  imageAlt: LocalizedText;
  name: LocalizedText;
  category: LocalizedText;
  material: LocalizedText;
  materialCode?: string;
  compatibleModels: string[];
  description: LocalizedText;
  specs: Record<string, string>;
}

export const partsData: Part[] = [
  {
    id: "p-sc-imp",
    partCode: "SC-6147-SIC",
    slug: "sc-6147-sic-ceramic-impeller",
    anchorGroup: "ceramic",
    isBlueOcean: true,
    image: "/images/part-ceramic-impeller.webp",
    imageAlt: {
      en: "SC-6147-SIC reaction-bonded silicon carbide ceramic pump impeller and wear sleeves",
      de: "SC-6147-SIC reaktionsgebundene Siliziumkarbid-Keramikteile und Verschleißhülsen für Schlammpumpen",
      es: "Componentes cerámicos de carburo de silicio SC-6147-SIC resistentes a abrasión y corrosión ácida",
      pt: "Componentes cerâmicos em carbeto de silício SC-6147-SIC resistentes a abrasão e ácidos",
    },
    name: {
      en: "SiC Ceramic Impeller (Lithium Brine & Acid)",
      de: "SiC-Keramik-Laufrad (Lithiumsole & Säure)",
      es: "Impulsor Cerámico SiC (Salmuera de Litio y Ácido)",
      pt: "Rotor cerâmico SiC (salmoura de lítio e ácido)",
    },
    category: {
      en: "SiC Ceramic",
      de: "SiC-Keramik",
      es: "Cerámica SiC",
      pt: "Cerâmica SiC",
    },
    material: {
      en: "Sintered / Reaction-Bonded SiC (Mohs 9.2)",
      de: "Gesintertes / SiSiC-Siliziumkarbid (Mohs 9,2)",
      es: "Carburo de Silicio Sinterizado / SiSiC (Mohs 9,2)",
      pt: "Carbeto de Silício Sinterizado / SiSiC (Mohs 9,2)",
    },
    materialCode: "SiC",
    compatibleModels: ["4/3C-SC", "6/4E-SC", "8/6F-SC"],
    description: {
      en: "Monolithic silicon carbide closed impeller resistant to high-chloride lithium salar brines and sulfuric/hydrochloric acid slurries across pH 0.5–14.",
      de: "Monolithisches Siliziumkarbid-Laufrad für chloridreiche Lithiumsolen und schwefel-/salzsaure Schlämme von pH 0,5 bis 14.",
      es: "Impulsor cerrado monolítico en carburo de silicio inmune a salmueras de litio y ácidos sulfúrico o clorhídrico en pH 0,5–14.",
      pt: "Rotor fechado monolítico em carbeto de silício resistente a salmouras de lítio e ácidos sulfúrico ou clorídrico em pH 0,5–14.",
    },
    specs: {
      Hardness: "Mohs 9.2 (HV > 2200)",
      "pH Immunity": "pH 0.5 – 14",
      "Max Temp": "115 °C (ΔT 120 °C)",
      "Chloride Limit": "> 250,000 ppm TDS",
    },
  },
  {
    id: "p-sc-vol",
    partCode: "SC-4145-SIC",
    slug: "sc-4145-sic-ceramic-volute-liner",
    anchorGroup: "ceramic",
    isBlueOcean: true,
    image: "/images/part-volute-liner.webp",
    imageAlt: {
      en: "SC-4145-SIC ceramic-lined armor-backed volute liner for hydrometallurgy slurry pumps",
      de: "SC-4145-SIC gepanzerte Keramik-Spiralgehäuseauskleidung für Hydrometallurgie-Schlammpumpen",
      es: "Revestimiento de voluta blindado SC-4145-SIC para bombas cerámicas de hidrometalurgia",
      pt: "Revestimento de voluta blindado SC-4145-SIC para bombas cerâmicas de hidrometalurgia",
    },
    name: {
      en: "SiSiC Ceramic Volute Liner Assembly",
      de: "SiSiC-Keramik-Spiralgehäuse-Auskleidung",
      es: "Revestimiento de Voluta Cerámica SiSiC",
      pt: "Revestimento de voluta cerâmica SiSiC",
    },
    category: {
      en: "SiC Ceramic",
      de: "SiC-Keramik",
      es: "Cerámica SiC",
      pt: "Cerâmica SiC",
    },
    material: {
      en: "Armor-Backed SiSiC Ceramic Liner",
      de: "Gepanzerte SiSiC-Keramikauskleidung",
      es: "Cerámica SiSiC con Respaldo Blindado",
      pt: "Cerâmica SiSiC com carcaça blindada",
    },
    materialCode: "SiSiC",
    compatibleModels: ["4/3C-SC", "6/4E-SC", "8/6F-SC"],
    description: {
      en: "Precision-bonded silicon carbide volute liner engineered to absorb high-velocity silica erosion and acid attack in DLE and HPAL circuits.",
      de: "Präzisionsgebundene Siliziumkarbid-Volutenauskleidung gegen Quarz-Erosion und Säureangriff in DLE- und HPAL-Anlagen.",
      es: "Voluta de carburo de silicio diseñada contra erosión de sílice fina y corrosión ácida en circuitos DLE y HPAL.",
      pt: "Voluta em carbeto de silício projetada contra erosão de sílica fina e corrosão ácida em circuitos DLE e HPAL.",
    },
    specs: {
      Material: "Reaction-Bonded SiSiC",
      Hardness: "Mohs 9.2",
      "Corrosion Class": "Acid & Brine Proof",
      Testing: "1.5× Hydrostatic Checked",
    },
  },
  {
    id: "p1",
    partCode: "F6147A05",
    slug: "f6147a05-chrome-iron-impeller",
    anchorGroup: "impellers",
    image: "/images/part-chrome-impeller.webp",
    imageAlt: {
      en: "F6147A05 high chrome iron 27% Cr closed 5-vane slurry pump impeller casting",
      de: "F6147A05 Hochchromguss-Laufrad (27 % Cr) für Schwerlast-Schlammpumpen",
      es: "Impulsor cerrado de hierro alto cromo F6147A05 (27 % Cr) para bombas de lodos",
      pt: "Rotor fechado em ferro alto cromo F6147A05 (27% Cr) para bombas de polpa",
    },
    name: {
      en: "High Chrome Closed Impeller",
      de: "Hochchrom-Laufrad (Geschlossen)",
      es: "Impulsor Cerrado Alto Cromo",
      pt: "Rotor fechado em alto cromo",
    },
    category: {
      en: "Impeller",
      de: "Laufrad",
      es: "Impulsor",
      pt: "Rotor",
    },
    material: {
      en: "A05 High Chrome White Iron (27% Cr)",
      de: "A05 Hochchrom-Hartguss (27 % Cr)",
      es: "Hierro Blanco Alto Cromo A05 (27 % Cr)",
      pt: "Ferro branco alto cromo A05 (27% Cr)",
    },
    materialCode: "A05",
    compatibleModels: ["6/4E-AH", "8/6E-AH", "6/4D-AH", "8/6F-AH"],
    description: {
      en: "5-vane closed impeller with expeller vanes cast in spectrometer-verified 27% Cr iron and heat-treated to HRC 58–63.",
      de: "5-Kanal-Laufrad mit Rückenschaufeln aus spektrometergeprüftem 27-%-Chromguss, wärmebehandelt auf HRC 58–63.",
      es: "Impulsor cerrado de 5 álabes con álabes posteriores en hierro 27 % Cr verificado por espectrometría (HRC 58–63).",
      pt: "Rotor fechado de 5 pás com pás auxiliares em ferro 27% Cr verificado por espectrometria (HRC 58–63).",
    },
    specs: {
      Material: "A05 (26–28% Cr)",
      Hardness: "HRC 58–63",
      Tolerance: "ISO 2768-mK",
      Balancing: "ISO 1940 G6.3",
    },
  },
  {
    id: "p2",
    partCode: "E4145A05",
    slug: "e4145a05-volute-liner-replacement",
    anchorGroup: "volute-liners",
    image: "/images/part-volute-liner.webp",
    imageAlt: {
      en: "E4145A05 high chrome iron volute liner replacement for 4/3C-AH and 3/2C-AH slurry pumps",
      de: "E4145A05 Hochchrom-Spiralgehäuseauskleidung als Ersatzteil für 4/3C-AH Schlammpumpen",
      es: "Revestimiento de voluta E4145A05 en hierro alto cromo para bombas de lodos 4/3C-AH",
      pt: "Revestimento de voluta E4145A05 em ferro alto cromo para bombas de polpa 4/3C-AH",
    },
    name: {
      en: "High Chrome Volute Liner",
      de: "Hochchrom-Spiralgehäuse-Auskleidung",
      es: "Revestimiento de Voluta Alto Cromo",
      pt: "Revestimento de voluta alto cromo",
    },
    category: {
      en: "Volute Liner",
      de: "Spiralgehäuse",
      es: "Voluta",
      pt: "Voluta",
    },
    material: {
      en: "A05 High Chrome Iron (27% Cr)",
      de: "A05 Hochchromguss (27 % Cr)",
      es: "Hierro Alto Cromo A05 (27 % Cr)",
      pt: "Ferro alto cromo A05 (27% Cr)",
    },
    materialCode: "A05",
    compatibleModels: ["4/3C-AH", "3/2C-AH"],
    description: {
      en: "Precision-cast spiral volute liner matching OEM hydraulic contours and bolt patterns for rapid wet-end overhaul.",
      de: "Präzisionsgegossene Spiralauskleidung mit exakten OEM-Hydraulikkonturen und Anschlussmaßen.",
      es: "Voluta espiral fundida con precisión que iguala el contorno hidráulico y pernos OEM para mantenimiento rápido.",
      pt: "Voluta espiral fundida com precisão mantendo contornos hidráulicos e furação OEM para troca rápida.",
    },
    specs: {
      Material: "A05 (27% Cr)",
      Hardness: "HRC 58–62",
      "Fit Check": "100% OEM Gauge Checked",
      "Wall Thickness": "UT Verified",
    },
  },
  {
    id: "p3",
    partCode: "E4032R55",
    slug: "e4032r55-rubber-impeller",
    anchorGroup: "impellers",
    image: "/images/part-rubber-impeller.webp",
    imageAlt: {
      en: "E4032R55 black R55 natural rubber elastomer slurry pump impellers and wet-end liners",
      de: "E4032R55 R55-Naturkautschuk-Laufräder und Elastomer-Auskleidungen für Schlammpumpen",
      es: "Impulsores y revestimientos en caucho natural R55 E4032R55 para pulpas finas abrasivas",
      pt: "Rotores e revestimentos em borracha natural R55 E4032R55 para polpas finas abrasivas",
    },
    name: {
      en: "R55 Natural Rubber Elastomer Wet End",
      de: "R55 Naturkautschuk-Laufrad & Auskleidung",
      es: "Impulsor y Revestimiento en Caucho R55",
      pt: "Rotor e revestimento em borracha R55",
    },
    category: {
      en: "Elastomer Part",
      de: "Elastomerteil",
      es: "Elastómero",
      pt: "Elastômero",
    },
    material: {
      en: "Natural Rubber R55 (55 Shore A)",
      de: "Naturkautschuk R55 (55 Shore A)",
      es: "Caucho Natural R55 (55 Shore A)",
      pt: "Borracha natural R55 (55 Shore A)",
    },
    materialCode: "R55",
    compatibleModels: ["6/4E-AH", "8/6E-AH", "10/8ST-AH"],
    description: {
      en: "Molded R55 natural rubber elastomer wet-end components engineered for fine abrasive slurries, flotation tailings, and moderately acidic fluids.",
      de: "Vulkanisierte R55-Naturkautschukteile für feinkörnige, abrasive Schlämme, Flotationsrückstände und schwach saure Medien.",
      es: "Piezas vulcanizadas en caucho natural R55 para pulpas finas abrasivas, relaves de flotación y fluidos moderadamente ácidos.",
      pt: "Componentes moldados em borracha natural R55 para polpas finas abrasivas, rejeitos de flotação e meios moderadamente ácidos.",
    },
    specs: {
      "Shore Hardness": "55 ± 5 A",
      Elongation: "> 400%",
      "Temp Range": "-20 °C to +75 °C",
      "pH Window": "pH 3 – 11",
    },
  },
  {
    id: "p4",
    partCode: "F6110A05",
    slug: "f6110a05-throatbush-suction-plate",
    anchorGroup: "throatbushes",
    image: "/images/part-volute-liner.webp",
    imageAlt: {
      en: "F6110A05 high chrome iron throatbush suction plate for heavy-duty centrifugal slurry pumps",
      de: "F6110A05 Hochchrom-Saugplatte (Throatbush) für Schwerlast-Schlammpumpen",
      es: "Buje de garganta y placa de succión F6110A05 en hierro alto cromo para bombas AH",
      pt: "Bucha de garganta e placa de sucção F6110A05 em ferro alto cromo para bombas AH",
    },
    name: {
      en: "High Chrome Throatbush / Suction Liner",
      de: "Hochchrom-Saugplatte (Throatbush)",
      es: "Buje de Garganta / Placa de Succión",
      pt: "Bucha de garganta / placa de sucção",
    },
    category: {
      en: "Throatbush",
      de: "Saugplatte",
      es: "Buje de Garganta",
      pt: "Bucha de garganta",
    },
    material: {
      en: "A05 High Chrome Iron (27% Cr)",
      de: "A05 Hochchromguss (27 % Cr)",
      es: "Hierro Alto Cromo A05 (27 % Cr)",
      pt: "Ferro alto cromo A05 (27% Cr)",
    },
    materialCode: "A05",
    compatibleModels: ["6/4E-AH", "8/6E-AH", "6/4D-AH"],
    description: {
      en: "Tapered mating throatbush protecting the high-velocity suction eye and enabling external clearance adjustment as wear progresses.",
      de: "Konische Saugplatte zum Schutz des hochbelasteten Saugmunds mit präziser Spaltführung.",
      es: "Buje cónico de succión que protege la entrada de alta velocidad y facilita el ajuste periódico de holgura.",
      pt: "Bucha cônica de sucção que protege a zona de alta velocidade e facilita o ajuste periódico da folga.",
    },
    specs: {
      Material: "A05 (27% Cr)",
      Hardness: "HRC 58–63",
      Function: "Suction-side wear guard",
      Fitment: "Mating taper OEM fit",
    },
  },
  {
    id: "p5",
    partCode: "SH-4140",
    slug: "4140-alloy-steel-pump-shaft",
    anchorGroup: "shafts-seals",
    image: "/images/part-chrome-impeller.webp",
    imageAlt: {
      en: "SH-4140 heat-treated 4140 alloy steel centrifugal slurry pump shaft and rotating assembly",
      de: "SH-4140 vergütete 4140-Pumpenwelle für schwere Kreisel-Schlammpumpen",
      es: "Eje de bomba de lodos SH-4140 en acero aleado AISI 4140 templado y rectificado",
      pt: "Eixo de bomba de polpa SH-4140 em aço-liga AISI 4140 beneficiado e retificado",
    },
    name: {
      en: "Heat-Treated 4140 Alloy Pump Shaft",
      de: "Vergütete 4140-Pumpenwelle",
      es: "Eje de Bomba en Acero Aleado 4140",
      pt: "Eixo de bomba em aço-liga 4140",
    },
    category: {
      en: "Shaft & Sleeve",
      de: "Welle & Hülse",
      es: "Eje y Camisa",
      pt: "Eixo e luva",
    },
    material: {
      en: "AISI 4140 Quenched & Tempered Steel",
      de: "AISI 4140 Vergütungsstahl",
      es: "Acero Aleado AISI 4140 Templado",
      pt: "Aço-liga AISI 4140 beneficiado",
    },
    compatibleModels: ["AH Series", "HH Series", "GH Series", "SC Series"],
    description: {
      en: "Precision-ground alloy steel shaft engineered for high radial cantilever loads with low deflection and < 0.02 mm/m runout.",
      de: "Präzisionsgeschliffene Pumpenwelle für hohe radiale Auslegerlasten bei minimaler Durchbiegung (< 0,02 mm/m Rundlauf).",
      es: "Eje rectificado de alta resistencia a la fatiga diseñado para cargas radiales severas con excentricidad < 0,02 mm/m.",
      pt: "Eixo retificado de alta resistência à fadiga projetado para elevadas cargas radiais com batimento < 0,02 mm/m.",
    },
    specs: {
      "Yield Strength": ">= 690 MPa",
      "Tensile Strength": ">= 850 MPa",
      "Surface Finish": "Ground Ra 0.8 μm",
      Runout: "< 0.02 mm/m",
    },
  },
  {
    id: "p6",
    partCode: "MS-CARTRIDGE-SIC",
    slug: "mechanical-seal-carbide-sic-slurry-pump",
    anchorGroup: "shafts-seals",
    isBlueOcean: true,
    image: "/images/part-ceramic-impeller.webp",
    imageAlt: {
      en: "MS-CARTRIDGE-SIC double cartridge silicon carbide mechanical seal for lithium brine and chemical slurry pumps",
      de: "MS-CARTRIDGE-SIC doppelte SiC-Kartuschen-Gleitringdichtung für Lithiumsole- und Chemie-Schlammpumpen",
      es: "Sello mecánico doble de cartucho MS-CARTRIDGE-SIC en carburo de silicio para salmuera y ácidos",
      pt: "Selo mecânico duplo de cartucho MS-CARTRIDGE-SIC em carbeto de silício para salmouras e ácidos",
    },
    name: {
      en: "Double Cartridge SiC/SiC Mechanical Seal",
      de: "Doppelte SiC/SiC-Kartuschendichtung",
      es: "Sello Mecánico Doble de Cartucho SiC/SiC",
      pt: "Selo mecânico duplo de cartucho SiC/SiC",
    },
    category: {
      en: "Mechanical Seal",
      de: "Gleitringdichtung",
      es: "Sello Mecánico",
      pt: "Selo mecânico",
    },
    material: {
      en: "SiC vs SiC / Tungsten Carbide · FFKM/FKM",
      de: "SiC/SiC oder Hartmetall · FFKM/FKM",
      es: "SiC/SiC o Carburo de Tungsteno · FFKM/FKM",
      pt: "SiC/SiC ou carbeto de tungstênio · FFKM/FKM",
    },
    compatibleModels: ["SC Ceramic Series", "AH Series", "HH Series"],
    description: {
      en: "Pre-assembled double cartridge seal supporting API Plan 52/53A barrier fluid for zero-leakage containment of lithium brine and acid slurries.",
      de: "Vormontierte Doppel-Kartuschendichtung für API Plan 52/53A Sperrflüssigkeit bei leckagefreier Lithiumsole- und Säureförderung.",
      es: "Sello doble de cartucho preensamblado compatible con API Plan 52/53A para contención sin fugas en salmuera de litio y ácidos.",
      pt: "Selo duplo de cartucho pré-montado compatível com API Plan 52/53A para contenção sem vazamentos em salmouras de lítio e ácidos.",
    },
    specs: {
      Faces: "SiC vs SiC / WC",
      Elastomers: "FFKM / FKM (Viton)",
      "Pressure Rating": "Up to 25 bar",
      "Flush Plan": "API Plan 52 / 53A",
    },
  },
];
