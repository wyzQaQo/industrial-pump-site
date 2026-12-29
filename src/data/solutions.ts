import type { LocalizedList, LocalizedText } from "@/data/pumps";

export interface Solution {
  id: string;
  slug: string;
  isBlueOcean?: boolean;
  image: string;
  imageAlt: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  longDescription: LocalizedText;
  recommendedModels: string[];
  challenges: LocalizedList;
  benefits: LocalizedList;
}

export const solutionsData: Solution[] = [
  {
    id: "s-lithium",
    slug: "lithium-brine-hydrometallurgy-ceramic-pump",
    isBlueOcean: true,
    image: "/images/pump-sc-ceramic-lithium.webp",
    imageAlt: {
      en: "Silicon carbide ceramic-lined slurry pump engineered for lithium brine DLE and hydrometallurgy acid leaching",
      de: "Siliziumkarbid-Keramik-Schlammpumpe für Lithiumsole-DLE und saure Hydrometallurgie",
      es: "Bomba de lodos con revestimiento cerámico SiC para extracción directa de litio e hidrometalurgia",
      pt: "Bomba de polpa com revestimento cerâmico SiC para salmoura de lítio e hidrometalurgia",
    },
    title: {
      en: "Lithium Brine (DLE) & Hydrometallurgy Acid Slurry",
      de: "Lithiumsole-Förderung (DLE) & Saure Hydrometallurgie",
      es: "Salmuera de Litio (DLE) e Hidrometalurgia Ácida",
      pt: "Salmoura de lítio (DLE) e hidrometalurgia ácida",
    },
    description: {
      en: "Silicon carbide (SiC) ceramic-lined slurry pumps built for high-chloride salar brines, DLE sorbent circulation, HPAL nickel-cobalt tailings, and SX-EW acid leaching.",
      de: "Siliziumkarbid-Keramikpumpen für chloridreiche Salar-Solen, DLE-Sorbenskreisläufe, HPAL-Rückstände und SX-EW-Säurelaugung.",
      es: "Bombas revestidas en carburo de silicio (SiC) para salmueras de litio de alta salinidad, circuitos DLE, relaves HPAL y lixiviación SX-EW.",
      pt: "Bombas revestidas em carbeto de silício (SiC) para salmouras com altos cloretos, circuitos DLE, rejeitos HPAL e lixiviação ácida SX-EW.",
    },
    longDescription: {
      en: "High-salinity lithium brines (up to 250,000 ppm TDS) and hot sulfuric or hydrochloric acid leach slurries destroy standard high-chrome iron through combined chloride pitting and silica erosion. Our SC-Series pairs monolithic SiSiC/sintered SiC ceramic liners (Mohs 9.2, pH 0.5–14) with double SiC/SiC cartridge seals for continuous low-maintenance uptime.",
      de: "Hochsalinare Lithiumsolen (bis 250.000 ppm TDS) sowie heiße Schwefel- oder Salzsäuresuspensionen zerstören Standard-Hartguss durch Lochfraß und Erosion. Unsere SC-Baureihe kombiniert monolithische SiC-Keramik (Mohs 9,2, pH 0,5–14) mit doppelten SiC/SiC-Kartuschendichtungen.",
      es: "Las salmueras de litio de alta salinidad (hasta 250.000 ppm TDS) y las pulpas calientes con ácido sulfúrico o clorhídrico atacan rápidamente al alto cromo. Nuestra serie SC combina cerámica SiC (Mohs 9,2, pH 0,5–14) con sellos dobles SiC/SiC para operación continua.",
      pt: "Salmouras de lítio de alta salinidade (até 250.000 ppm TDS) e polpas ácidas quentes degradam rapidamente ligas metálicas comuns. Nossa série SC une revestimentos em cerâmica SiC (Mohs 9,2, pH 0,5–14) com selos duplos de cartucho SiC/SiC.",
    },
    recommendedModels: ["6/4E-SC", "8/6F-SC", "4/3C-SC"],
    challenges: {
      en: [
        "Severe chloride stress corrosion & pitting (250k ppm TDS)",
        "Simultaneous abrasion from salt crystals & silica fines",
        "Acidic pH 0.5–3.0 in HPAL, spodumene & SX-EW circuits",
        "Zero-contamination requirements for battery-grade lithium",
      ],
      de: [
        "Starke Chlorid-Lochfraßkorrosion (bis 250.000 ppm TDS)",
        "Kombinierte Abrasion durch Salzkristalle & feinen Quarz",
        "Saurer Bereich pH 0,5–3,0 bei HPAL, Spodumen & SX-EW",
        "Schutz vor Metallionen-Eintrag bei Batterie-Lithium",
      ],
      es: [
        "Corrosión severa por picadura de cloruros (250k ppm TDS)",
        "Abrasión simultánea por cristales de sal y sílice fina",
        "pH ácido 0,5–3,0 en circuitos HPAL, espodumeno y SX-EW",
        "Prevención de contaminación metálica en litio grado batería",
      ],
      pt: [
        "Corrosão severa por pite de cloretos (250k ppm TDS)",
        "Abrasão simultânea por cristais salinos e sílica fina",
        "pH ácido 0,5–3,0 em circuitos HPAL, espodumênio e SX-EW",
        "Prevenção de contaminação metálica em lítio grau bateria",
      ],
    },
    benefits: {
      en: [
        "3–5× longer wet-end life vs metallic alloys in acidic slurry",
        "Complete chemical immunity across pH 0.5–14",
        "Double SiC/SiC cartridge seal with FFKM elastomers",
        "Lower lifecycle cost vs exotic titanium/Hastelloy pumps",
      ],
      de: [
        "3–5× längere Standzeit gegenüber Metalllegierungen in Säure",
        "Chemische Beständigkeit über pH 0,5–14",
        "Doppelte SiC/SiC-Kartuschendichtung mit FFKM-Elastomeren",
        "Deutlich wirtschaftlicher als Titan- oder Hastelloy-Pumpen",
      ],
      es: [
        "Vida útil 3–5× mayor que aleaciones metálicas en ácido",
        "Inmunidad química total en el rango pH 0,5–14",
        "Sello mecánico doble SiC/SiC con elastómeros FFKM",
        "Menor costo total frente a bombas de titanio o Hastelloy",
      ],
      pt: [
        "Vida útil 3–5× superior às ligas metálicas em meios ácidos",
        "Imunidade química completa na faixa pH 0,5–14",
        "Selo mecânico duplo SiC/SiC com elastômeros FFKM",
        "Menor custo de ciclo de vida frente a titânio ou Hastelloy",
      ],
    },
  },
  {
    id: "s1",
    slug: "gold-copper-mineral-mining-slurry",
    image: "/images/hero-slurry-pump.webp",
    imageAlt: {
      en: "Heavy-duty AH centrifugal slurry pumps engineered for gold, copper, and iron ore mining plants",
      de: "Schwerlast-AH-Schlammpumpen für Gold-, Kupfer- und Eisenerz-Aufbereitungsanlagen",
      es: "Bombas centrífugas de lodos AH para plantas concentradoras de oro, cobre y hierro",
      pt: "Bombas centrífugas de polpa AH para usinas de beneficiamento de ouro, cobre e ferro",
    },
    title: {
      en: "Gold, Copper & Iron Ore Mining Slurry",
      de: "Gold-, Kupfer- & Eisenerz-Aufbereitung",
      es: "Minería de Oro, Cobre y Mineral de Hierro",
      pt: "Mineração de ouro, cobre e minério de ferro",
    },
    description: {
      en: "Continuous 24/7 grinding mill discharge, hydrocyclone feed, flotation transfer, and high-head tailings pumping up to SG 2.4.",
      de: "24/7-Dauerbetrieb für Mühlenauslauf, Hydrozyklon-Speisung, Flotation und Hochdruck-Rückstandsleitungen bis SG 2,4.",
      es: "Operación continua 24/7 en descarga de molinos, alimentación de hidrociclones, flotación y relaves hasta SG 2,4.",
      pt: "Operação contínua 24/7 em descarga de moinhos, alimentação de hidrociclones, flotação e rejeitos até SG 2,4.",
    },
    longDescription: {
      en: "Abrasive quartz-rich ore slurries demand heavy-section A05 high-chrome wet ends (HRC 58–63) and oversized cartridge bearing assemblies. Our AH and HH series match OEM Warman mounting footprints for drop-in plant retrofits.",
      de: "Quarzhaltige Erzschlämme erfordern starkwandige A05-Hochchrom-Nassseiten (HRC 58–63) und robuste Lagerkartuschen. Unsere AH- und HH-Baureihen passen maßlich auf bestehende Warman-Fundamente.",
      es: "Las pulpas ricas en cuarzo exigen partes húmedas en hierro alto cromo A05 (HRC 58–63) y cartuchos de rodamientos reforzados con compatibilidad dimensional Warman.",
      pt: "Polpas abrasivas ricas em quartzo exigem partes úmidas em alto cromo A05 (HRC 58–63) e mancais reforçados com compatibilidade dimensional Warman.",
    },
    recommendedModels: ["6/4E-AH", "8/6E-AH", "10/8ST-AH", "6/4-HH"],
    challenges: {
      en: ["Sharp quartz & pyrite abrasion", "High solids concentration up to 65% wt", "24/7 continuous concentrator schedules"],
      de: ["Scharfkantiger Quarz- & Pyritabrieb", "Hoher Feststoffanteil bis 65 Gew.-%", "24/7-Dauerbetrieb ohne Ausfallfenster"],
      es: ["Abrasión severa por cuarzo y pirita", "Concentración de sólidos hasta 65 % en peso", "Operación continua 24/7 en planta concentradora"],
      pt: ["Abrasão severa por quartzo e pirita", "Concentração de sólidos até 65% em peso", "Operação contínua 24/7 em usinas concentradoras"],
    },
    benefits: {
      en: ["Spectrometer-verified 27% Cr A05 castings", "100% dimensional OEM spare interchangeability", "Multi-stage HH high-head capability up to 120 m"],
      de: ["Spektrometergeprüfter 27-%-Cr-Hartguss A05", "100 % maßliche Ersatzteil-Austauschbarkeit", "Mehrstufenfähige HH-Hochdruckpumpen bis 120 m"],
      es: ["Fundición A05 27 % Cr verificada por espectrometría", "Intercambiabilidad dimensional 100 % con repuestos OEM", "Capacidad multietapa HH hasta 120 m de altura"],
      pt: ["Fundição A05 27% Cr verificada por espectrometria", "Intercambiabilidade dimensional 100% com peças OEM", "Capacidade multiestágio HH até 120 m de altura"],
    },
  },
  {
    id: "s2",
    slug: "coal-washing-dense-medium-separation",
    image: "/images/pump-ah-series.webp",
    imageAlt: {
      en: "Slurry pump engineered for coal preparation plants and dense medium magnetite circuits",
      de: "Schlammpumpe für Steinkohle-Aufbereitung und Schwertrübe-Magnetitkreisläufe",
      es: "Bomba de lodos para plantas de lavado de carbón y separación en medio denso",
      pt: "Bomba de polpa para plantas de lavagem de carvão e separação em meio denso",
    },
    title: {
      en: "Coal Washing & Dense Medium Separation",
      de: "Kohlewäsche & Schwertrübe-Sortierung",
      es: "Lavado de Carbón y Medio Denso",
      pt: "Lavagem de carvão e meio denso",
    },
    description: {
      en: "A05 chrome iron for magnetite dense-medium cyclones and R55 elastomer wet ends for fine coal tailings and refuse dewatering.",
      de: "A05-Hartguss für Magnetit-Schwertrübezyklone und R55-Elastomer für Feinkohle- und Berge-Kreisläufe.",
      es: "Alto cromo A05 para ciclones de magnetita y revestimientos R55 para finos de carbón y relaves.",
      pt: "Alto cromo A05 para ciclones de magnetita e revestimentos R55 para finos de carvão e rejeitos.",
    },
    longDescription: {
      en: "Coal preparation plants combine heavy magnetite abrasion with mildly acidic sulfur-bearing process water. Selecting A05 chrome iron on DMS feed and R55 rubber on fine-coal circuits balances wear life and power efficiency.",
      de: "Kohleaufbereitungen kombinieren Magnetit-Abrieb mit leicht saurem Prozesswasser. Die Kombination aus A05 in der Schwertrübe und R55 im Feinkohlebereich optimiert Standzeit und Energiebedarf.",
      es: "Las plantas de carbón combinan abrasión por magnetita con aguas ligeramente ácidas. Combinar A05 en medio denso y caucho R55 en finos maximiza vida útil y eficiencia.",
      pt: "Plantas de beneficiamento de carvão unem abrasão por magnetita e água levemente ácida. Combinar A05 no meio denso e borracha R55 em finos otimiza durabilidade e consumo.",
    },
    recommendedModels: ["4/3C-AH", "6/4E-AH", "8/6E-AH"],
    challenges: {
      en: ["Dense magnetite medium wear", "Fine acidic coal tailings", "Tight retrofit footprints"],
      de: ["Verschleiß durch Magnetit-Schwertrübe", "Leicht saure Feinkohleschlämme", "Begrenzter Bauraum bei Nachrüstung"],
      es: ["Desgaste por medio denso de magnetita", "Relaves finos ácidos de carbón", "Espacio reducido en modernizaciones"],
      pt: ["Desgaste por meio denso de magnetita", "Rejeitos finos ácidos de carvão", "Espaço compacto em retrofits"],
    },
    benefits: {
      en: ["R55 rubber absorbs fine-particle impact", "A05 handles coarse magnetite separation", "Fast split-casing liner replacement"],
      de: ["R55-Gummi schützt vor Feinkorn-Erosion", "A05 meistert Magnetit-Kreisläufe", "Schneller Auskleidungswechsel im geteilten Gehäuse"],
      es: ["Caucho R55 resiste impacto de finos", "A05 soporta separación con magnetita", "Cambio rápido de revestimiento en carcasa partida"],
      pt: ["Borracha R55 resiste a impactos de finos", "A05 suporta separação com magnetita", "Troca ágil de revestimento em carcaça bipartida"],
    },
  },
  {
    id: "s3",
    slug: "river-dredging-sand-gravel-extraction",
    image: "/images/pump-gh-gravel-dredge.webp",
    imageAlt: {
      en: "GH series gravel and sand dredging pump for river extraction and marine reclamation",
      de: "GH-Kies- und Sandbaggerpumpe für Flussgewinnung und maritime Landgewinnung",
      es: "Bomba de dragado y grava serie GH para extracción fluvial y relleno hidráulico",
      pt: "Bomba de dragagem e cascalho série GH para extração fluvial e aterro hidráulico",
    },
    title: {
      en: "River Dredging & Sand Gravel Extraction",
      de: "Nassbaggerei & Kies-/Sandgewinnung",
      es: "Dragado Fluvial y Extracción de Arena y Grava",
      pt: "Dragagem fluvial e extração de areia e cascalho",
    },
    description: {
      en: "Wide-passage GH gravel pumps handling cobbles, river sand, and marine reclamation slurries with strong suction lift.",
      de: "GH-Kiespumpen mit großem Durchgang für Geröll, Flusssand und Landgewinnung bei hoher Saugleistung.",
      es: "Bombas de grava GH de paso ancho para cantos, arena fluvial y relleno marino con alta capacidad de succión.",
      pt: "Bombas de cascalho GH de passagem larga para seixos, areia fluvial e aterro hidráulico com alta sucção.",
    },
    longDescription: {
      en: "Our GH gravel pumps feature heavy single-wall high-chrome casings and 3-vane impellers to pass large stones without jamming during continuous barge or shore booster operations.",
      de: "Unsere GH-Kiespumpen bieten dickwandige einwandige Hochchromgehäuse und 3-Kanal-Laufräder für verstopfungsfreien Bagger- und Booster-Betrieb.",
      es: "Las bombas de grava GH incorporan carcasa gruesa de alto cromo e impulsor de 3 álabes para bombear piedras sin atascos en dragas o estaciones booster.",
      pt: "As bombas de cascalho GH contam com carcaça reforçada em alto cromo e rotor de 3 pás para bombear seixos sem entupimentos em dragas ou boosters.",
    },
    recommendedModels: ["8/6-GH", "10/8ST-AH"],
    challenges: {
      en: ["Coarse stones and river debris", "High suction lift losses", "Brackish and saltwater corrosion"],
      de: ["Grobe Steine und Flussgeröll", "Hohe Saugleitungsverluste", "Brack- und Seewasserkorrosion"],
      es: ["Piedras gruesas y residuos fluviales", "Pérdidas elevadas en succión", "Corrosión por agua salobre o marina"],
      pt: ["Seixos grossos e detritos fluviais", "Perdas elevadas na sucção", "Corrosão em água salobra ou marinha"],
    },
    benefits: {
      en: ["Wide 3-vane impeller passage", "Low NPSHr suction geometry", "Marine-ready gland and mechanical seal options"],
      de: ["Großer 3-Kanal-Korndurchgang", "Niedriger NPSHr für tiefe Saugköpfe", "Seewassertaugliche Wellenabdichtungen"],
      es: ["Amplio paso en impulsor de 3 álabes", "Bajo NPSHr para succión profunda", "Opciones de sellado para servicio marino"],
      pt: ["Ampla passagem em rotor de 3 pás", "Baixo NPSHr para sucção profunda", "Opções de selagem para ambiente marinho"],
    },
  },
  {
    id: "s4",
    slug: "power-plant-fgd-fly-ash-slurry",
    image: "/images/pump-sc-hydrometallurgy.webp",
    imageAlt: {
      en: "Slurry and vertical sump pumps for power plant fly ash sluicing and FGD gypsum slurry",
      de: "Schlamm- und Sumpfpumpen für Kraftwerks-Flugasche und REA-Gipssuspensionen",
      es: "Bombas de lodos y foso vertical para cenizas volantes y yeso FGD en centrales eléctricas",
      pt: "Bombas de polpa e poço vertical para cinzas volantes e gesso FGD em termelétricas",
    },
    title: {
      en: "Power Plant Fly Ash & FGD Gypsum Slurry",
      de: "Kraftwerks-Flugasche & REA-Gipssuspension",
      es: "Cenizas Volantes y Yeso FGD en Centrales",
      pt: "Cinzas volantes e gesso FGD em termelétricas",
    },
    description: {
      en: "Abrasion- and chloride-resistant wet ends for bottom ash sluicing, fly ash disposal, and limestone/gypsum FGD scrubber loops.",
      de: "Abrieb- und chloridbeständige Nassseiten für Grobasche, Flugasche sowie Kalkstein-/Gips-REA-Wäscher.",
      es: "Partes húmedas resistentes a abrasión y cloruros para cenizas de fondo, cenizas volantes y circuitos FGD.",
      pt: "Partes úmidas resistentes a abrasão e cloretos para cinzas pesadas, cinzas volantes e lavadores FGD.",
    },
    longDescription: {
      en: "FGD scrubbers combine abrasive gypsum/limestone solids with low pH and high chlorides. Pairing SC ceramic-lined or A49/duplex wet ends with cantilevered SP sump pumps keeps ash and FGD loops reliable.",
      de: "REA-Wäscher vereinen abrasiven Gips mit niedrigem pH-Wert und Chloriden. SC-Keramik- oder A49-/Duplex-Nassseiten und SP-Sumpfpumpen sichern den Dauerbetrieb.",
      es: "Los lavadores FGD combinan yeso abrasivo con bajo pH y cloruros. Las series SC cerámica, A49/dúplex y SP vertical mantienen alta confiabilidad operativa.",
      pt: "Lavadores FGD combinam gesso abrasivo com pH baixo e cloretos. As séries SC cerâmica, A49/duplex e SP vertical mantêm a confiabilidade contínua.",
    },
    recommendedModels: ["6/4E-SC", "6/4E-AH", "SP / SPR Sump"],
    challenges: {
      en: ["Corrosive FGD chloride & low pH (pH 2–5)", "Fine erosive fly ash particles", "Sump agitation & intermittent pumping"],
      de: ["Korrosive REA-Chloride bei pH 2–5", "Feine erosive Flugaschepartikel", "Intermittierender Sumpfbetrieb"],
      es: ["Cloruros corrosivos y bajo pH FGD (pH 2–5)", "Partículas finas altamente erosivas", "Bombeo intermitente en fosos"],
      pt: ["Cloretos corrosivos e pH baixo FGD (pH 2–5)", "Partículas finas altamente erosivas", "Bombeamento intermitente em poços"],
    },
    benefits: {
      en: ["SiC ceramic or A49 corrosion-wear alloys", "Seal-less SP vertical sump design", "Standardized wet-end spares in stock"],
      de: ["SiC-Keramik oder A49-Speziallegierung", "Dichtungslose SP-Vertikalpumpen", "Standardisierte Verschleißteile kurzfristig lieferbar"],
      es: ["Cerámica SiC o aleación A49 resistente a corrosión", "Diseño vertical SP sin sello sumergido", "Repuestos estandarizados con suministro ágil"],
      pt: ["Cerâmica SiC ou liga A49 anticorrosiva", "Projeto vertical SP sem selo submerso", "Peças padronizadas com reposição ágil"],
    },
  },
];
