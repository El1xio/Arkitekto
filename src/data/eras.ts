export interface PaletteSwatch {
  name: string;
  hex: string;
}

export interface IconicBuilding {
  name: string;
  location: string;
  year: string;
}

export interface EraImage {
  src: string;
  caption: string;
}

export interface EraSubgenre {
  name: string;
  note: string;
}

export interface ArchitecturalEra {
  id: string;
  index: number;
  period: string;
  shortYear: string;
  name: string;
  subtitle: string;
  region: string;
  summary: string;
  accentColor: string;
  images: EraImage[];
  subgenres: EraSubgenre[];
  moodKeywords: string[];
  materials: string[];
  palette: PaletteSwatch[];
  iconicBuildings: IconicBuilding[];
  keyFigures: string[];
  innovation: string;
}

export const ARCHITECTURAL_ERAS: ArchitecturalEra[] = [
  {
    "id": "megalithic",
    "index": 1,
    "period": "-9000 — -2000",
    "shortYear": "-9000",
    "name": "Mégalithique & Néolithique",
    "subtitle": "Monolithes, dolmens et sanctuaires solaires",
    "region": "Europe & Anatolie",
    "summary": "Premiers gestes monumentaux de l’humanité : pierres dressées alignées sur les solstices, dolmens funéraires et villages néolithiques en pierre sèche sans mortier.",
    "accentColor": "#c99b63",
    "images": [
      {
        "src": "/images/megalithic-1.jpg",
        "caption": "Stonehenge"
      },
      {
        "src": "/images/megalithic-2.jpg",
        "caption": "Göbekli Tepe"
      },
      {
        "src": "/images/megalithic-3.jpg",
        "caption": "Skara Brae"
      },
      {
        "src": "/images/megalithic-4.jpg",
        "caption": "Ggantija"
      },
      {
        "src": "/images/megalithic-5.jpg",
        "caption": "Carnac stones"
      },
      {
        "src": "/images/megalithic-6.jpg",
        "caption": "Newgrange"
      },
      {
        "src": "/images/megalithic-7.jpg",
        "caption": "Callanish Stones"
      },
      {
        "src": "/images/megalithic-8.jpg",
        "caption": "Avebury"
      }
    ],
    "subgenres": [
      {
        "name": "Trilithe & Cromlech",
        "note": "Cercles mégalithiques alignés sur les solstices"
      },
      {
        "name": "Dolmen & Cairn",
        "note": "Chambres funéraires couvertes de dalles"
      },
      {
        "name": "Pierre sèche néolithique",
        "note": "Habitats semi-enterrés sans mortier"
      }
    ],
    "moodKeywords": [
      "Tellurique",
      "Solaire",
      "Brut",
      "Ancestral"
    ],
    "materials": [
      "Granit brut",
      "Calcaire local",
      "Grès dressé",
      "Terre battue"
    ],
    "palette": [
      {
        "name": "Ocre pierre",
        "hex": "#C79B6B"
      },
      {
        "name": "Lichen gris",
        "hex": "#7A7B70"
      },
      {
        "name": "Basalte",
        "hex": "#3D3834"
      },
      {
        "name": "Lande",
        "hex": "#9E8C6E"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Stonehenge",
        "location": "Europe & Anatolie",
        "year": "-9000"
      },
      {
        "name": "Göbekli Tepe",
        "location": "Europe & Anatolie",
        "year": "-9000"
      },
      {
        "name": "Skara Brae",
        "location": "Europe & Anatolie",
        "year": "-9000"
      }
    ],
    "keyFigures": [
      "Bâtisseurs néolithiques",
      "Civilisations atlantiques"
    ],
    "innovation": "Le système poteau-linteau (trilithe) et l’orientation astronomique monumentale."
  },
  {
    "id": "egyptian",
    "index": 2,
    "period": "-3100 — -30",
    "shortYear": "-3100",
    "name": "Égyptien Antique",
    "subtitle": "Pyramides, pylônes et salles hypostyles",
    "region": "Vallée du Nil, Égypte",
    "summary": "Monumentalité éternelle en grès et calcaire : pyramides solaires, obélisques, temples à pylônes et forêts de colonnes papyriformes glorifiant l’ordre cosmique.",
    "accentColor": "#d9a15b",
    "images": [
      {
        "src": "/images/egyptian-1.jpg",
        "caption": "Great Pyramid of Giza"
      },
      {
        "src": "/images/egyptian-2.jpg",
        "caption": "Karnak"
      },
      {
        "src": "/images/egyptian-3.jpg",
        "caption": "Abu Simbel"
      },
      {
        "src": "/images/egyptian-4.jpg",
        "caption": "Luxor Temple"
      },
      {
        "src": "/images/egyptian-5.jpg",
        "caption": "Temple of Edfu"
      },
      {
        "src": "/images/egyptian-6.jpg",
        "caption": "Temple of Hatshepsut"
      },
      {
        "src": "/images/egyptian-7.jpg",
        "caption": "Philae"
      },
      {
        "src": "/images/egyptian-8.jpg",
        "caption": "Dendera Temple complex"
      }
    ],
    "subgenres": [
      {
        "name": "Mastaba & Pyramide",
        "note": "Tombes royales à degrés puis à faces lisses"
      },
      {
        "name": "Hypostyle",
        "note": "Forêts de colonnes papyriformes et lotiformes"
      },
      {
        "name": "Temple rupestre",
        "note": "Sanctuaires creusés directement dans la falaise"
      }
    ],
    "moodKeywords": [
      "Solaire",
      "Éternel",
      "Colossal",
      "Sacré"
    ],
    "materials": [
      "Calcaire",
      "Grès rose",
      "Granit d’Assouan",
      "Brique crue"
    ],
    "palette": [
      {
        "name": "Sable Nil",
        "hex": "#D6B17A"
      },
      {
        "name": "Grès Karnak",
        "hex": "#A56E42"
      },
      {
        "name": "Bleu égyptien",
        "hex": "#285E8A"
      },
      {
        "name": "Or solaire",
        "hex": "#D9A741"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Great Pyramid of Giza",
        "location": "Vallée du Nil, Égypte",
        "year": "-3100"
      },
      {
        "name": "Karnak",
        "location": "Vallée du Nil, Égypte",
        "year": "-3100"
      },
      {
        "name": "Abu Simbel",
        "location": "Vallée du Nil, Égypte",
        "year": "-3100"
      }
    ],
    "keyFigures": [
      "Imhotep",
      "Senenmout"
    ],
    "innovation": "La maçonnerie colossale en pierre de taille et les salles hypostyles de portée monumentale."
  },
  {
    "id": "mesopotamian",
    "index": 3,
    "period": "-3500 — -330",
    "shortYear": "-3500",
    "name": "Mésopotamien & Perse",
    "subtitle": "Ziggourats, briques émaillées et palais achéménides",
    "region": "Irak, Iran, Syrie & Jordanie",
    "summary": "Les premières cités-États inventent la brique crue, la ziggourat à terrasses et les portes monumentales en céramique bleue, prolongées par les grands palais perses sur terrasse.",
    "accentColor": "#c48148",
    "images": [
      {
        "src": "/images/mesopotamian-1.jpg",
        "caption": "Ziggurat of Ur"
      },
      {
        "src": "/images/mesopotamian-2.jpg",
        "caption": "Persepolis"
      },
      {
        "src": "/images/mesopotamian-3.jpg",
        "caption": "Ishtar Gate"
      },
      {
        "src": "/images/mesopotamian-4.jpg",
        "caption": "Palmyra"
      },
      {
        "src": "/images/mesopotamian-5.jpg",
        "caption": "Petra"
      },
      {
        "src": "/images/mesopotamian-6.jpg",
        "caption": "Hatra"
      },
      {
        "src": "/images/mesopotamian-7.jpg",
        "caption": "Naqsh-e Rostam"
      },
      {
        "src": "/images/mesopotamian-8.jpg",
        "caption": "Pasargadae"
      }
    ],
    "subgenres": [
      {
        "name": "Ziggourat",
        "note": "Tours sacrées à terrasses étagées"
      },
      {
        "name": "Achéménide",
        "note": "Salles apadana à colonnes cannelées colossales"
      },
      {
        "name": "Nabatéen rupestre",
        "note": "Façades sculptées dans les canyons de grès rose"
      }
    ],
    "moodKeywords": [
      "Impérial",
      "Céleste",
      "Minéral",
      "Antique"
    ],
    "materials": [
      "Brique crue",
      "Brique émaillée",
      "Grès taillé",
      "Bois de cèdre"
    ],
    "palette": [
      {
        "name": "Lapis Babylone",
        "hex": "#1F5685"
      },
      {
        "name": "Terre d’Ur",
        "hex": "#C48F58"
      },
      {
        "name": "Grès Pétra",
        "hex": "#B86953"
      },
      {
        "name": "Or perse",
        "hex": "#CFA049"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Ziggurat of Ur",
        "location": "Irak, Iran, Syrie & Jordanie",
        "year": "-3500"
      },
      {
        "name": "Persepolis",
        "location": "Irak, Iran, Syrie & Jordanie",
        "year": "-3500"
      },
      {
        "name": "Ishtar Gate",
        "location": "Irak, Iran, Syrie & Jordanie",
        "year": "-3500"
      }
    ],
    "keyFigures": [
      "Architectes sumériens",
      "Maîtres achéménides"
    ],
    "innovation": "La brique émaillée polychrome et les premiers arcs et voûtes en maçonnerie."
  },
  {
    "id": "greek",
    "index": 4,
    "period": "-800 — -146",
    "shortYear": "-800",
    "name": "Grec Classique",
    "subtitle": "Ordres dorique, ionique, corinthien et proportion",
    "region": "Grèce, Sicile & Asie Mineure",
    "summary": "La Grèce codifie l’idéal mathématique de la beauté par les trois ordres classiques, le fronton sculpté et les corrections optiques imperceptibles qui rendent chaque temple vivant.",
    "accentColor": "#e5d4b3",
    "images": [
      {
        "src": "/images/greek-1.jpg",
        "caption": "Parthenon"
      },
      {
        "src": "/images/greek-2.jpg",
        "caption": "Erechtheion"
      },
      {
        "src": "/images/greek-3.jpg",
        "caption": "Temple of Hephaestus"
      },
      {
        "src": "/images/greek-4.jpg",
        "caption": "Temple of Olympian Zeus, Athens"
      },
      {
        "src": "/images/greek-5.jpg",
        "caption": "Temple of Poseidon at Sounion"
      },
      {
        "src": "/images/greek-6.jpg",
        "caption": "Epidaurus"
      },
      {
        "src": "/images/greek-7.jpg",
        "caption": "Temple of Apollo (Delphi)"
      },
      {
        "src": "/images/greek-8.jpg",
        "caption": "Paestum"
      }
    ],
    "subgenres": [
      {
        "name": "Dorique",
        "note": "Colonnes trapues sans base, rigueur géométrique"
      },
      {
        "name": "Ionique",
        "note": "Chapiteaux à volutes et élégance élancée"
      },
      {
        "name": "Corinthien",
        "note": "Chapiteaux sculptés de feuilles d’acanthe"
      }
    ],
    "moodKeywords": [
      "Harmonie",
      "Lumière",
      "Proportion",
      "Pur"
    ],
    "materials": [
      "Marbre pentélique",
      "Calcaire",
      "Bronze",
      "Tuiles terre cuite"
    ],
    "palette": [
      {
        "name": "Marbre Paros",
        "hex": "#EFE9DB"
      },
      {
        "name": "Pierre antique",
        "hex": "#C9BA9E"
      },
      {
        "name": "Bleu Égée",
        "hex": "#34638A"
      },
      {
        "name": "Ocre Attique",
        "hex": "#B98758"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Parthenon",
        "location": "Grèce, Sicile & Asie Mineure",
        "year": "-800"
      },
      {
        "name": "Erechtheion",
        "location": "Grèce, Sicile & Asie Mineure",
        "year": "-800"
      },
      {
        "name": "Temple of Hephaestus",
        "location": "Grèce, Sicile & Asie Mineure",
        "year": "-800"
      }
    ],
    "keyFigures": [
      "Ictinos & Callicratès",
      "Phidias",
      "Mnésiclès"
    ],
    "innovation": "Les corrections optiques (entasis) et la codification des ordres architecturaux."
  },
  {
    "id": "roman-antique",
    "index": 5,
    "period": "-200 — 476",
    "shortYear": "-200",
    "name": "Romain Antique",
    "subtitle": "Béton pouzzolanique, arcs, aqueducs et coupoles",
    "region": "Italie & Empire romain",
    "summary": "Rome libère l’espace intérieur à l’échelle impériale grâce au béton, à l’arc en plein cintre et à la voûte d’arêtes, bâtissant forums, thermes, amphithéâtres et aqueducs.",
    "accentColor": "#d09b6c",
    "images": [
      {
        "src": "/images/roman-antique-1.jpg",
        "caption": "Pantheon, Rome"
      },
      {
        "src": "/images/roman-antique-2.jpg",
        "caption": "Colosseum"
      },
      {
        "src": "/images/roman-antique-3.jpg",
        "caption": "Pont du Gard"
      },
      {
        "src": "/images/roman-antique-4.jpg",
        "caption": "Maison Carrée"
      },
      {
        "src": "/images/roman-antique-5.jpg",
        "caption": "Roman Forum"
      },
      {
        "src": "/images/roman-antique-6.jpg",
        "caption": "Baths of Caracalla"
      },
      {
        "src": "/images/roman-antique-7.jpg",
        "caption": "Arena of Nîmes"
      },
      {
        "src": "/images/roman-antique-8.jpg",
        "caption": "Trier Imperial Baths"
      }
    ],
    "subgenres": [
      {
        "name": "Arc & Aqueduc",
        "note": "Génie civil en plein cintre à grande portée"
      },
      {
        "name": "Coupole à caissons",
        "note": "Allègement structurel par coffres géométriques"
      },
      {
        "name": "Thermes & Forums",
        "note": "Grands ensembles publics voûtés"
      }
    ],
    "moodKeywords": [
      "Civique",
      "Monumental",
      "Ingénieux",
      "Impérial"
    ],
    "materials": [
      "Béton romain",
      "Travertin",
      "Brique romaine",
      "Marbre veiné"
    ],
    "palette": [
      {
        "name": "Travertin",
        "hex": "#D4C3A6"
      },
      {
        "name": "Brique Rome",
        "hex": "#A75F46"
      },
      {
        "name": "Porphyre",
        "hex": "#6F3139"
      },
      {
        "name": "Ombre arcade",
        "hex": "#3E3A36"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Pantheon, Rome",
        "location": "Italie & Empire romain",
        "year": "-200"
      },
      {
        "name": "Colosseum",
        "location": "Italie & Empire romain",
        "year": "-200"
      },
      {
        "name": "Pont du Gard",
        "location": "Italie & Empire romain",
        "year": "-200"
      }
    ],
    "keyFigures": [
      "Vitruve",
      "Apollodore de Damas"
    ],
    "innovation": "Le béton pouzzolanique (opus caementicium) permettant d’immenses coupoles."
  },
  {
    "id": "cycladic",
    "index": 6,
    "period": "Vernaculaire",
    "shortYear": "Cycl.",
    "name": "Méditerranéen & Cycladique",
    "subtitle": "Chaux blanche éclatante, cubes et coupoles bleues",
    "region": "Cyclades, Grèce & îles égéennes",
    "summary": "Architecture solaire façonnée pour le vent meltem et la lumière aveuglante : maisons cubiques blanchies à la chaux, ruelles sinueuses ombragées et dômes bleu cobalt.",
    "accentColor": "#4fa3d1",
    "images": [
      {
        "src": "/images/cycladic-1.jpg",
        "caption": "Santorini"
      },
      {
        "src": "/images/cycladic-2.jpg",
        "caption": "Oia, Greece"
      },
      {
        "src": "/images/cycladic-3.jpg",
        "caption": "Mykonos"
      },
      {
        "src": "/images/cycladic-4.jpg",
        "caption": "Paros"
      },
      {
        "src": "/images/cycladic-5.jpg",
        "caption": "Naxos"
      },
      {
        "src": "/images/cycladic-6.jpg",
        "caption": "Sifnos"
      },
      {
        "src": "/images/cycladic-7.jpg",
        "caption": "Folegandros"
      },
      {
        "src": "/images/cycladic-8.jpg",
        "caption": "Milos"
      }
    ],
    "subgenres": [
      {
        "name": "Cycladique blanc",
        "note": "Volumes cubiques organiques et escaliers extérieurs"
      },
      {
        "name": "Troglodyte égéen",
        "note": "Maisons creusées dans la falaise volcanique"
      },
      {
        "name": "Chapelle bleue",
        "note": "Petites coupoles hémisphériques chaulées"
      }
    ],
    "moodKeywords": [
      "Blanc",
      "Solaire",
      "Égéen",
      "Épuré"
    ],
    "materials": [
      "Chaux blanche",
      "Pierre volcanique",
      "Bois peint bleu",
      "Enduit taloché"
    ],
    "palette": [
      {
        "name": "Blanc chaux",
        "hex": "#F4F3EE"
      },
      {
        "name": "Bleu Cyclades",
        "hex": "#286FA8"
      },
      {
        "name": "Turquoise mer",
        "hex": "#4AA7B8"
      },
      {
        "name": "Bougainvillier",
        "hex": "#C44572"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Santorini",
        "location": "Cyclades, Grèce & îles égéennes",
        "year": "Cycl."
      },
      {
        "name": "Oia, Greece",
        "location": "Cyclades, Grèce & îles égéennes",
        "year": "Cycl."
      },
      {
        "name": "Mykonos",
        "location": "Cyclades, Grèce & îles égéennes",
        "year": "Cycl."
      }
    ],
    "keyFigures": [
      "Maîtres maçons insulaires"
    ],
    "innovation": "L’albédo élevé de la chaux blanche et l’inertie thermique passive."
  },
  {
    "id": "provencal",
    "index": 7,
    "period": "Vernaculaire Sud",
    "shortYear": "Sud",
    "name": "Provençal, Toscan & Trulli",
    "subtitle": "Pierre sèche, tuiles canal et villages perchés",
    "region": "Provence, Toscane & Pouilles",
    "summary": "Chaleur minérale du Sud européen : mas provençaux, tours médiévales toscanes, toits coniques trulli assemblés à sec et villages ocre perchés au milieu des oliviers.",
    "accentColor": "#c9885b",
    "images": [
      {
        "src": "/images/provencal-1.jpg",
        "caption": "Trullo"
      },
      {
        "src": "/images/provencal-2.jpg",
        "caption": "Alberobello"
      },
      {
        "src": "/images/provencal-3.jpg",
        "caption": "Gordes"
      },
      {
        "src": "/images/provencal-4.jpg",
        "caption": "Roussillon, Vaucluse"
      },
      {
        "src": "/images/provencal-5.jpg",
        "caption": "Les Baux-de-Provence"
      },
      {
        "src": "/images/provencal-6.jpg",
        "caption": "Moustiers-Sainte-Marie"
      },
      {
        "src": "/images/provencal-7.jpg",
        "caption": "San Gimignano"
      },
      {
        "src": "/images/provencal-8.jpg",
        "caption": "Ostuni"
      }
    ],
    "subgenres": [
      {
        "name": "Trulli des Pouilles",
        "note": "Cônes en pierre calcaire blanche sans mortier"
      },
      {
        "name": "Mas & Bastide",
        "note": "Pierre dorée, treilles ombragées et tuiles rondes"
      },
      {
        "name": "Village perché",
        "note": "Urbanisme défensif épousant les crêtes rocheuses"
      }
    ],
    "moodKeywords": [
      "Rustique",
      "Ocre",
      "Minéral",
      "Lumineux"
    ],
    "materials": [
      "Pierre sèche",
      "Tuile canal",
      "Ocre naturel",
      "Bois d’olivier"
    ],
    "palette": [
      {
        "name": "Ocre Roussillon",
        "hex": "#C66A43"
      },
      {
        "name": "Pierre blonde",
        "hex": "#D8C7AB"
      },
      {
        "name": "Vert olivier",
        "hex": "#687A52"
      },
      {
        "name": "Lavande",
        "hex": "#7D7AA6"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Trullo",
        "location": "Provence, Toscane & Pouilles",
        "year": "Sud"
      },
      {
        "name": "Alberobello",
        "location": "Provence, Toscane & Pouilles",
        "year": "Sud"
      },
      {
        "name": "Gordes",
        "location": "Provence, Toscane & Pouilles",
        "year": "Sud"
      }
    ],
    "keyFigures": [
      "Artisans ruraux méditerranéens"
    ],
    "innovation": "La construction vernaculaire en pierre sèche sans mortier et les toits coniques auto-portants."
  },
  {
    "id": "adobe",
    "index": 8,
    "period": "Vernaculaire aride",
    "shortYear": "Adobe",
    "name": "Terre crue, Kasbah & Adobe",
    "subtitle": "Pisé sculpté, briques crues et fraîcheur du désert",
    "region": "Maghreb, Sahel, Yémen & Sud-Ouest américain",
    "summary": "Construite directement avec le sol local, l’architecture de terre crue forme des citadelles dorées (ksars, kasbahs, pueblos, gratte-ciel de boue) incroyablement isolantes sous le soleil aride.",
    "accentColor": "#b97b4c",
    "images": [
      {
        "src": "/images/adobe-1.jpg",
        "caption": "Aït Benhaddou"
      },
      {
        "src": "/images/adobe-2.jpg",
        "caption": "Taos Pueblo"
      },
      {
        "src": "/images/adobe-3.jpg",
        "caption": "Great Mosque of Djenné"
      },
      {
        "src": "/images/adobe-4.jpg",
        "caption": "Shibam"
      },
      {
        "src": "/images/adobe-5.jpg",
        "caption": "Ouarzazate"
      },
      {
        "src": "/images/adobe-6.jpg",
        "caption": "Timbuktu"
      },
      {
        "src": "/images/adobe-7.jpg",
        "caption": "Bam Citadel"
      },
      {
        "src": "/images/adobe-8.jpg",
        "caption": "Siwa Oasis"
      }
    ],
    "subgenres": [
      {
        "name": "Ksar & Kasbah",
        "note": "Citadelles sahariennes en pisé crénelé"
      },
      {
        "name": "Soudano-sahélien",
        "note": "Façades en banco hérissées de bois (Djenné)"
      },
      {
        "name": "Pueblo (Adobe)",
        "note": "Habitats collectifs étagés en terre séchée"
      }
    ],
    "moodKeywords": [
      "Tellurique",
      "Sable",
      "Bioclimatique",
      "Sculpté"
    ],
    "materials": [
      "Adobe",
      "Pisé (banco)",
      "Bois de palmier",
      "Chaux naturelle"
    ],
    "palette": [
      {
        "name": "Terre Djenné",
        "hex": "#BA8051"
      },
      {
        "name": "Sable ocre",
        "hex": "#D6A979"
      },
      {
        "name": "Argile rouge",
        "hex": "#9E543A"
      },
      {
        "name": "Bois brut",
        "hex": "#5D4432"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Aït Benhaddou",
        "location": "Maghreb, Sahel, Yémen & Sud-Ouest américain",
        "year": "Adobe"
      },
      {
        "name": "Taos Pueblo",
        "location": "Maghreb, Sahel, Yémen & Sud-Ouest américain",
        "year": "Adobe"
      },
      {
        "name": "Great Mosque of Djenné",
        "location": "Maghreb, Sahel, Yémen & Sud-Ouest américain",
        "year": "Adobe"
      }
    ],
    "keyFigures": [
      "Hassan Fathy",
      "Maçons traditionnels du banco"
    ],
    "innovation": "L’inertie thermique du pisé et de l’adobe renforcés par des poutres de bois traversantes."
  },
  {
    "id": "byzantine",
    "index": 9,
    "period": "330 — 1453",
    "shortYear": "330",
    "name": "Byzantin",
    "subtitle": "Coupoles sur pendentifs et mosaïques d’or",
    "region": "Constantinople, Ravenne, Venise & Balkans",
    "summary": "Fusion de Rome et de l’Orient chrétien, le style byzantin fait flotter d’immenses coupoles entourées de fenêtres et recouvre ses voûtes de tesselles d’or scintillantes.",
    "accentColor": "#d9a441",
    "images": [
      {
        "src": "/images/byzantine-1.jpg",
        "caption": "Hagia Sophia"
      },
      {
        "src": "/images/byzantine-2.jpg",
        "caption": "Basilica of San Vitale"
      },
      {
        "src": "/images/byzantine-3.jpg",
        "caption": "St Mark's Basilica"
      },
      {
        "src": "/images/byzantine-4.jpg",
        "caption": "Hosios Loukas"
      },
      {
        "src": "/images/byzantine-5.jpg",
        "caption": "Chora Church"
      },
      {
        "src": "/images/byzantine-6.jpg",
        "caption": "Sant'Apollinare Nuovo"
      },
      {
        "src": "/images/byzantine-7.jpg",
        "caption": "Basilica of Sant'Apollinare in Classe"
      },
      {
        "src": "/images/byzantine-8.jpg",
        "caption": "Hagia Irene"
      }
    ],
    "subgenres": [
      {
        "name": "Paléochrétien",
        "note": "Basiliques à nef charpentée et atrium"
      },
      {
        "name": "Coupole impériale",
        "note": "Grands dômes lumineux à pendentifs"
      },
      {
        "name": "Vénéto-byzantin",
        "note": "Polychromie maritime de marbre et d’or"
      }
    ],
    "moodKeywords": [
      "Céleste",
      "Doré",
      "Mystique",
      "Scintillant"
    ],
    "materials": [
      "Mosaïque d’or",
      "Brique mince",
      "Marbre veiné",
      "Porphyre"
    ],
    "palette": [
      {
        "name": "Or byzantin",
        "hex": "#D4A03E"
      },
      {
        "name": "Bleu impérial",
        "hex": "#28456A"
      },
      {
        "name": "Porphyre",
        "hex": "#6D2E3B"
      },
      {
        "name": "Brique chaude",
        "hex": "#A96144"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Hagia Sophia",
        "location": "Constantinople, Ravenne, Venise & Balkans",
        "year": "330"
      },
      {
        "name": "Basilica of San Vitale",
        "location": "Constantinople, Ravenne, Venise & Balkans",
        "year": "330"
      },
      {
        "name": "St Mark's Basilica",
        "location": "Constantinople, Ravenne, Venise & Balkans",
        "year": "330"
      }
    ],
    "keyFigures": [
      "Anthémius de Tralles",
      "Isidore de Milet"
    ],
    "innovation": "La coupole circulaire sur pendentifs couronnant un plan carré."
  },
  {
    "id": "moorish",
    "index": 10,
    "period": "650 — 1600",
    "shortYear": "650",
    "name": "Islamique & Mauresque",
    "subtitle": "Arcs outrepassés, zellige, stuc et patios d’eau",
    "region": "Al-Andalus, Maroc, Tunisie & Espagne",
    "summary": "Sublimant la géométrie infinie, l’eau et l’ombre, l’art mauresque cisèle le stuc en dentelle, multiplie les arcs bicolores outrepassés et rafraîchit les patios par des bassins miroirs.",
    "accentColor": "#2ea08c",
    "images": [
      {
        "src": "/images/moorish-1.jpg",
        "caption": "Alhambra"
      },
      {
        "src": "/images/moorish-2.jpg",
        "caption": "Mosque–Cathedral of Córdoba"
      },
      {
        "src": "/images/moorish-3.jpg",
        "caption": "Alcázar of Seville"
      },
      {
        "src": "/images/moorish-4.jpg",
        "caption": "Hassan II Mosque"
      },
      {
        "src": "/images/moorish-5.jpg",
        "caption": "Koutoubia Mosque"
      },
      {
        "src": "/images/moorish-6.jpg",
        "caption": "Giralda"
      },
      {
        "src": "/images/moorish-7.jpg",
        "caption": "Ben Youssef Madrasa"
      },
      {
        "src": "/images/moorish-8.jpg",
        "caption": "Great Mosque of Kairouan"
      }
    ],
    "subgenres": [
      {
        "name": "Nasride (Alhambra)",
        "note": "Dentelle de stuc, muqarnas et jardins clos"
      },
      {
        "name": "Califal (Cordoue)",
        "note": "Forêts d’arcs bicolores superposés"
      },
      {
        "name": "Mérinide & Almohade",
        "note": "Minarets élancés et cours en zellige"
      }
    ],
    "moodKeywords": [
      "Cisélé",
      "Aquatique",
      "Géométrique",
      "Lumineux"
    ],
    "materials": [
      "Zellige émaillé",
      "Stuc sculpté",
      "Cèdre ciselé",
      "Marbre blanc"
    ],
    "palette": [
      {
        "name": "Émeraude zellige",
        "hex": "#267C6D"
      },
      {
        "name": "Ocre Grenade",
        "hex": "#C68C63"
      },
      {
        "name": "Bleu Fès",
        "hex": "#244C80"
      },
      {
        "name": "Stuc ivoire",
        "hex": "#EAE1D2"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Alhambra",
        "location": "Al-Andalus, Maroc, Tunisie & Espagne",
        "year": "650"
      },
      {
        "name": "Mosque–Cathedral of Córdoba",
        "location": "Al-Andalus, Maroc, Tunisie & Espagne",
        "year": "650"
      },
      {
        "name": "Alcázar of Seville",
        "location": "Al-Andalus, Maroc, Tunisie & Espagne",
        "year": "650"
      }
    ],
    "keyFigures": [
      "Maîtres nasrides",
      "Artisans zelliges"
    ],
    "innovation": "La voûte alvéolaire (muqarnas) et la maîtrise géométrique des arcs outrepassés."
  },
  {
    "id": "ottoman",
    "index": 11,
    "period": "1300 — 1800",
    "shortYear": "1300",
    "name": "Ottoman & Safavide",
    "subtitle": "Coupoles en cascade, minarets fins et faïence turquoise",
    "region": "Turquie & Iran",
    "summary": "L’architecture ottomane porte la coupole centrale à son apogée grâce à Mimar Sinan, tandis que la Perse safavide revêt ses iwans monumentaux d’un bleu turquoise hypnotique.",
    "accentColor": "#288ca0",
    "images": [
      {
        "src": "/images/ottoman-1.jpg",
        "caption": "Blue Mosque, Istanbul"
      },
      {
        "src": "/images/ottoman-2.jpg",
        "caption": "Süleymaniye Mosque"
      },
      {
        "src": "/images/ottoman-3.jpg",
        "caption": "Topkapı Palace"
      },
      {
        "src": "/images/ottoman-4.jpg",
        "caption": "Selimiye Mosque, Edirne"
      },
      {
        "src": "/images/ottoman-5.jpg",
        "caption": "Nasir al-Mulk Mosque"
      },
      {
        "src": "/images/ottoman-6.jpg",
        "caption": "Sheikh Lotfollah Mosque"
      },
      {
        "src": "/images/ottoman-7.jpg",
        "caption": "Naqsh-e Jahan Square"
      },
      {
        "src": "/images/ottoman-8.jpg",
        "caption": "Dolmabahçe Palace"
      }
    ],
    "subgenres": [
      {
        "name": "Ottoman classique",
        "note": "Dômes en cascade et fins minarets crayons"
      },
      {
        "name": "Safavide (Perse)",
        "note": "Places monumentales et iwans en mosaïque bleue"
      },
      {
        "name": "Mosaïque de lumière",
        "note": "Vitraux polychromes projetant des arcs-en-ciel"
      }
    ],
    "moodKeywords": [
      "Turquoise",
      "Impérial",
      "Coupole",
      "Majestueux"
    ],
    "materials": [
      "Céramique d’Iznik",
      "Faïence turquoise",
      "Calcaire clair",
      "Plomb"
    ],
    "palette": [
      {
        "name": "Turquoise Ispahan",
        "hex": "#22878F"
      },
      {
        "name": "Bleu cobalt",
        "hex": "#1E467A"
      },
      {
        "name": "Plomb Istanbul",
        "hex": "#636D75"
      },
      {
        "name": "Or coupole",
        "hex": "#D8A646"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Blue Mosque, Istanbul",
        "location": "Turquie & Iran",
        "year": "1300"
      },
      {
        "name": "Süleymaniye Mosque",
        "location": "Turquie & Iran",
        "year": "1300"
      },
      {
        "name": "Topkapı Palace",
        "location": "Turquie & Iran",
        "year": "1300"
      }
    ],
    "keyFigures": [
      "Mimar Sinan",
      "Sedefkar Mehmed Agha"
    ],
    "innovation": "Les cascades structurelles de demi-coupoles ouvrant des espaces intérieurs immenses sans piliers."
  },
  {
    "id": "mughal",
    "index": 12,
    "period": "500 — 1750",
    "shortYear": "1526",
    "name": "Moghol & Indien Traditionnel",
    "subtitle": "Marbre incrusté, grès rouge et dômes bulbeux",
    "region": "Inde & Pakistan",
    "summary": "Mariage somptueux des traditions persanes et indiennes : grès rouge sculpté, marbre blanc incrusté de pierres semi-précieuses, pavillons jali ajourés et jardins géométriques chahar bagh.",
    "accentColor": "#cf7468",
    "images": [
      {
        "src": "/images/mughal-1.jpg",
        "caption": "Taj Mahal"
      },
      {
        "src": "/images/mughal-2.jpg",
        "caption": "Red Fort"
      },
      {
        "src": "/images/mughal-3.jpg",
        "caption": "Fatehpur Sikri"
      },
      {
        "src": "/images/mughal-4.jpg",
        "caption": "Humayun's Tomb"
      },
      {
        "src": "/images/mughal-5.jpg",
        "caption": "Hawa Mahal"
      },
      {
        "src": "/images/mughal-6.jpg",
        "caption": "Amber Fort"
      },
      {
        "src": "/images/mughal-7.jpg",
        "caption": "Agra Fort"
      },
      {
        "src": "/images/mughal-8.jpg",
        "caption": "Badshahi Mosque"
      }
    ],
    "subgenres": [
      {
        "name": "Moghol classique",
        "note": "Marbre blanc, coupoles bulbeuses et symétrie parfaite"
      },
      {
        "name": "Rajput",
        "note": "Palais fortifiés, balcons jharokha et façades ciselées"
      },
      {
        "name": "Indo-islamique",
        "note": "Alliance du grès rouge et de l’ornementation hindoue"
      }
    ],
    "moodKeywords": [
      "Symétrique",
      "Précieux",
      "Solennel",
      "Poétique"
    ],
    "materials": [
      "Marbre Makrana",
      "Grès rouge",
      "Pierres semi-précieuses",
      "Stuc"
    ],
    "palette": [
      {
        "name": "Marbre Agra",
        "hex": "#F0EBE2"
      },
      {
        "name": "Grès rouge",
        "hex": "#A94D41"
      },
      {
        "name": "Or palais",
        "hex": "#D4A14B"
      },
      {
        "name": "Vert jardin",
        "hex": "#4C7458"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Taj Mahal",
        "location": "Inde & Pakistan",
        "year": "1526"
      },
      {
        "name": "Red Fort",
        "location": "Inde & Pakistan",
        "year": "1526"
      },
      {
        "name": "Fatehpur Sikri",
        "location": "Inde & Pakistan",
        "year": "1526"
      }
    ],
    "keyFigures": [
      "Ustad Ahmad Lahauri",
      "Shah Jahan"
    ],
    "innovation": "Le double dôme bulbeux et l’incrustation pietra dura sur marbre blanc."
  },
  {
    "id": "chinese",
    "index": 13,
    "period": "-200 — 1912",
    "shortYear": "Chine",
    "name": "Chinois Impérial",
    "subtitle": "Cours axiales, toits dorés et consoles dougong",
    "region": "Chine & Tibet",
    "summary": "Fondé sur la symétrie axiale, le feng shui et la hiérarchie des couleurs, le style impérial chinois articule bois laqué vermillon, toits de tuiles jaunes vernissées et charpentes parasismiques sans clou.",
    "accentColor": "#c94f4f",
    "images": [
      {
        "src": "/images/chinese-1.jpg",
        "caption": "Forbidden City"
      },
      {
        "src": "/images/chinese-2.jpg",
        "caption": "Temple of Heaven"
      },
      {
        "src": "/images/chinese-3.jpg",
        "caption": "Summer Palace"
      },
      {
        "src": "/images/chinese-4.jpg",
        "caption": "Potala Palace"
      },
      {
        "src": "/images/chinese-5.jpg",
        "caption": "Fujian tulou"
      },
      {
        "src": "/images/chinese-6.jpg",
        "caption": "Pingyao"
      },
      {
        "src": "/images/chinese-7.jpg",
        "caption": "Yungang Grottoes"
      },
      {
        "src": "/images/chinese-8.jpg",
        "caption": "Great Wall of China"
      }
    ],
    "subgenres": [
      {
        "name": "Palatial impérial",
        "note": "Cours successives sur axe nord-sud et toits jaunes"
      },
      {
        "name": "Tulou du Fujian",
        "note": "Forteresses familiales circulaires en terre battue"
      },
      {
        "name": "Tibétain (Dzong)",
        "note": "Murs inclinés blancs et bandeaux ocre monumentaux"
      }
    ],
    "moodKeywords": [
      "Axial",
      "Vermillon",
      "Impérial",
      "Harmonieux"
    ],
    "materials": [
      "Bois laqué",
      "Tuile vernissée",
      "Marbre blanc",
      "Pisé tulou"
    ],
    "palette": [
      {
        "name": "Vermillon",
        "hex": "#B8372E"
      },
      {
        "name": "Or impérial",
        "hex": "#D9A638"
      },
      {
        "name": "Gris tuile",
        "hex": "#586068"
      },
      {
        "name": "Jade",
        "hex": "#4D806B"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Forbidden City",
        "location": "Chine & Tibet",
        "year": "Chine"
      },
      {
        "name": "Temple of Heaven",
        "location": "Chine & Tibet",
        "year": "Chine"
      },
      {
        "name": "Summer Palace",
        "location": "Chine & Tibet",
        "year": "Chine"
      }
    ],
    "keyFigures": [
      "Kuai Xiang",
      "Maîtres charpentiers impériaux"
    ],
    "innovation": "Le système d’emboîtement bois dougong absorbant les séismes sans clous métalliques."
  },
  {
    "id": "japanese",
    "index": 14,
    "period": "600 — 1868",
    "shortYear": "Japon",
    "name": "Japonais Traditionnel",
    "subtitle": "Pavillons zen, tatamis, bois hinoki et shoji",
    "region": "Japon",
    "summary": "Éloge de la légèreté, de l’impermanence et du rapport au jardin : charpentes raffinées en cyprès, cloisons coulissantes translucides en papier washi, vérandas engawa et grands toits courbes protecteurs.",
    "accentColor": "#a67b56",
    "images": [
      {
        "src": "/images/japanese-1.jpg",
        "caption": "Kinkaku-ji"
      },
      {
        "src": "/images/japanese-2.jpg",
        "caption": "Himeji Castle"
      },
      {
        "src": "/images/japanese-3.jpg",
        "caption": "Kiyomizu-dera"
      },
      {
        "src": "/images/japanese-4.jpg",
        "caption": "Fushimi Inari-taisha"
      },
      {
        "src": "/images/japanese-5.jpg",
        "caption": "Ginkaku-ji"
      },
      {
        "src": "/images/japanese-6.jpg",
        "caption": "Tōdai-ji"
      },
      {
        "src": "/images/japanese-7.jpg",
        "caption": "Itsukushima Shrine"
      },
      {
        "src": "/images/japanese-8.jpg",
        "caption": "Byōdō-in"
      }
    ],
    "subgenres": [
      {
        "name": "Shinden & Sukiya",
        "note": "Pavillons légers sur pilotis et maisons de thé"
      },
      {
        "name": "Château féodal",
        "note": "Donjons blancs à pignons superposés sur socle pierre"
      },
      {
        "name": "Minka rural",
        "note": "Grandes fermes au toit de chaume abrupt"
      }
    ],
    "moodKeywords": [
      "Zen",
      "Aérien",
      "Minimal",
      "Organique"
    ],
    "materials": [
      "Cyprès hinoki",
      "Papier washi",
      "Bambou",
      "Tatami"
    ],
    "palette": [
      {
        "name": "Bois hinoki",
        "hex": "#C6A177"
      },
      {
        "name": "Vermillon torii",
        "hex": "#C14231"
      },
      {
        "name": "Mousse Kyoto",
        "hex": "#566E4C"
      },
      {
        "name": "Papier shoji",
        "hex": "#ECE7DC"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Kinkaku-ji",
        "location": "Japon",
        "year": "Japon"
      },
      {
        "name": "Himeji Castle",
        "location": "Japon",
        "year": "Japon"
      },
      {
        "name": "Kiyomizu-dera",
        "location": "Japon",
        "year": "Japon"
      }
    ],
    "keyFigures": [
      "Charpentiers miyadaiku",
      "Sen no Rikyū"
    ],
    "innovation": "La modularité spatiale (tatami/ken) et l’effacement fluide entre intérieur et jardin."
  },
  {
    "id": "khmer",
    "index": 15,
    "period": "800 — 1500",
    "shortYear": "800",
    "name": "Khmer & Asie du Sud-Est",
    "subtitle": "Temples-montagnes, grès sculpté et palais coréens",
    "region": "Cambodge, Birmanie & Corée",
    "summary": "Des gigantesques temples-montagnes khmers envahis par les racines aux palais coréens dancheong peints de couleurs vives, l’architecture célèbre le lien cosmique entre ciel, eau et jungle.",
    "accentColor": "#9e8554",
    "images": [
      {
        "src": "/images/khmer-1.jpg",
        "caption": "Angkor Wat"
      },
      {
        "src": "/images/khmer-2.jpg",
        "caption": "Bayon"
      },
      {
        "src": "/images/khmer-3.jpg",
        "caption": "Ta Prohm"
      },
      {
        "src": "/images/khmer-4.jpg",
        "caption": "Banteay Srei"
      },
      {
        "src": "/images/khmer-5.jpg",
        "caption": "Gyeongbokgung"
      },
      {
        "src": "/images/khmer-6.jpg",
        "caption": "Changdeokgung"
      },
      {
        "src": "/images/khmer-7.jpg",
        "caption": "Bulguksa"
      },
      {
        "src": "/images/khmer-8.jpg",
        "caption": "Bagan"
      }
    ],
    "subgenres": [
      {
        "name": "Temple-montagne khmer",
        "note": "Tours en lotus symbolisant le mont Meru"
      },
      {
        "name": "Stupa birman",
        "note": "Cloches de brique et d’or ponctuant la plaine"
      },
      {
        "name": "Hanok & Palais coréen",
        "note": "Peintures dancheong et chauffage par le sol ondol"
      }
    ],
    "moodKeywords": [
      "Sacré",
      "Sculpté",
      "Mystérieux",
      "Végétal"
    ],
    "materials": [
      "Grès gris",
      "Latérite",
      "Bois peint",
      "Tuile céladon"
    ],
    "palette": [
      {
        "name": "Grès Angkor",
        "hex": "#8F846E"
      },
      {
        "name": "Jungle",
        "hex": "#416343"
      },
      {
        "name": "Terre Bagan",
        "hex": "#B56343"
      },
      {
        "name": "Céladon",
        "hex": "#6A948A"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Angkor Wat",
        "location": "Cambodge, Birmanie & Corée",
        "year": "800"
      },
      {
        "name": "Bayon",
        "location": "Cambodge, Birmanie & Corée",
        "year": "800"
      },
      {
        "name": "Ta Prohm",
        "location": "Cambodge, Birmanie & Corée",
        "year": "800"
      }
    ],
    "keyFigures": [
      "Suryavarman II",
      "Jayavarman VII"
    ],
    "innovation": "La composition hydraulique géante (barays) entourant des pyramides de grès sculpté."
  },
  {
    "id": "precolumbian",
    "index": 16,
    "period": "-1200 — 1532",
    "shortYear": "Amér.",
    "name": "Maya, Aztèque & Inca",
    "subtitle": "Pyramides à degrés et maçonnerie cyclopéenne",
    "region": "Mexique, Guatemala & Pérou",
    "summary": "Architectures astronomiques d’une précision remarquable : pyramides mayas orientées sur les équinoxes, larges avenues cérémonielles et murs incas en blocs polygonaux ajustés sans mortier.",
    "accentColor": "#b57b4a",
    "images": [
      {
        "src": "/images/precolumbian-1.jpg",
        "caption": "Chichen Itza"
      },
      {
        "src": "/images/precolumbian-2.jpg",
        "caption": "Machu Picchu"
      },
      {
        "src": "/images/precolumbian-3.jpg",
        "caption": "Teotihuacan"
      },
      {
        "src": "/images/precolumbian-4.jpg",
        "caption": "Tikal"
      },
      {
        "src": "/images/precolumbian-5.jpg",
        "caption": "Palenque"
      },
      {
        "src": "/images/precolumbian-6.jpg",
        "caption": "Uxmal"
      },
      {
        "src": "/images/precolumbian-7.jpg",
        "caption": "Saksaywaman"
      },
      {
        "src": "/images/precolumbian-8.jpg",
        "caption": "Monte Albán"
      }
    ],
    "subgenres": [
      {
        "name": "Maya (Petén & Puuc)",
        "note": "Pyramides escarpées et faîtes sculptés"
      },
      {
        "name": "Teotihuacán",
        "note": "Grands ensembles géométriques talud-tablero"
      },
      {
        "name": "Inca cyclopéen",
        "note": "Blocs polygonaux ajustés au millimètre sans liant"
      }
    ],
    "moodKeywords": [
      "Tellurique",
      "Astronomique",
      "Cyclopéen",
      "Sacré"
    ],
    "materials": [
      "Calcaire maya",
      "Andésite taillée",
      "Obsidienne",
      "Stuc"
    ],
    "palette": [
      {
        "name": "Pierre Maya",
        "hex": "#C0B49B"
      },
      {
        "name": "Andésite",
        "hex": "#6D6B67"
      },
      {
        "name": "Vert forêt",
        "hex": "#3E6346"
      },
      {
        "name": "Ocre soleil",
        "hex": "#D49E48"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Chichen Itza",
        "location": "Mexique, Guatemala & Pérou",
        "year": "Amér."
      },
      {
        "name": "Machu Picchu",
        "location": "Mexique, Guatemala & Pérou",
        "year": "Amér."
      },
      {
        "name": "Teotihuacan",
        "location": "Mexique, Guatemala & Pérou",
        "year": "Amér."
      }
    ],
    "keyFigures": [
      "Architectes mayas",
      "Ingénieurs incas"
    ],
    "innovation": "La maçonnerie polygonale inca parasismique et les systèmes talud-tablero."
  },
  {
    "id": "romanesque",
    "index": 17,
    "period": "1000 — 1200",
    "shortYear": "1000",
    "name": "Roman",
    "subtitle": "Arcs en plein cintre, voûtes en berceau et force",
    "region": "Europe occidentale",
    "summary": "Églises fortifiées et abbayes sereines jalonnant les chemins de pèlerinage : murs épais, arcs en plein cintre, chapiteaux historiés et voûtes de pierre protègent un espace recueilli.",
    "accentColor": "#a68c70",
    "images": [
      {
        "src": "/images/romanesque-1.jpg",
        "caption": "Speyer Cathedral"
      },
      {
        "src": "/images/romanesque-2.jpg",
        "caption": "Vézelay Abbey"
      },
      {
        "src": "/images/romanesque-3.jpg",
        "caption": "Durham Cathedral"
      },
      {
        "src": "/images/romanesque-4.jpg",
        "caption": "Pisa Cathedral"
      },
      {
        "src": "/images/romanesque-5.jpg",
        "caption": "Basilica of Saint-Sernin, Toulouse"
      },
      {
        "src": "/images/romanesque-6.jpg",
        "caption": "Worms Cathedral"
      },
      {
        "src": "/images/romanesque-7.jpg",
        "caption": "Cathedral of Santiago de Compostela"
      },
      {
        "src": "/images/romanesque-8.jpg",
        "caption": "Fontenay Abbey"
      }
    ],
    "subgenres": [
      {
        "name": "Roman normand",
        "note": "Nefs rythmées et façades à tours jumelles"
      },
      {
        "name": "Roman pisan",
        "note": "Superposition d’arcades aveugles en marbre clair"
      },
      {
        "name": "Cistercien",
        "note": "Épure géométrique sans ornement superflu"
      }
    ],
    "moodKeywords": [
      "Massif",
      "Recueilli",
      "Solide",
      "Sacré"
    ],
    "materials": [
      "Pierre de taille",
      "Brique romane",
      "Tuf",
      "Marbre bichrome"
    ],
    "palette": [
      {
        "name": "Pierre romane",
        "hex": "#C2B198"
      },
      {
        "name": "Brique rose",
        "hex": "#A85C46"
      },
      {
        "name": "Ombre cloître",
        "hex": "#4B453F"
      },
      {
        "name": "Marbre Pise",
        "hex": "#E6E1D6"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Speyer Cathedral",
        "location": "Europe occidentale",
        "year": "1000"
      },
      {
        "name": "Vézelay Abbey",
        "location": "Europe occidentale",
        "year": "1000"
      },
      {
        "name": "Durham Cathedral",
        "location": "Europe occidentale",
        "year": "1000"
      }
    ],
    "keyFigures": [
      "Bernard de Clairvaux",
      "Maîtres bénédictins"
    ],
    "innovation": "La généralisation de la voûte en berceau de pierre remplaçant le bois inflammable."
  },
  {
    "id": "gothic",
    "index": 18,
    "period": "1140 — 1550",
    "shortYear": "1140",
    "name": "Gothique",
    "subtitle": "Ogives, arcs-boutants et dentelle de vitraux",
    "region": "France, Europe du Nord & Italie",
    "summary": "Ascension verticale vers la lumière : l’arc brisé, la croisée d’ogives et l’arc-boutant déportent les poussées pour remplacer les murs porteurs par d’immenses verrières colorées.",
    "accentColor": "#7b93c9",
    "images": [
      {
        "src": "/images/gothic-1.jpg",
        "caption": "Chartres Cathedral"
      },
      {
        "src": "/images/gothic-2.jpg",
        "caption": "Sainte-Chapelle"
      },
      {
        "src": "/images/gothic-3.jpg",
        "caption": "Notre-Dame de Paris"
      },
      {
        "src": "/images/gothic-4.jpg",
        "caption": "Milan Cathedral"
      },
      {
        "src": "/images/gothic-5.jpg",
        "caption": "Mont-Saint-Michel"
      },
      {
        "src": "/images/gothic-6.jpg",
        "caption": "Reims Cathedral"
      },
      {
        "src": "/images/gothic-7.jpg",
        "caption": "Cologne Cathedral"
      },
      {
        "src": "/images/gothic-8.jpg",
        "caption": "Amiens Cathedral"
      }
    ],
    "subgenres": [
      {
        "name": "Gothique rayonnant",
        "note": "Rosaces géantes et élégance maximale des meneaux"
      },
      {
        "name": "Gothique flamboyant",
        "note": "Tracés courbes en flammes et ornementation virtuose"
      },
      {
        "name": "Gothique de brique",
        "note": "Pignons à gradins du nord de l’Europe"
      }
    ],
    "moodKeywords": [
      "Aérien",
      "Mystique",
      "Vertical",
      "Diaphane"
    ],
    "materials": [
      "Calcaire fin",
      "Vitrail au plomb",
      "Ardoise",
      "Chêne massif"
    ],
    "palette": [
      {
        "name": "Bleu Chartres",
        "hex": "#385A99"
      },
      {
        "name": "Rubis vitrail",
        "hex": "#8E2B3A"
      },
      {
        "name": "Pierre blonde",
        "hex": "#CFC6B4"
      },
      {
        "name": "Ardoise",
        "hex": "#2B313C"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Chartres Cathedral",
        "location": "France, Europe du Nord & Italie",
        "year": "1140"
      },
      {
        "name": "Sainte-Chapelle",
        "location": "France, Europe du Nord & Italie",
        "year": "1140"
      },
      {
        "name": "Notre-Dame de Paris",
        "location": "France, Europe du Nord & Italie",
        "year": "1140"
      }
    ],
    "keyFigures": [
      "Abbé Suger",
      "Pierre de Montreuil",
      "Villard de Honnecourt"
    ],
    "innovation": "L’ossature squelettique gothique transformant la façade en paroi de verre."
  },
  {
    "id": "renaissance-it",
    "index": 19,
    "period": "1400 — 1600",
    "shortYear": "1400",
    "name": "Renaissance Italienne",
    "subtitle": "Perspective, dômes de brique et villas palladiennes",
    "region": "Florence, Rome, Venise & Vicence",
    "summary": "L’humanisme redécouvre les proportions antiques et théorise la perspective linéaire. Des palais florentins en pietra serena au dôme de Florence et aux villas symétriques de Palladio.",
    "accentColor": "#c97c5d",
    "images": [
      {
        "src": "/images/renaissance-it-1.jpg",
        "caption": "Florence Cathedral"
      },
      {
        "src": "/images/renaissance-it-2.jpg",
        "caption": "Villa Capra \"La Rotonda\""
      },
      {
        "src": "/images/renaissance-it-3.jpg",
        "caption": "St. Peter's Basilica"
      },
      {
        "src": "/images/renaissance-it-4.jpg",
        "caption": "Palazzo Farnese"
      },
      {
        "src": "/images/renaissance-it-5.jpg",
        "caption": "San Giorgio Maggiore"
      },
      {
        "src": "/images/renaissance-it-6.jpg",
        "caption": "Palazzo Vecchio"
      },
      {
        "src": "/images/renaissance-it-7.jpg",
        "caption": "Piazza del Campidoglio"
      },
      {
        "src": "/images/renaissance-it-8.jpg",
        "caption": "Teatro Olimpico"
      }
    ],
    "subgenres": [
      {
        "name": "Quattrocento",
        "note": "Clarté florentine et arcs en plein cintre purs"
      },
      {
        "name": "Palladianisme",
        "note": "Villas symétriques à fronton de temple antique"
      },
      {
        "name": "Maniérisme",
        "note": "Jeux subtils de tension et d’échelle classique"
      }
    ],
    "moodKeywords": [
      "Humaniste",
      "Équilibré",
      "Serein",
      "Géométrique"
    ],
    "materials": [
      "Terre cuite",
      "Pietra serena",
      "Travertin",
      "Marbre polychrome"
    ],
    "palette": [
      {
        "name": "Terre Sienne",
        "hex": "#B96B49"
      },
      {
        "name": "Pietra serena",
        "hex": "#6B7278"
      },
      {
        "name": "Travertin",
        "hex": "#E3DACB"
      },
      {
        "name": "Cyprès",
        "hex": "#526148"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Florence Cathedral",
        "location": "Florence, Rome, Venise & Vicence",
        "year": "1400"
      },
      {
        "name": "Villa Capra \"La Rotonda\"",
        "location": "Florence, Rome, Venise & Vicence",
        "year": "1400"
      },
      {
        "name": "St. Peter's Basilica",
        "location": "Florence, Rome, Venise & Vicence",
        "year": "1400"
      }
    ],
    "keyFigures": [
      "Filippo Brunelleschi",
      "Andrea Palladio",
      "Michel-Ange"
    ],
    "innovation": "La coupole octogonale à double coque sans cintre de bois de Brunelleschi."
  },
  {
    "id": "renaissance-fr",
    "index": 20,
    "period": "1485 — 1620",
    "shortYear": "1500",
    "name": "Renaissance Française & Tudor",
    "subtitle": "Châteaux de la Loire, ardoises et colombages",
    "region": "France (Val de Loire) & Angleterre",
    "summary": "Alliance entre les silhouettes médiévales escarpées (tourelles, hautes cheminées, toits d’ardoise) et l’ornementation italienne raffinée des pilastres, loggias et jardins géométriques.",
    "accentColor": "#b5906a",
    "images": [
      {
        "src": "/images/renaissance-fr-1.jpg",
        "caption": "Château de Chambord"
      },
      {
        "src": "/images/renaissance-fr-2.jpg",
        "caption": "Château de Chenonceau"
      },
      {
        "src": "/images/renaissance-fr-3.jpg",
        "caption": "Château de Fontainebleau"
      },
      {
        "src": "/images/renaissance-fr-4.jpg",
        "caption": "Château de Blois"
      },
      {
        "src": "/images/renaissance-fr-5.jpg",
        "caption": "Château de Villandry"
      },
      {
        "src": "/images/renaissance-fr-6.jpg",
        "caption": "Château d'Azay-le-Rideau"
      },
      {
        "src": "/images/renaissance-fr-7.jpg",
        "caption": "Hampton Court Palace"
      },
      {
        "src": "/images/renaissance-fr-8.jpg",
        "caption": "Hardwick Hall"
      }
    ],
    "subgenres": [
      {
        "name": "Style François Ier",
        "note": "Lucarnes sculptées et toits escarpés sur la Loire"
      },
      {
        "name": "Style Tudor",
        "note": "Brique rouge, fenêtres à meneaux et cheminées ornées"
      },
      {
        "name": "Élisabéthain",
        "note": "Grandes galeries vitrées (Hardwick Hall)"
      }
    ],
    "moodKeywords": [
      "Royal",
      "Romantique",
      "Symétrique",
      "Sculpté"
    ],
    "materials": [
      "Tuffeau blanc",
      "Ardoise bleue",
      "Brique Tudor",
      "Chêne"
    ],
    "palette": [
      {
        "name": "Tuffeau Loire",
        "hex": "#E6DFD1"
      },
      {
        "name": "Ardoise Angers",
        "hex": "#3F4B5C"
      },
      {
        "name": "Brique Tudor",
        "hex": "#944B3A"
      },
      {
        "name": "Vert buis",
        "hex": "#4B6348"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Château de Chambord",
        "location": "France (Val de Loire) & Angleterre",
        "year": "1500"
      },
      {
        "name": "Château de Chenonceau",
        "location": "France (Val de Loire) & Angleterre",
        "year": "1500"
      },
      {
        "name": "Château de Fontainebleau",
        "location": "France (Val de Loire) & Angleterre",
        "year": "1500"
      }
    ],
    "keyFigures": [
      "Philibert Delorme",
      "Léonard de Vinci (influence)",
      "Robert Smythson"
    ],
    "innovation": "L’escalier monumental à double révolution et l’intégration du château au jardin d’agrément."
  },
  {
    "id": "baroque",
    "index": 21,
    "period": "1600 — 1750",
    "shortYear": "1600",
    "name": "Baroque",
    "subtitle": "Théâtralité courbe, clair-obscur et grandeur",
    "region": "Rome, France & Autriche",
    "summary": "Architecture totale où façades ondulantes, colonnades elliptiques, fontaines monumentales et voûtes peintes en trompe-l’œil composent une scénographie spectaculaire.",
    "accentColor": "#d6b47c",
    "images": [
      {
        "src": "/images/baroque-1.jpg",
        "caption": "Palace of Versailles"
      },
      {
        "src": "/images/baroque-2.jpg",
        "caption": "St. Peter's Square"
      },
      {
        "src": "/images/baroque-3.jpg",
        "caption": "Trevi Fountain"
      },
      {
        "src": "/images/baroque-4.jpg",
        "caption": "Schönbrunn Palace"
      },
      {
        "src": "/images/baroque-5.jpg",
        "caption": "Belvedere, Vienna"
      },
      {
        "src": "/images/baroque-6.jpg",
        "caption": "Sant'Ivo alla Sapienza"
      },
      {
        "src": "/images/baroque-7.jpg",
        "caption": "San Carlo alle Quattro Fontane"
      },
      {
        "src": "/images/baroque-8.jpg",
        "caption": "Vaux-le-Vicomte"
      }
    ],
    "subgenres": [
      {
        "name": "Baroque romain",
        "note": "Clair-obscur théâtral et courbes elliptiques"
      },
      {
        "name": "Classicisme Louis XIV",
        "note": "Solennité horizontale et grands parterres"
      },
      {
        "name": "Baroque autrichien",
        "note": "Palais impériaux ocre jaune et jardins en terrasse"
      }
    ],
    "moodKeywords": [
      "Théâtral",
      "Dynamique",
      "Fastueux",
      "Sculptural"
    ],
    "materials": [
      "Marbre veiné",
      "Travertin",
      "Bronze doré",
      "Stuc peint"
    ],
    "palette": [
      {
        "name": "Or patiné",
        "hex": "#C6A363"
      },
      {
        "name": "Marbre royal",
        "hex": "#7A2E35"
      },
      {
        "name": "Pierre Versailles",
        "hex": "#DED5C1"
      },
      {
        "name": "Bronze",
        "hex": "#5A4A38"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Palace of Versailles",
        "location": "Rome, France & Autriche",
        "year": "1600"
      },
      {
        "name": "St. Peter's Square",
        "location": "Rome, France & Autriche",
        "year": "1600"
      },
      {
        "name": "Trevi Fountain",
        "location": "Rome, France & Autriche",
        "year": "1600"
      }
    ],
    "keyFigures": [
      "Le Bernin",
      "Francesco Borromini",
      "Louis Le Vau"
    ],
    "innovation": "Les plans elliptiques et façades concaves-convexes créant un espace urbain dynamique."
  },
  {
    "id": "rococo",
    "index": 22,
    "period": "1715 — 1780",
    "shortYear": "1725",
    "name": "Rococo",
    "subtitle": "Coquilles dorées, stucs pastel et légèreté",
    "region": "Allemagne, Autriche, Russie & France",
    "summary": "Épanouissement intime et aérien du baroque tardif : courbes asymétriques en volutes végétales, stucs blancs et ors délicats, couleurs pastel et lumière omniprésente.",
    "accentColor": "#d8b29b",
    "images": [
      {
        "src": "/images/rococo-1.jpg",
        "caption": "Würzburg Residence"
      },
      {
        "src": "/images/rococo-2.jpg",
        "caption": "Zwinger (Dresden)"
      },
      {
        "src": "/images/rococo-3.jpg",
        "caption": "Catherine Palace"
      },
      {
        "src": "/images/rococo-4.jpg",
        "caption": "Nymphenburg Palace"
      },
      {
        "src": "/images/rococo-5.jpg",
        "caption": "Sanssouci"
      },
      {
        "src": "/images/rococo-6.jpg",
        "caption": "Wieskirche"
      },
      {
        "src": "/images/rococo-7.jpg",
        "caption": "Vierzehnheiligen"
      },
      {
        "src": "/images/rococo-8.jpg",
        "caption": "Charlottenburg Palace"
      }
    ],
    "subgenres": [
      {
        "name": "Rocaille (Louis XV)",
        "note": "Boiseries délicates, courbes en S et C"
      },
      {
        "name": "Rococo bavarois",
        "note": "Églises lumineuses en stuc blanc et fresques célestes"
      },
      {
        "name": "Baroque élisabéthain russe",
        "note": "Façades turquoise/or monumentales (Rastrelli)"
      }
    ],
    "moodKeywords": [
      "Pastel",
      "Léger",
      "Doré",
      "Asymétrique"
    ],
    "materials": [
      "Stuc pastel",
      "Feuille d’or",
      "Miroirs",
      "Porcelaine"
    ],
    "palette": [
      {
        "name": "Rose poudré",
        "hex": "#DFB6B0"
      },
      {
        "name": "Bleu Catherine",
        "hex": "#7BA9B8"
      },
      {
        "name": "Or rocaille",
        "hex": "#D8B25D"
      },
      {
        "name": "Blanc stuc",
        "hex": "#F3EFE8"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Würzburg Residence",
        "location": "Allemagne, Autriche, Russie & France",
        "year": "1725"
      },
      {
        "name": "Zwinger (Dresden)",
        "location": "Allemagne, Autriche, Russie & France",
        "year": "1725"
      },
      {
        "name": "Catherine Palace",
        "location": "Allemagne, Autriche, Russie & France",
        "year": "1725"
      }
    ],
    "keyFigures": [
      "Balthasar Neumann",
      "François de Cuvilliés",
      "Bartolomeo Rastrelli"
    ],
    "innovation": "La dissolution des arêtes structurelles par les stucs sculptés continus et les miroirs."
  },
  {
    "id": "colonial-es",
    "index": 23,
    "period": "1550 — 1850",
    "shortYear": "1580",
    "name": "Colonial Espagnol & Mission",
    "subtitle": "Patios à arcades, façades pastel et clochers",
    "region": "Cuba, Mexique, Colombie, Guatemala & Californie",
    "summary": "Synthèse solaire entre architecture ibérique, patios mauresques et savoir-faire amérindiens : murs épais chaulés, couleurs chaudes, tuiles canal et places d’armes bordées d’arcades.",
    "accentColor": "#d87d56",
    "images": [
      {
        "src": "/images/colonial-es-1.jpg",
        "caption": "Old Havana"
      },
      {
        "src": "/images/colonial-es-2.jpg",
        "caption": "Cartagena, Colombia"
      },
      {
        "src": "/images/colonial-es-3.jpg",
        "caption": "Mission San Carlos Borromeo de Carmelo"
      },
      {
        "src": "/images/colonial-es-4.jpg",
        "caption": "San Miguel de Allende"
      },
      {
        "src": "/images/colonial-es-5.jpg",
        "caption": "Antigua Guatemala"
      },
      {
        "src": "/images/colonial-es-6.jpg",
        "caption": "Oaxaca City"
      },
      {
        "src": "/images/colonial-es-7.jpg",
        "caption": "Zócalo"
      },
      {
        "src": "/images/colonial-es-8.jpg",
        "caption": "Potosí"
      }
    ],
    "subgenres": [
      {
        "name": "Mission californienne",
        "note": "Clochers-murs blancs, arcades sobres et tuiles rondes"
      },
      {
        "name": "Baroque mexicain (Churrigueresque)",
        "note": "Portails ciselés et coupoles en faïence talavera"
      },
      {
        "name": "Caribéen espagnol",
        "note": "Façades multicolores et balcons de bois"
      }
    ],
    "moodKeywords": [
      "Pastel",
      "Solaire",
      "Arcade",
      "Chaleureux"
    ],
    "materials": [
      "Enduit pastel",
      "Tuile canal",
      "Bois sombre",
      "Pierre corallienne"
    ],
    "palette": [
      {
        "name": "Corail Havane",
        "hex": "#D26E5A"
      },
      {
        "name": "Jaune ocre",
        "hex": "#E0AA4E"
      },
      {
        "name": "Bleu caraïbe",
        "hex": "#4C8FA6"
      },
      {
        "name": "Blanc chaux",
        "hex": "#F2ECE0"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Old Havana",
        "location": "Cuba, Mexique, Colombie, Guatemala & Californie",
        "year": "1580"
      },
      {
        "name": "Cartagena, Colombia",
        "location": "Cuba, Mexique, Colombie, Guatemala & Californie",
        "year": "1580"
      },
      {
        "name": "Mission San Carlos Borromeo de Carmelo",
        "location": "Cuba, Mexique, Colombie, Guatemala & Californie",
        "year": "1580"
      }
    ],
    "keyFigures": [
      "Maîtres bâtisseurs hispano-américains"
    ],
    "innovation": "Le plan en damier (Leyes de Indias) organisé autour d’une plaza mayor et de patios frais."
  },
  {
    "id": "colonial-fr",
    "index": 24,
    "period": "1650 — 1900",
    "shortYear": "1680",
    "name": "Colonial Français & Créole",
    "subtitle": "Galeries en fer forgé, vérandas et persiennes",
    "region": "Louisiane, Québec, Antilles, Vietnam & Sénégal",
    "summary": "Des balcons ouvragés du Quartier Français aux villas ocre jaune d’Hanoï et aux galeries ventilées de Saint-Louis, le style créole marie rigueur française et adaptation climatique tropicale.",
    "accentColor": "#c28b59",
    "images": [
      {
        "src": "/images/colonial-fr-1.jpg",
        "caption": "French Quarter"
      },
      {
        "src": "/images/colonial-fr-2.jpg",
        "caption": "Old Quebec"
      },
      {
        "src": "/images/colonial-fr-3.jpg",
        "caption": "Saint-Louis, Senegal"
      },
      {
        "src": "/images/colonial-fr-4.jpg",
        "caption": "Pondicherry"
      },
      {
        "src": "/images/colonial-fr-5.jpg",
        "caption": "Hanoi Opera House"
      },
      {
        "src": "/images/colonial-fr-6.jpg",
        "caption": "Fort-de-France"
      },
      {
        "src": "/images/colonial-fr-7.jpg",
        "caption": "Saint-Denis, Réunion"
      },
      {
        "src": "/images/colonial-fr-8.jpg",
        "caption": "Place Royale, Quebec City"
      }
    ],
    "subgenres": [
      {
        "name": "Créole louisianais & antillais",
        "note": "Balcons en fonte ajourée et jalousies"
      },
      {
        "name": "Indochinois",
        "note": "Murs ocre jaune, volets verts et toits ventilés"
      },
      {
        "name": "Nouvelle-France (Québec)",
        "note": "Pierre grise, toits pentus en tôle pincée"
      }
    ],
    "moodKeywords": [
      "Créole",
      "Tropical",
      "Ventilé",
      "Métissé"
    ],
    "materials": [
      "Fer forgé",
      "Bois exotique",
      "Enduit ocre",
      "Persiennes bois"
    ],
    "palette": [
      {
        "name": "Ocre Hanoï",
        "hex": "#DAA348"
      },
      {
        "name": "Vert jalousie",
        "hex": "#37614F"
      },
      {
        "name": "Fer noir",
        "hex": "#28292E"
      },
      {
        "name": "Crème",
        "hex": "#EDE6D8"
      }
    ],
    "iconicBuildings": [
      {
        "name": "French Quarter",
        "location": "Louisiane, Québec, Antilles, Vietnam & Sénégal",
        "year": "1680"
      },
      {
        "name": "Old Quebec",
        "location": "Louisiane, Québec, Antilles, Vietnam & Sénégal",
        "year": "1680"
      },
      {
        "name": "Saint-Louis, Senegal",
        "location": "Louisiane, Québec, Antilles, Vietnam & Sénégal",
        "year": "1680"
      }
    ],
    "keyFigures": [
      "Artisans créoles",
      "Ernest Hébrard"
    ],
    "innovation": "La double véranda périphérique à persiennes orientables assurant la ventilation naturelle."
  },
  {
    "id": "georgian",
    "index": 25,
    "period": "1714 — 1840",
    "shortYear": "1740",
    "name": "Géorgien, Fédéral & Cape Dutch",
    "subtitle": "Symétrie en brique rouge et pignons blancs",
    "region": "Royaume-Uni, États-Unis & Afrique du Sud",
    "summary": "Élégance rationnelle dérivée de Palladio : façades en brique rouge parfaitement symétriques, fenêtres à guillotine blanches, et déclinaisons locales comme les pignons sinueux Cape Dutch.",
    "accentColor": "#a66552",
    "images": [
      {
        "src": "/images/georgian-1.jpg",
        "caption": "Independence Hall"
      },
      {
        "src": "/images/georgian-2.jpg",
        "caption": "Monticello"
      },
      {
        "src": "/images/georgian-3.jpg",
        "caption": "Groot Constantia"
      },
      {
        "src": "/images/georgian-4.jpg",
        "caption": "Royal Crescent"
      },
      {
        "src": "/images/georgian-5.jpg",
        "caption": "The Circus, Bath"
      },
      {
        "src": "/images/georgian-6.jpg",
        "caption": "Williamsburg, Virginia"
      },
      {
        "src": "/images/georgian-7.jpg",
        "caption": "Mount Vernon"
      },
      {
        "src": "/images/georgian-8.jpg",
        "caption": "Beacon Hill, Boston"
      }
    ],
    "subgenres": [
      {
        "name": "Géorgien & Régence",
        "note": "Croissants urbains en pierre blonde (Bath)"
      },
      {
        "name": "Fédéral américain",
        "note": "Finesse néoclassique, portiques à fronton (Monticello)"
      },
      {
        "name": "Cape Dutch",
        "note": "Pignons baroques blanchis sous toit de chaume"
      }
    ],
    "moodKeywords": [
      "Symétrique",
      "Raffiné",
      "Classique",
      "Sobre"
    ],
    "materials": [
      "Brique rouge",
      "Boiserie blanche",
      "Pierre de Bath",
      "Chaume"
    ],
    "palette": [
      {
        "name": "Brique géorgienne",
        "hex": "#9E4D3E"
      },
      {
        "name": "Blanc menuiserie",
        "hex": "#F2EFE8"
      },
      {
        "name": "Pierre Bath",
        "hex": "#D8C9A8"
      },
      {
        "name": "Vert anglais",
        "hex": "#354F42"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Independence Hall",
        "location": "Royaume-Uni, États-Unis & Afrique du Sud",
        "year": "1740"
      },
      {
        "name": "Monticello",
        "location": "Royaume-Uni, États-Unis & Afrique du Sud",
        "year": "1740"
      },
      {
        "name": "Groot Constantia",
        "location": "Royaume-Uni, États-Unis & Afrique du Sud",
        "year": "1740"
      }
    ],
    "keyFigures": [
      "Thomas Jefferson",
      "John Wood the Younger"
    ],
    "innovation": "La standardisation modulaire des façades urbaines en rangées (terraces et crescents)."
  },
  {
    "id": "indo-saracenic",
    "index": 26,
    "period": "1850 — 1920",
    "shortYear": "1875",
    "name": "Indo-Sarracénique",
    "subtitle": "Fusion victorienne, dômes moghols et arches brisées",
    "region": "Inde britannique & Malaisie",
    "summary": "Hybride spectaculaire né de la rencontre entre le néogothique britannique et les palais moghols/rajputs : tours d’horloge, chhatris, dômes bulbeux et dentelles de pierre rouge.",
    "accentColor": "#c9784e",
    "images": [
      {
        "src": "/images/indo-saracenic-1.jpg",
        "caption": "Chhatrapati Shivaji Terminus"
      },
      {
        "src": "/images/indo-saracenic-2.jpg",
        "caption": "Taj Mahal Palace Hotel"
      },
      {
        "src": "/images/indo-saracenic-3.jpg",
        "caption": "Victoria Memorial, Kolkata"
      },
      {
        "src": "/images/indo-saracenic-4.jpg",
        "caption": "Mysore Palace"
      },
      {
        "src": "/images/indo-saracenic-5.jpg",
        "caption": "Gateway of India"
      },
      {
        "src": "/images/indo-saracenic-6.jpg",
        "caption": "Laxmi Vilas Palace"
      },
      {
        "src": "/images/indo-saracenic-7.jpg",
        "caption": "Hawa Mahal"
      },
      {
        "src": "/images/indo-saracenic-8.jpg",
        "caption": "Umaid Bhawan Palace"
      }
    ],
    "subgenres": [
      {
        "name": "Gothique de Bombay",
        "note": "Arcs brisés européens et coupoles orientales"
      },
      {
        "name": "Néo-moghol civique",
        "note": "Dômes bulbeux et chhatris sur plans officiels"
      },
      {
        "name": "Marbre impérial",
        "note": "Synthèse classique-moghole (Victoria Memorial)"
      }
    ],
    "moodKeywords": [
      "Hybride",
      "Opulent",
      "Colonial",
      "Sculpté"
    ],
    "materials": [
      "Grès rouge",
      "Basalte sculpté",
      "Marbre blanc",
      "Fonte"
    ],
    "palette": [
      {
        "name": "Grès Bombay",
        "hex": "#B45D44"
      },
      {
        "name": "Ivoire Victoria",
        "hex": "#ECE5D6"
      },
      {
        "name": "Dôme vert-de-gris",
        "hex": "#5D8C80"
      },
      {
        "name": "Ocre palais",
        "hex": "#D89E52"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Chhatrapati Shivaji Terminus",
        "location": "Inde britannique & Malaisie",
        "year": "1875"
      },
      {
        "name": "Taj Mahal Palace Hotel",
        "location": "Inde britannique & Malaisie",
        "year": "1875"
      },
      {
        "name": "Victoria Memorial, Kolkata",
        "location": "Inde britannique & Malaisie",
        "year": "1875"
      }
    ],
    "keyFigures": [
      "Frederick William Stevens",
      "Robert Chisholm"
    ],
    "innovation": "L’intégration de la ventilation et de l’ombrage indiens aux grandes gares et bâtiments civiques."
  },
  {
    "id": "neoclassical",
    "index": 27,
    "period": "1750 — 1850",
    "shortYear": "1780",
    "name": "Néoclassique & Empire",
    "subtitle": "Frontons civiques, colonnes et rigueur antique",
    "region": "Europe & États-Unis",
    "summary": "Retour solennel aux sources grecques et romaines porté par le siècle des Lumières : musées, capitoles, arcs de triomphe et portiques monumentaux célèbrent la raison et la République.",
    "accentColor": "#c9c2b2",
    "images": [
      {
        "src": "/images/neoclassical-1.jpg",
        "caption": "Panthéon"
      },
      {
        "src": "/images/neoclassical-2.jpg",
        "caption": "Brandenburg Gate"
      },
      {
        "src": "/images/neoclassical-3.jpg",
        "caption": "United States Capitol"
      },
      {
        "src": "/images/neoclassical-4.jpg",
        "caption": "Arc de Triomphe"
      },
      {
        "src": "/images/neoclassical-5.jpg",
        "caption": "British Museum"
      },
      {
        "src": "/images/neoclassical-6.jpg",
        "caption": "La Madeleine, Paris"
      },
      {
        "src": "/images/neoclassical-7.jpg",
        "caption": "Altes Museum"
      },
      {
        "src": "/images/neoclassical-8.jpg",
        "caption": "Lincoln Memorial"
      }
    ],
    "subgenres": [
      {
        "name": "Greek Revival",
        "note": "Portiques doriques purs pour musées et banques"
      },
      {
        "name": "Style Empire",
        "note": "Arcs triomphaux et solennité napoléonienne"
      },
      {
        "name": "Fédéral monumental",
        "note": "Dômes civiques américains inspirés du Panthéon"
      }
    ],
    "moodKeywords": [
      "Civique",
      "Impérial",
      "Rationnel",
      "Sobre"
    ],
    "materials": [
      "Pierre calcaire",
      "Marbre blanc",
      "Granit gris",
      "Bronze"
    ],
    "palette": [
      {
        "name": "Pierre antique",
        "hex": "#D8D1C2"
      },
      {
        "name": "Gris civique",
        "hex": "#6F7378"
      },
      {
        "name": "Vert empire",
        "hex": "#3A5346"
      },
      {
        "name": "Or sobre",
        "hex": "#B9985A"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Panthéon",
        "location": "Europe & États-Unis",
        "year": "1780"
      },
      {
        "name": "Brandenburg Gate",
        "location": "Europe & États-Unis",
        "year": "1780"
      },
      {
        "name": "United States Capitol",
        "location": "Europe & États-Unis",
        "year": "1780"
      }
    ],
    "keyFigures": [
      "Jacques-Germain Soufflot",
      "Karl Friedrich Schinkel"
    ],
    "innovation": "Le renfort structurel discret par tirants métalliques au sein de maçonneries antiques."
  },
  {
    "id": "haussmann",
    "index": 28,
    "period": "1850 — 1914",
    "shortYear": "1860",
    "name": "Haussmannien & Beaux-Arts",
    "subtitle": "Pierre de taille, balcons filants et opéras",
    "region": "Paris, Monte-Carlo & grandes capitales",
    "summary": "L’âge d’or des grands boulevards parisiens : immeubles homogènes en pierre blonde coiffés de zinc mansardé, ponctués par l’exubérance théâtrale des opéras et palais Beaux-Arts.",
    "accentColor": "#bfa47a",
    "images": [
      {
        "src": "/images/haussmann-1.jpg",
        "caption": "Palais Garnier"
      },
      {
        "src": "/images/haussmann-2.jpg",
        "caption": "Place de l'Étoile"
      },
      {
        "src": "/images/haussmann-3.jpg",
        "caption": "Place Vendôme"
      },
      {
        "src": "/images/haussmann-4.jpg",
        "caption": "Avenue des Champs-Élysées"
      },
      {
        "src": "/images/haussmann-5.jpg",
        "caption": "Petit Palais"
      },
      {
        "src": "/images/haussmann-6.jpg",
        "caption": "Opéra de Monte-Carlo"
      },
      {
        "src": "/images/haussmann-7.jpg",
        "caption": "Rue de Rivoli"
      },
      {
        "src": "/images/haussmann-8.jpg",
        "caption": "Palais-Royal"
      }
    ],
    "subgenres": [
      {
        "name": "Haussmannien",
        "note": "Façades rythmées, corniches alignées et zinc"
      },
      {
        "name": "Beaux-Arts",
        "note": "Mise en scène monumentale des opéras et musées"
      },
      {
        "name": "Néo-baroque Belle Époque",
        "note": "Coupoles vitrées de grands magasins"
      }
    ],
    "moodKeywords": [
      "Parisien",
      "Urbain",
      "Fastueux",
      "Élégant"
    ],
    "materials": [
      "Pierre de Paris",
      "Zinc mansardé",
      "Fer forgé",
      "Marbre polychrome"
    ],
    "palette": [
      {
        "name": "Pierre lutétienne",
        "hex": "#DFD6C2"
      },
      {
        "name": "Zinc gris-bleu",
        "hex": "#616C78"
      },
      {
        "name": "Or opéra",
        "hex": "#CFA54E"
      },
      {
        "name": "Garde-corps noir",
        "hex": "#25272B"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Palais Garnier",
        "location": "Paris, Monte-Carlo & grandes capitales",
        "year": "1860"
      },
      {
        "name": "Place de l'Étoile",
        "location": "Paris, Monte-Carlo & grandes capitales",
        "year": "1860"
      },
      {
        "name": "Place Vendôme",
        "location": "Paris, Monte-Carlo & grandes capitales",
        "year": "1860"
      }
    ],
    "keyFigures": [
      "Georges-Eugène Haussmann",
      "Charles Garnier"
    ],
    "innovation": "La réglementation urbaine harmonisée (gabarit, balcons filants aux 2e et 5e étages)."
  },
  {
    "id": "victorian",
    "index": 29,
    "period": "1837 — 1901",
    "shortYear": "1870",
    "name": "Victorien & Néogothique",
    "subtitle": "Pignons romantiques, bow-windows et polychromie",
    "region": "Royaume-Uni, États-Unis & Bavière",
    "summary": "Fascination romantique pour le Moyen Âge et les ornements expressifs : flèches néogothiques en brique rouge, bow-windows, châteaux de conte de fées et maisons victoriennes multicolores.",
    "accentColor": "#9e7d6e",
    "images": [
      {
        "src": "/images/victorian-1.jpg",
        "caption": "Palace of Westminster"
      },
      {
        "src": "/images/victorian-2.jpg",
        "caption": "Painted ladies"
      },
      {
        "src": "/images/victorian-3.jpg",
        "caption": "Royal Pavilion"
      },
      {
        "src": "/images/victorian-4.jpg",
        "caption": "St Pancras railway station"
      },
      {
        "src": "/images/victorian-5.jpg",
        "caption": "Neuschwanstein Castle"
      },
      {
        "src": "/images/victorian-6.jpg",
        "caption": "Balmoral Castle"
      },
      {
        "src": "/images/victorian-7.jpg",
        "caption": "Tower Bridge"
      },
      {
        "src": "/images/victorian-8.jpg",
        "caption": "Royal Albert Hall"
      }
    ],
    "subgenres": [
      {
        "name": "Gothic Revival",
        "note": "Grandes gares et parlements aux arcs brisés"
      },
      {
        "name": "Queen Anne",
        "note": "Tourelles, bardeaux et palettes pastel vives"
      },
      {
        "name": "Historicisme romantique",
        "note": "Châteaux néomédiévaux (Neuschwanstein)"
      }
    ],
    "moodKeywords": [
      "Romantique",
      "Orné",
      "Dramatique",
      "Pittoresque"
    ],
    "materials": [
      "Brique polychrome",
      "Pierre sculptée",
      "Bois peint",
      "Ardoise"
    ],
    "palette": [
      {
        "name": "Brique Londres",
        "hex": "#8F4639"
      },
      {
        "name": "Bleu ardoise",
        "hex": "#3D4B5C"
      },
      {
        "name": "Sauge victorien",
        "hex": "#718A7D"
      },
      {
        "name": "Crème",
        "hex": "#EBE3D3"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Palace of Westminster",
        "location": "Royaume-Uni, États-Unis & Bavière",
        "year": "1870"
      },
      {
        "name": "Painted ladies",
        "location": "Royaume-Uni, États-Unis & Bavière",
        "year": "1870"
      },
      {
        "name": "Royal Pavilion",
        "location": "Royaume-Uni, États-Unis & Bavière",
        "year": "1870"
      }
    ],
    "keyFigures": [
      "Augustus Pugin",
      "George Gilbert Scott",
      "Viollet-le-Duc"
    ],
    "innovation": "La production industrielle d’ornements en bois chantourné, terre cuite et fonte."
  },
  {
    "id": "iron-glass",
    "index": 30,
    "period": "1850 — 1920",
    "shortYear": "1889",
    "name": "Fer, Verre & Industriel",
    "subtitle": "Charpentes métalliques, gares et grandes verrières",
    "region": "Paris, Londres, Milan & Chicago",
    "summary": "L’acier riveté et le verre cathédrale ouvrent une ère de transparence sans précédent : halles, passages couverts, serres botaniques, gares monumentales et la Tour Eiffel.",
    "accentColor": "#6f8799",
    "images": [
      {
        "src": "/images/iron-glass-1.jpg",
        "caption": "Grand Palais"
      },
      {
        "src": "/images/iron-glass-2.jpg",
        "caption": "Eiffel Tower"
      },
      {
        "src": "/images/iron-glass-3.jpg",
        "caption": "Galleria Vittorio Emanuele II"
      },
      {
        "src": "/images/iron-glass-4.jpg",
        "caption": "Gare de Lyon"
      },
      {
        "src": "/images/iron-glass-5.jpg",
        "caption": "Gare du Nord"
      },
      {
        "src": "/images/iron-glass-6.jpg",
        "caption": "Bradbury Building"
      },
      {
        "src": "/images/iron-glass-7.jpg",
        "caption": "Palm House, Kew"
      },
      {
        "src": "/images/iron-glass-8.jpg",
        "caption": "Forth Bridge"
      }
    ],
    "subgenres": [
      {
        "name": "Passages & Galeries",
        "note": "Rues intérieures couvertes de verrières en berceau"
      },
      {
        "name": "Architecture ferroviaire",
        "note": "Grandes halles d’acier en arc parabolique"
      },
      {
        "name": "Serre botanique",
        "note": "Courbes de fonte et de verre pour climats artificiels"
      }
    ],
    "moodKeywords": [
      "Ingénierie",
      "Lumineux",
      "Industriel",
      "Audacieux"
    ],
    "materials": [
      "Acier riveté",
      "Fonte moulée",
      "Verre clair",
      "Brique industrielle"
    ],
    "palette": [
      {
        "name": "Acier Eiffel",
        "hex": "#5D564E"
      },
      {
        "name": "Verre serre",
        "hex": "#B9CFD6"
      },
      {
        "name": "Fonte noire",
        "hex": "#282C30"
      },
      {
        "name": "Laiton",
        "hex": "#C69F52"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Grand Palais",
        "location": "Paris, Londres, Milan & Chicago",
        "year": "1889"
      },
      {
        "name": "Eiffel Tower",
        "location": "Paris, Londres, Milan & Chicago",
        "year": "1889"
      },
      {
        "name": "Galleria Vittorio Emanuele II",
        "location": "Paris, Londres, Milan & Chicago",
        "year": "1889"
      }
    ],
    "keyFigures": [
      "Gustave Eiffel",
      "Joseph Paxton",
      "Henri Labrouste"
    ],
    "innovation": "La grande charpente métallique rivetée permettant d’immenses nefs vitrées sans colonnes."
  },
  {
    "id": "arts-crafts",
    "index": 31,
    "period": "1860 — 1920",
    "shortYear": "1895",
    "name": "Arts & Crafts & Style Prairie",
    "subtitle": "Bois chaleureux, brique artisanale et horizontalité",
    "region": "Royaume-Uni, États-Unis & Suède",
    "summary": "Retour à l’honnêteté du geste artisanal et des matériaux naturels : boiseries apparentes, cheminées centrales, brique chaude et toits horizontaux épousant la ligne de la prairie.",
    "accentColor": "#9c7853",
    "images": [
      {
        "src": "/images/arts-crafts-1.jpg",
        "caption": "Robie House"
      },
      {
        "src": "/images/arts-crafts-2.jpg",
        "caption": "Red House, Bexleyheath"
      },
      {
        "src": "/images/arts-crafts-3.jpg",
        "caption": "Fallingwater"
      },
      {
        "src": "/images/arts-crafts-4.jpg",
        "caption": "Gamble House (Pasadena, California)"
      },
      {
        "src": "/images/arts-crafts-5.jpg",
        "caption": "Stockholm City Hall"
      },
      {
        "src": "/images/arts-crafts-6.jpg",
        "caption": "Taliesin (studio)"
      },
      {
        "src": "/images/arts-crafts-7.jpg",
        "caption": "Hollyhock House"
      },
      {
        "src": "/images/arts-crafts-8.jpg",
        "caption": "Standen"
      }
    ],
    "subgenres": [
      {
        "name": "Arts & Crafts",
        "note": "Brique rouge, mobilier intégré et jardins clos"
      },
      {
        "name": "Prairie School",
        "note": "Porte-à-faux bas et horizontaux (Frank Lloyd Wright)"
      },
      {
        "name": "Craftsman",
        "note": "Charpentes massives apparentes et vérandas"
      }
    ],
    "moodKeywords": [
      "Artisanal",
      "Chaleureux",
      "Organique",
      "Intime"
    ],
    "materials": [
      "Brique artisanale",
      "Chêne teinté",
      "Pierre de rivière",
      "Vitrail"
    ],
    "palette": [
      {
        "name": "Brique chaude",
        "hex": "#944B3A"
      },
      {
        "name": "Chêne fumé",
        "hex": "#6E4F37"
      },
      {
        "name": "Vert mousse",
        "hex": "#4C5E44"
      },
      {
        "name": "Ambre foyer",
        "hex": "#D0994C"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Robie House",
        "location": "Royaume-Uni, États-Unis & Suède",
        "year": "1895"
      },
      {
        "name": "Red House, Bexleyheath",
        "location": "Royaume-Uni, États-Unis & Suède",
        "year": "1895"
      },
      {
        "name": "Fallingwater",
        "location": "Royaume-Uni, États-Unis & Suède",
        "year": "1895"
      }
    ],
    "keyFigures": [
      "William Morris",
      "Frank Lloyd Wright",
      "Greene & Greene"
    ],
    "innovation": "Le plan fluide centré sur le foyer et l’architecture organique intégrée au paysage."
  },
  {
    "id": "art-nouveau",
    "index": 32,
    "period": "1890 — 1914",
    "shortYear": "1900",
    "name": "Art Nouveau & Modernisme Catalan",
    "subtitle": "Coups de fouet, fer forgé et mosaïque trencadís",
    "region": "Bruxelles, Barcelone & Paris",
    "summary": "La nature envahit la pierre et le fer : courbes asymétriques sinueuses, balcons floraux, arcs caténaires organiques et éclats de céramique irisée transforment la ville en sculpture vivante.",
    "accentColor": "#7fb39b",
    "images": [
      {
        "src": "/images/art-nouveau-1.jpg",
        "caption": "Casa Batlló"
      },
      {
        "src": "/images/art-nouveau-2.jpg",
        "caption": "Hôtel Tassel"
      },
      {
        "src": "/images/art-nouveau-3.jpg",
        "caption": "Sagrada Família"
      },
      {
        "src": "/images/art-nouveau-4.jpg",
        "caption": "Casa Milà"
      },
      {
        "src": "/images/art-nouveau-5.jpg",
        "caption": "Palau de la Música Catalana"
      },
      {
        "src": "/images/art-nouveau-6.jpg",
        "caption": "Hôtel Solvay"
      },
      {
        "src": "/images/art-nouveau-7.jpg",
        "caption": "Park Güell"
      },
      {
        "src": "/images/art-nouveau-8.jpg",
        "caption": "Casa Vicens"
      }
    ],
    "subgenres": [
      {
        "name": "Franco-belge",
        "note": "Ferronnerie en coup de fouet (Horta, Guimard)"
      },
      {
        "name": "Modernisme catalan",
        "note": "Voûtes paraboliques et mosaïque trencadís (Gaudí)"
      },
      {
        "name": "École de Nancy",
        "note": "Verrières botaniques et marqueterie intégrée"
      }
    ],
    "moodKeywords": [
      "Organique",
      "Sinueux",
      "Floral",
      "Poétique"
    ],
    "materials": [
      "Fer forgé",
      "Céramique trencadís",
      "Verre opalescent",
      "Pierre sculptée"
    ],
    "palette": [
      {
        "name": "Vert absinthe",
        "hex": "#6F9C84"
      },
      {
        "name": "Ambre",
        "hex": "#CFA052"
      },
      {
        "name": "Bleu Gaudí",
        "hex": "#3A6F8F"
      },
      {
        "name": "Calcaire",
        "hex": "#E6E0D0"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Casa Batlló",
        "location": "Bruxelles, Barcelone & Paris",
        "year": "1900"
      },
      {
        "name": "Hôtel Tassel",
        "location": "Bruxelles, Barcelone & Paris",
        "year": "1900"
      },
      {
        "name": "Sagrada Família",
        "location": "Bruxelles, Barcelone & Paris",
        "year": "1900"
      }
    ],
    "keyFigures": [
      "Antoni Gaudí",
      "Victor Horta",
      "Hector Guimard"
    ],
    "innovation": "Les arcs caténaires naturels et l’intégration structurelle du fer forgé apparent."
  },
  {
    "id": "secession",
    "index": 33,
    "period": "1897 — 1914",
    "shortYear": "1905",
    "name": "Sécession Viennoise & Jugendstil",
    "subtitle": "Géométrie épurée, feuilles d’or et faïence florale",
    "region": "Vienne, Prague & Budapest",
    "summary": "Versant plus géométrique et raffiné de l’Art Nouveau : cubes blancs soulignés de feuilles d’or, coupoles en laurier ajouré, façades en majolique et marqueterie de marbre.",
    "accentColor": "#cbb26a",
    "images": [
      {
        "src": "/images/secession-1.jpg",
        "caption": "Secession Building"
      },
      {
        "src": "/images/secession-2.jpg",
        "caption": "Kirche am Steinhof"
      },
      {
        "src": "/images/secession-3.jpg",
        "caption": "Municipal House"
      },
      {
        "src": "/images/secession-4.jpg",
        "caption": "Stoclet Palace"
      },
      {
        "src": "/images/secession-5.jpg",
        "caption": "Karlsplatz Stadtbahn Station"
      },
      {
        "src": "/images/secession-6.jpg",
        "caption": "Österreichische Postsparkasse"
      },
      {
        "src": "/images/secession-7.jpg",
        "caption": "Villa Primavesi"
      },
      {
        "src": "/images/secession-8.jpg",
        "caption": "Palais Coburg"
      }
    ],
    "subgenres": [
      {
        "name": "Sécession viennoise",
        "note": "Symétrie sobre, or ajouré et céramiques florales"
      },
      {
        "name": "Jugendstil",
        "note": "Graphisme linéaire et typographie intégrée"
      },
      {
        "name": "Sécession hongroise",
        "note": "Toits vernissés et motifs populaires stylisés"
      }
    ],
    "moodKeywords": [
      "Raffiné",
      "Géométrique",
      "Doré",
      "Viennois"
    ],
    "materials": [
      "Stuc blanc",
      "Feuille d’or",
      "Majolique",
      "Marbre"
    ],
    "palette": [
      {
        "name": "Or Sécession",
        "hex": "#D2AE52"
      },
      {
        "name": "Blanc Vienne",
        "hex": "#EFECE6"
      },
      {
        "name": "Rose majolique",
        "hex": "#C66E84"
      },
      {
        "name": "Vert laurier",
        "hex": "#5D7D67"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Secession Building",
        "location": "Vienne, Prague & Budapest",
        "year": "1905"
      },
      {
        "name": "Kirche am Steinhof",
        "location": "Vienne, Prague & Budapest",
        "year": "1905"
      },
      {
        "name": "Municipal House",
        "location": "Vienne, Prague & Budapest",
        "year": "1905"
      }
    ],
    "keyFigures": [
      "Otto Wagner",
      "Joseph Maria Olbrich",
      "Josef Hoffmann"
    ],
    "innovation": "La transition directe entre l’ornementation florale et la géométrie pure du modernisme."
  },
  {
    "id": "expressionism",
    "index": 34,
    "period": "1910 — 1935",
    "shortYear": "1920",
    "name": "Expressionnisme & De Stijl",
    "subtitle": "Béton sculpté, proues de brique et plans primaires",
    "region": "Allemagne, Pays-Bas & URSS",
    "summary": "Bouillonnement d’avant-garde : l’expressionnisme sculpte le béton et taille la brique en angles dramatiques, tandis que De Stijl et le constructivisme décomposent l’espace en plans purs colorés.",
    "accentColor": "#c7684b",
    "images": [
      {
        "src": "/images/expressionism-1.jpg",
        "caption": "Einstein Tower"
      },
      {
        "src": "/images/expressionism-2.jpg",
        "caption": "Chilehaus"
      },
      {
        "src": "/images/expressionism-3.jpg",
        "caption": "Rietveld Schröder House"
      },
      {
        "src": "/images/expressionism-4.jpg",
        "caption": "Melnikov House"
      },
      {
        "src": "/images/expressionism-5.jpg",
        "caption": "Het Schip"
      },
      {
        "src": "/images/expressionism-6.jpg",
        "caption": "Grundtvig's Church"
      },
      {
        "src": "/images/expressionism-7.jpg",
        "caption": "Goetheanum"
      },
      {
        "src": "/images/expressionism-8.jpg",
        "caption": "Centennial Hall (Wrocław)"
      }
    ],
    "subgenres": [
      {
        "name": "Expressionnisme de brique",
        "note": "Angles aigus et proues sculpturales (Chilehaus)"
      },
      {
        "name": "De Stijl / Néoplasticisme",
        "note": "Plans flottants et couleurs primaires (Rietveld)"
      },
      {
        "name": "Constructivisme",
        "note": "Cylindres, porte-à-faux et dynamisme soviétique"
      }
    ],
    "moodKeywords": [
      "Avant-garde",
      "Sculpté",
      "Graphique",
      "Radical"
    ],
    "materials": [
      "Brique clinker",
      "Béton moulé",
      "Acier peint",
      "Verre"
    ],
    "palette": [
      {
        "name": "Brique clinker",
        "hex": "#9A4332"
      },
      {
        "name": "Jaune De Stijl",
        "hex": "#E0B235"
      },
      {
        "name": "Bleu primaire",
        "hex": "#2E5B9A"
      },
      {
        "name": "Béton ivoire",
        "hex": "#DFDBD0"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Einstein Tower",
        "location": "Allemagne, Pays-Bas & URSS",
        "year": "1920"
      },
      {
        "name": "Chilehaus",
        "location": "Allemagne, Pays-Bas & URSS",
        "year": "1920"
      },
      {
        "name": "Rietveld Schröder House",
        "location": "Allemagne, Pays-Bas & URSS",
        "year": "1920"
      }
    ],
    "keyFigures": [
      "Erich Mendelsohn",
      "Gerrit Rietveld",
      "Konstantin Melnikov"
    ],
    "innovation": "La libération plastique totale du béton moulé et la déconstruction géométrique primaire."
  },
  {
    "id": "art-deco",
    "index": 35,
    "period": "1920 — 1940",
    "shortYear": "1928",
    "name": "Art Déco",
    "subtitle": "Gratte-ciel en gradins, chevrons, laiton et marbre",
    "region": "New York, Paris & Los Angeles",
    "summary": "Glamour des Années folles et verticale triomphante : façades cannelées en gradins (setbacks), soleil rayonnant en laiton, marbre noir veiné et terre cuite émaillée turquoise et or.",
    "accentColor": "#e2bd6e",
    "images": [
      {
        "src": "/images/art-deco-1.jpg",
        "caption": "30 Rockefeller Plaza"
      },
      {
        "src": "/images/art-deco-2.jpg",
        "caption": "Empire State Building"
      },
      {
        "src": "/images/art-deco-3.jpg",
        "caption": "Palais de Chaillot"
      },
      {
        "src": "/images/art-deco-4.jpg",
        "caption": "Eastern Columbia Building"
      },
      {
        "src": "/images/art-deco-5.jpg",
        "caption": "Radio City Music Hall"
      },
      {
        "src": "/images/art-deco-6.jpg",
        "caption": "Griffith Observatory"
      },
      {
        "src": "/images/art-deco-7.jpg",
        "caption": "Bullocks Wilshire"
      },
      {
        "src": "/images/art-deco-8.jpg",
        "caption": "Carbide & Carbon Building"
      }
    ],
    "subgenres": [
      {
        "name": "Zigzag Moderne",
        "note": "Chevrons, flèches chromées et soleils rayonnants"
      },
      {
        "name": "Mayan Revival",
        "note": "Motifs mésoaméricains stylisés sur gratte-ciel"
      },
      {
        "name": "Art Déco monumental",
        "note": "Colonnes cannelées épurées (Palais de Chaillot)"
      }
    ],
    "moodKeywords": [
      "Glamour",
      "Géométrique",
      "Vertical",
      "Précieux"
    ],
    "materials": [
      "Laiton brossé",
      "Marbre noir",
      "Terre cuite émaillée",
      "Aluminium"
    ],
    "palette": [
      {
        "name": "Or champagne",
        "hex": "#DFBE73"
      },
      {
        "name": "Nero Marquina",
        "hex": "#1B1D20"
      },
      {
        "name": "Turquoise déco",
        "hex": "#3F8E86"
      },
      {
        "name": "Calcaire",
        "hex": "#DDD5C4"
      }
    ],
    "iconicBuildings": [
      {
        "name": "30 Rockefeller Plaza",
        "location": "New York, Paris & Los Angeles",
        "year": "1928"
      },
      {
        "name": "Empire State Building",
        "location": "New York, Paris & Los Angeles",
        "year": "1928"
      },
      {
        "name": "Palais de Chaillot",
        "location": "New York, Paris & Los Angeles",
        "year": "1928"
      }
    ],
    "keyFigures": [
      "Raymond Hood",
      "William Van Alen",
      "Claud Beelman"
    ],
    "innovation": "Les gratte-ciel en gradins optimisant l’ensoleillement des rues métropolitaines."
  },
  {
    "id": "streamline",
    "index": 36,
    "period": "1930 — 1950",
    "shortYear": "1936",
    "name": "Streamline Moderne (Paquebot)",
    "subtitle": "Angles arrondis, hublots et néons pastel",
    "region": "Miami, Londres & Californie",
    "summary": "Inspiré par l’aérodynamisme des trains, avions et transatlantiques, le style Paquebot arrondit les angles en courbes fluides, multiplie les bandeaux horizontaux et les néons nocturnes.",
    "accentColor": "#5ec0b5",
    "images": [
      {
        "src": "/images/streamline-1.jpg",
        "caption": "Miami Beach Architectural District"
      },
      {
        "src": "/images/streamline-2.jpg",
        "caption": "Hoover Building"
      },
      {
        "src": "/images/streamline-3.jpg",
        "caption": "De La Warr Pavilion"
      },
      {
        "src": "/images/streamline-4.jpg",
        "caption": "Midland Hotel, Morecambe"
      },
      {
        "src": "/images/streamline-5.jpg",
        "caption": "Marine Building"
      },
      {
        "src": "/images/streamline-6.jpg",
        "caption": "Pan-Pacific Auditorium"
      },
      {
        "src": "/images/streamline-7.jpg",
        "caption": "Paimio Sanatorium"
      },
      {
        "src": "/images/streamline-8.jpg",
        "caption": "Coca-Cola Building (Los Angeles)"
      }
    ],
    "subgenres": [
      {
        "name": "Tropical Deco (Miami)",
        "note": "Couleurs sorbet, brise-soleil et enseignes néon"
      },
      {
        "name": "Paquebot côtier",
        "note": "Terrasses pont de navire et balustrades tubulaires"
      },
      {
        "name": "Streamline industriel",
        "note": "Usines et cinémas aérodynamiques (Hoover)"
      }
    ],
    "moodKeywords": [
      "Paquebot",
      "Pastel",
      "Fluide",
      "Rétro"
    ],
    "materials": [
      "Stuc lissé",
      "Brique de verre",
      "Chrome",
      "Néon"
    ],
    "palette": [
      {
        "name": "Aqua Miami",
        "hex": "#4AA89E"
      },
      {
        "name": "Corail pastel",
        "hex": "#DC897D"
      },
      {
        "name": "Blanc paquebot",
        "hex": "#F1EFEA"
      },
      {
        "name": "Acier chrome",
        "hex": "#8F9BA6"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Miami Beach Architectural District",
        "location": "Miami, Londres & Californie",
        "year": "1936"
      },
      {
        "name": "Hoover Building",
        "location": "Miami, Londres & Californie",
        "year": "1936"
      },
      {
        "name": "De La Warr Pavilion",
        "location": "Miami, Londres & Californie",
        "year": "1936"
      }
    ],
    "keyFigures": [
      "Erich Mendelsohn (De La Warr)",
      "Wallis, Gilbert & Partners"
    ],
    "innovation": "L’enveloppe continue à angles courbes en béton lissé et blocs de verre."
  },
  {
    "id": "bauhaus",
    "index": 37,
    "period": "1919 — 1965",
    "shortYear": "1930",
    "name": "Bauhaus & Style International",
    "subtitle": "Pilotis, toit-terrasse, verre et plan libre",
    "region": "Allemagne, France & États-Unis",
    "summary": "« La forme suit la fonction. » Le modernisme radical remplace la pierre porteuse par une grille légère acier/béton, des façades-rideaux de verre et des volumes blancs purs.",
    "accentColor": "#90b4c4",
    "images": [
      {
        "src": "/images/bauhaus-1.jpg",
        "caption": "Villa Savoye"
      },
      {
        "src": "/images/bauhaus-2.jpg",
        "caption": "Bauhaus Dessau"
      },
      {
        "src": "/images/bauhaus-3.jpg",
        "caption": "Barcelona Pavilion"
      },
      {
        "src": "/images/bauhaus-4.jpg",
        "caption": "Farnsworth House"
      },
      {
        "src": "/images/bauhaus-5.jpg",
        "caption": "Seagram Building"
      },
      {
        "src": "/images/bauhaus-6.jpg",
        "caption": "Unité d'habitation"
      },
      {
        "src": "/images/bauhaus-7.jpg",
        "caption": "Villa Tugendhat"
      },
      {
        "src": "/images/bauhaus-8.jpg",
        "caption": "Weissenhof Estate"
      }
    ],
    "subgenres": [
      {
        "name": "Bauhaus",
        "note": "Synthèse radicale de l’art, du design et de l’industrie"
      },
      {
        "name": "Style international",
        "note": "Tours prismatiques de verre et d’acier (Mies)"
      },
      {
        "name": "Purisme corbuséen",
        "note": "Volumes blancs suspendus sur pilotis"
      }
    ],
    "moodKeywords": [
      "Épuré",
      "Rationnel",
      "Modulaire",
      "Radieux"
    ],
    "materials": [
      "Béton lisse",
      "Acier chromé",
      "Verre clair",
      "Travertin"
    ],
    "palette": [
      {
        "name": "Blanc pur",
        "hex": "#EAECE8"
      },
      {
        "name": "Bleu acier",
        "hex": "#4B748C"
      },
      {
        "name": "Ocre Bauhaus",
        "hex": "#D1A13D"
      },
      {
        "name": "Rouge primaire",
        "hex": "#B8443A"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Villa Savoye",
        "location": "Allemagne, France & États-Unis",
        "year": "1930"
      },
      {
        "name": "Bauhaus Dessau",
        "location": "Allemagne, France & États-Unis",
        "year": "1930"
      },
      {
        "name": "Barcelona Pavilion",
        "location": "Allemagne, France & États-Unis",
        "year": "1930"
      }
    ],
    "keyFigures": [
      "Le Corbusier",
      "Mies van der Rohe",
      "Walter Gropius"
    ],
    "innovation": "Les 5 points de l’architecture moderne et la façade-rideau intégrale."
  },
  {
    "id": "midcentury",
    "index": 38,
    "period": "1945 — 1970",
    "shortYear": "1955",
    "name": "Mid-Century Modern & Googie",
    "subtitle": "Villas californiennes, coques blanches et futurisme",
    "region": "Californie, Brésil & Australie",
    "summary": "Optimisme lumineux de l’après-guerre : grandes baies ouvrant sur la piscine, bois chaud, toits papillon légers, paraboles futuristes Googie et voiles sculpturaux en béton blanc.",
    "accentColor": "#e08b55",
    "images": [
      {
        "src": "/images/midcentury-1.jpg",
        "caption": "Brasília Cathedral"
      },
      {
        "src": "/images/midcentury-2.jpg",
        "caption": "Theme Building"
      },
      {
        "src": "/images/midcentury-3.jpg",
        "caption": "Solomon R. Guggenheim Museum"
      },
      {
        "src": "/images/midcentury-4.jpg",
        "caption": "TWA Flight Center"
      },
      {
        "src": "/images/midcentury-5.jpg",
        "caption": "Eames House"
      },
      {
        "src": "/images/midcentury-6.jpg",
        "caption": "Stahl House"
      },
      {
        "src": "/images/midcentury-7.jpg",
        "caption": "Sydney Opera House"
      },
      {
        "src": "/images/midcentury-8.jpg",
        "caption": "Gateway Arch"
      }
    ],
    "subgenres": [
      {
        "name": "Mid-Century californien",
        "note": "Poutres apparentes et continuité intérieur/piscine"
      },
      {
        "name": "Googie",
        "note": "Toits fuselés et géométrie de l’ère spatiale"
      },
      {
        "name": "Modernisme brésilien",
        "note": "Courbes sensuelles blanches (Oscar Niemeyer)"
      }
    ],
    "moodKeywords": [
      "Solaire",
      "Optimiste",
      "Futuriste",
      "Fluide"
    ],
    "materials": [
      "Béton coque",
      "Bois de teck",
      "Verre pleine hauteur",
      "Acier fin"
    ],
    "palette": [
      {
        "name": "Orange atomic",
        "hex": "#DF7A44"
      },
      {
        "name": "Teck chaud",
        "hex": "#B57B4C"
      },
      {
        "name": "Turquoise piscine",
        "hex": "#47A8B0"
      },
      {
        "name": "Blanc voile",
        "hex": "#F1EFEA"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Brasília Cathedral",
        "location": "Californie, Brésil & Australie",
        "year": "1955"
      },
      {
        "name": "Theme Building",
        "location": "Californie, Brésil & Australie",
        "year": "1955"
      },
      {
        "name": "Solomon R. Guggenheim Museum",
        "location": "Californie, Brésil & Australie",
        "year": "1955"
      }
    ],
    "keyFigures": [
      "Oscar Niemeyer",
      "Eero Saarinen",
      "Charles & Ray Eames",
      "Jørn Utzon"
    ],
    "innovation": "Les voiles minces en béton armé et l’ossature acier légère de la maison Case Study."
  },
  {
    "id": "brutalism",
    "index": 39,
    "period": "1950 — 1985",
    "shortYear": "1965",
    "name": "Brutalisme",
    "subtitle": "Béton brut, coffrage bois et porte-à-faux héroïques",
    "region": "Royaume-Uni, Amérique du Nord & Europe",
    "summary": "Vérité constructive radicale : le béton brut conserve l’empreinte du bois dans des citadelles géométriques sculpturales aux jeux d’ombres dramatiques et massifs.",
    "accentColor": "#a89f96",
    "images": [
      {
        "src": "/images/brutalism-1.jpg",
        "caption": "Barbican Estate"
      },
      {
        "src": "/images/brutalism-2.jpg",
        "caption": "Habitat 67"
      },
      {
        "src": "/images/brutalism-3.jpg",
        "caption": "Geisel Library"
      },
      {
        "src": "/images/brutalism-4.jpg",
        "caption": "Boston City Hall"
      },
      {
        "src": "/images/brutalism-5.jpg",
        "caption": "Trellick Tower"
      },
      {
        "src": "/images/brutalism-6.jpg",
        "caption": "National Theatre, London"
      },
      {
        "src": "/images/brutalism-7.jpg",
        "caption": "Robin Hood Gardens"
      },
      {
        "src": "/images/brutalism-8.jpg",
        "caption": "Palace of Assembly (Chandigarh)"
      }
    ],
    "subgenres": [
      {
        "name": "New Brutalism",
        "note": "Héroïsme du béton coulé et trames profondes"
      },
      {
        "name": "Brutalisme modulaire",
        "note": "Empilement tridimensionnel de logements"
      },
      {
        "name": "Éco-brutalisme",
        "note": "Béton brut réinvesti par des jardins suspendus"
      }
    ],
    "moodKeywords": [
      "Radical",
      "Sculptural",
      "Minéral",
      "Franc"
    ],
    "materials": [
      "Béton brut",
      "Acier Corten",
      "Brique sombre",
      "Verre teinté"
    ],
    "palette": [
      {
        "name": "Béton brut",
        "hex": "#8F8D88"
      },
      {
        "name": "Anthracite",
        "hex": "#36373A"
      },
      {
        "name": "Corten",
        "hex": "#9E5438"
      },
      {
        "name": "Gris nuage",
        "hex": "#B9B7B2"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Barbican Estate",
        "location": "Royaume-Uni, Amérique du Nord & Europe",
        "year": "1965"
      },
      {
        "name": "Habitat 67",
        "location": "Royaume-Uni, Amérique du Nord & Europe",
        "year": "1965"
      },
      {
        "name": "Geisel Library",
        "location": "Royaume-Uni, Amérique du Nord & Europe",
        "year": "1965"
      }
    ],
    "keyFigures": [
      "Alison & Peter Smithson",
      "Moshe Safdie",
      "Denys Lasdun"
    ],
    "innovation": "Les porte-à-faux précontraints et la préfabrication modulaire en béton (Habitat 67)."
  },
  {
    "id": "metabolism",
    "index": 40,
    "period": "1960 — 1975",
    "shortYear": "1970",
    "name": "Métabolisme Japonais",
    "subtitle": "Capsules modulaires, mégastructures et ville organique",
    "region": "Japon (Tokyo, Kyoto)",
    "summary": "Avant-garde japonaise imaginant la ville comme un organisme vivant : des capsules d’habitation plug-and-play interchangeables se greffent sur des cœurs structuraux permanents.",
    "accentColor": "#c97156",
    "images": [
      {
        "src": "/images/metabolism-1.jpg",
        "caption": "Nakagin Capsule Tower"
      },
      {
        "src": "/images/metabolism-2.jpg",
        "caption": "Shizuoka Press and Broadcasting Center"
      },
      {
        "src": "/images/metabolism-3.jpg",
        "caption": "Kyoto International Conference Center"
      },
      {
        "src": "/images/metabolism-4.jpg",
        "caption": "Mode Gakuen Cocoon Tower"
      },
      {
        "src": "/images/metabolism-5.jpg",
        "caption": "Fuji Television"
      },
      {
        "src": "/images/metabolism-6.jpg",
        "caption": "Tokyo City Hall"
      },
      {
        "src": "/images/metabolism-7.jpg",
        "caption": "Yoyogi National Gymnasium"
      },
      {
        "src": "/images/metabolism-8.jpg",
        "caption": "Hiroshima Peace Memorial Museum"
      }
    ],
    "subgenres": [
      {
        "name": "Architecture capsule",
        "note": "Cellules individuelles enfichables sur tours centrales"
      },
      {
        "name": "Mégastructure en porte-à-faux",
        "note": "Plateaux suspendus entre noyaux cylindriques"
      },
      {
        "name": "Toitures tendues olympiques",
        "note": "Câbles suspendus monumentaux (Kenzo Tange)"
      }
    ],
    "moodKeywords": [
      "Utopique",
      "Modulaire",
      "Sci-Fi",
      "Organique"
    ],
    "materials": [
      "Acier soudé",
      "Capsules préfabriquées",
      "Béton armé",
      "Hublots"
    ],
    "palette": [
      {
        "name": "Gris Tokyo",
        "hex": "#7E8285"
      },
      {
        "name": "Blanc capsule",
        "hex": "#E3E2DD"
      },
      {
        "name": "Rouille structure",
        "hex": "#A9553E"
      },
      {
        "name": "Bleu néon",
        "hex": "#4C7BA6"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Nakagin Capsule Tower",
        "location": "Japon (Tokyo, Kyoto)",
        "year": "1970"
      },
      {
        "name": "Shizuoka Press and Broadcasting Center",
        "location": "Japon (Tokyo, Kyoto)",
        "year": "1970"
      },
      {
        "name": "Kyoto International Conference Center",
        "location": "Japon (Tokyo, Kyoto)",
        "year": "1970"
      }
    ],
    "keyFigures": [
      "Kisho Kurokawa",
      "Kenzo Tange",
      "Kiyonori Kikutake"
    ],
    "innovation": "Le concept de mégastructure évolutive à capsules préfabriquées remplaçables."
  },
  {
    "id": "postmodern",
    "index": 41,
    "period": "1970 — 2000",
    "shortYear": "1980",
    "name": "Postmodernisme",
    "subtitle": "Citations historiques, polychromie et ironie",
    "region": "États-Unis, Royaume-Uni & Allemagne",
    "summary": "« Less is a bore ! » Réponse ludique et colorée à l’austérité moderniste, réintroduisant frontons cassés, colonnes classiques stylisées, granit rose et humour narratif.",
    "accentColor": "#d98892",
    "images": [
      {
        "src": "/images/postmodern-1.jpg",
        "caption": "Portland Building"
      },
      {
        "src": "/images/postmodern-2.jpg",
        "caption": "550 Madison Avenue"
      },
      {
        "src": "/images/postmodern-3.jpg",
        "caption": "SIS Building"
      },
      {
        "src": "/images/postmodern-4.jpg",
        "caption": "Piazza d'Italia (New Orleans)"
      },
      {
        "src": "/images/postmodern-5.jpg",
        "caption": "Neue Staatsgalerie"
      },
      {
        "src": "/images/postmodern-6.jpg",
        "caption": "Vanna Venturi House"
      },
      {
        "src": "/images/postmodern-7.jpg",
        "caption": "No 1 Poultry"
      },
      {
        "src": "/images/postmodern-8.jpg",
        "caption": "Humana Building"
      }
    ],
    "subgenres": [
      {
        "name": "Postmodernisme américain",
        "note": "Frontons Chippendale et couleurs pop"
      },
      {
        "name": "Postmodernisme civique",
        "note": "Collage de références classiques et industrielles"
      },
      {
        "name": "Néotraditionalisme",
        "note": "Réinterprétation contemporaine des centres anciens"
      }
    ],
    "moodKeywords": [
      "Ludique",
      "Ironique",
      "Coloré",
      "Narratif"
    ],
    "materials": [
      "Granit polychrome",
      "Stuc peint",
      "Verre miroir",
      "Néon"
    ],
    "palette": [
      {
        "name": "Rose pastel",
        "hex": "#D88D96"
      },
      {
        "name": "Turquoise 80s",
        "hex": "#4D9B98"
      },
      {
        "name": "Terre cuite",
        "hex": "#C67355"
      },
      {
        "name": "Crème",
        "hex": "#E8E0D4"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Portland Building",
        "location": "États-Unis, Royaume-Uni & Allemagne",
        "year": "1980"
      },
      {
        "name": "550 Madison Avenue",
        "location": "États-Unis, Royaume-Uni & Allemagne",
        "year": "1980"
      },
      {
        "name": "SIS Building",
        "location": "États-Unis, Royaume-Uni & Allemagne",
        "year": "1980"
      }
    ],
    "keyFigures": [
      "Robert Venturi",
      "Michael Graves",
      "Philip Johnson",
      "James Stirling"
    ],
    "innovation": "La réhabilitation du symbole, du contexte urbain et de la polychromie en façade."
  },
  {
    "id": "hightech",
    "index": 42,
    "period": "1975 — 2010",
    "shortYear": "1988",
    "name": "High-Tech",
    "subtitle": "Structure exposée, diagrids et verre tendu",
    "region": "Londres, Paris, Hong Kong & Japon",
    "summary": "Le bâtiment expose fièrement ses organes techniques (ascenseurs, conduites inox, treillis d’acier) et célèbre l’ingénierie de pointe par de vastes coques aérodynamiques.",
    "accentColor": "#7eb2d6",
    "images": [
      {
        "src": "/images/hightech-1.jpg",
        "caption": "Lloyd's building"
      },
      {
        "src": "/images/hightech-2.jpg",
        "caption": "30 St Mary Axe"
      },
      {
        "src": "/images/hightech-3.jpg",
        "caption": "HSBC Building (Hong Kong)"
      },
      {
        "src": "/images/hightech-4.jpg",
        "caption": "Louvre Pyramid"
      },
      {
        "src": "/images/hightech-5.jpg",
        "caption": "Sainsbury Centre for Visual Arts"
      },
      {
        "src": "/images/hightech-6.jpg",
        "caption": "Millau Viaduct"
      },
      {
        "src": "/images/hightech-7.jpg",
        "caption": "Kansai International Airport"
      },
      {
        "src": "/images/hightech-8.jpg",
        "caption": "Reichstag dome"
      }
    ],
    "subgenres": [
      {
        "name": "Bowellisme",
        "note": "Flux techniques et escaliers rejetés à l’extérieur"
      },
      {
        "name": "Diagrid",
        "note": "Maille triangulaire porteuse libérant les étages"
      },
      {
        "name": "Verre structurel",
        "note": "Pyramides et atriums suspendus à des câbles inox"
      }
    ],
    "moodKeywords": [
      "Précis",
      "Mécanique",
      "Cristallin",
      "Ingénierie"
    ],
    "materials": [
      "Acier inoxydable",
      "Verre extra-clair",
      "Aluminium",
      "Câbles tendus"
    ],
    "palette": [
      {
        "name": "Acier satiné",
        "hex": "#8A9AA8"
      },
      {
        "name": "Verre glacial",
        "hex": "#C6DCE6"
      },
      {
        "name": "Graphite",
        "hex": "#2F3640"
      },
      {
        "name": "Bleu tech",
        "hex": "#3C76A8"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Lloyd's building",
        "location": "Londres, Paris, Hong Kong & Japon",
        "year": "1988"
      },
      {
        "name": "30 St Mary Axe",
        "location": "Londres, Paris, Hong Kong & Japon",
        "year": "1988"
      },
      {
        "name": "HSBC Building (Hong Kong)",
        "location": "Londres, Paris, Hong Kong & Japon",
        "year": "1988"
      }
    ],
    "keyFigures": [
      "Norman Foster",
      "Richard Rogers",
      "Renzo Piano",
      "I. M. Pei"
    ],
    "innovation": "Les structures diagrid porteuses en façade et le verre suspendu par câbles tendus."
  },
  {
    "id": "deconstructivism",
    "index": 43,
    "period": "1988 — 2015",
    "shortYear": "1997",
    "name": "Déconstructivisme",
    "subtitle": "Titane plié, volumes fragmentés et cinétisme",
    "region": "Bilbao, Los Angeles, Berlin & Pékin",
    "summary": "La géométrie orthogonale vole en éclats grâce aux logiciels 3D : rubans de titane ondulants, éclats de verre inclinés et structures en porte-à-faux défiant visuellement l’équilibre.",
    "accentColor": "#8baec7",
    "images": [
      {
        "src": "/images/deconstructivism-1.jpg",
        "caption": "Guggenheim Museum Bilbao"
      },
      {
        "src": "/images/deconstructivism-2.jpg",
        "caption": "Walt Disney Concert Hall"
      },
      {
        "src": "/images/deconstructivism-3.jpg",
        "caption": "Dancing House"
      },
      {
        "src": "/images/deconstructivism-4.jpg",
        "caption": "Vitra Design Museum"
      },
      {
        "src": "/images/deconstructivism-5.jpg",
        "caption": "Seattle Central Library"
      },
      {
        "src": "/images/deconstructivism-6.jpg",
        "caption": "Royal Ontario Museum"
      },
      {
        "src": "/images/deconstructivism-7.jpg",
        "caption": "Fondation Louis Vuitton"
      },
      {
        "src": "/images/deconstructivism-8.jpg",
        "caption": "CCTV Headquarters"
      }
    ],
    "subgenres": [
      {
        "name": "Sculptural métallique",
        "note": "Rubans fluides en titane et inox (Gehry)"
      },
      {
        "name": "Fragmentation angulaire",
        "note": "Volumes brisés dynamiques (Libeskind)"
      },
      {
        "name": "Diagrammatique",
        "note": "Empilements programmatiques décalés (OMA)"
      }
    ],
    "moodKeywords": [
      "Cinétique",
      "Fragmenté",
      "Sculptural",
      "Audacieux"
    ],
    "materials": [
      "Titane brossé",
      "Acier inoxydable",
      "Verre facetté",
      "Zinc"
    ],
    "palette": [
      {
        "name": "Titane froid",
        "hex": "#9BAAB8"
      },
      {
        "name": "Bleu crépuscule",
        "hex": "#2B425B"
      },
      {
        "name": "Zinc",
        "hex": "#4B525A"
      },
      {
        "name": "Argent",
        "hex": "#DDE4EA"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Guggenheim Museum Bilbao",
        "location": "Bilbao, Los Angeles, Berlin & Pékin",
        "year": "1997"
      },
      {
        "name": "Walt Disney Concert Hall",
        "location": "Bilbao, Los Angeles, Berlin & Pékin",
        "year": "1997"
      },
      {
        "name": "Dancing House",
        "location": "Bilbao, Los Angeles, Berlin & Pékin",
        "year": "1997"
      }
    ],
    "keyFigures": [
      "Frank Gehry",
      "Daniel Libeskind",
      "Rem Koolhaas"
    ],
    "innovation": "La conception numérique aéronautique (CATIA/BIM) permettant des peaux doublement courbes."
  },
  {
    "id": "minimalism",
    "index": 44,
    "period": "1985 — 2026",
    "shortYear": "2004",
    "name": "Minimalisme & Régionalisme Critique",
    "subtitle": "Béton soyeux, silence, pierre et lumière pure",
    "region": "Japon, Suisse & Europe",
    "summary": "La matière réduite à son essence silencieuse : béton architectural d’une perfection soyeuse, fentes de lumière sculptée, pierre locale stratifiée et transparence apaisante.",
    "accentColor": "#a8b0b5",
    "images": [
      {
        "src": "/images/minimalism-1.jpg",
        "caption": "Church of the Light"
      },
      {
        "src": "/images/minimalism-2.jpg",
        "caption": "Chichu Art Museum"
      },
      {
        "src": "/images/minimalism-3.jpg",
        "caption": "21st Century Museum of Contemporary Art, Kanazawa"
      },
      {
        "src": "/images/minimalism-4.jpg",
        "caption": "Rolex Learning Center"
      },
      {
        "src": "/images/minimalism-5.jpg",
        "caption": "Kunsthaus Bregenz"
      },
      {
        "src": "/images/minimalism-6.jpg",
        "caption": "Kolumba"
      },
      {
        "src": "/images/minimalism-7.jpg",
        "caption": "Barcelona Museum of Contemporary Art"
      },
      {
        "src": "/images/minimalism-8.jpg",
        "caption": "New Museum"
      }
    ],
    "subgenres": [
      {
        "name": "Minimalisme japonais",
        "note": "Transparence extrême et finesse structurelle (SANAA)"
      },
      {
        "name": "Régionalisme critique",
        "note": "Ancrage profond dans la géologie et la lumière locale"
      },
      {
        "name": "Monolithique contemporain",
        "note": "Volumes purs en béton coulé sur site"
      }
    ],
    "moodKeywords": [
      "Silencieux",
      "Pur",
      "Tactile",
      "Poétique"
    ],
    "materials": [
      "Béton soyeux",
      "Quartzite",
      "Verre dépoli",
      "Bois clair"
    ],
    "palette": [
      {
        "name": "Gris Ando",
        "hex": "#9DA2A6"
      },
      {
        "name": "Pierre Vals",
        "hex": "#5D6664"
      },
      {
        "name": "Blanc pur",
        "hex": "#EFF1F0"
      },
      {
        "name": "Lumière chaude",
        "hex": "#E3D4B3"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Church of the Light",
        "location": "Japon, Suisse & Europe",
        "year": "2004"
      },
      {
        "name": "Chichu Art Museum",
        "location": "Japon, Suisse & Europe",
        "year": "2004"
      },
      {
        "name": "21st Century Museum of Contemporary Art, Kanazawa",
        "location": "Japon, Suisse & Europe",
        "year": "2004"
      }
    ],
    "keyFigures": [
      "Tadao Ando",
      "Peter Zumthor",
      "SANAA"
    ],
    "innovation": "La maîtrise tactile du béton ultra-lisse et de la lumière naturelle comme matériau principal."
  },
  {
    "id": "parametric",
    "index": 45,
    "period": "2005 — 2026",
    "shortYear": "2014",
    "name": "Paramétrique",
    "subtitle": "Courbes algorithmiques continues et résilles 3D",
    "region": "Bakou, Dubaï, Chine & Hambourg",
    "summary": "Générée par des algorithmes mathématiques continus, l’architecture paramétrique élimine toute arête brusque au profit de coques fluides, coupoles perforées filtrant la lumière et vagues de verre.",
    "accentColor": "#6da9cf",
    "images": [
      {
        "src": "/images/parametric-1.jpg",
        "caption": "Heydar Aliyev Center"
      },
      {
        "src": "/images/parametric-2.jpg",
        "caption": "Elbphilharmonie"
      },
      {
        "src": "/images/parametric-3.jpg",
        "caption": "Vessel (structure)"
      },
      {
        "src": "/images/parametric-4.jpg",
        "caption": "Leeza SOHO"
      },
      {
        "src": "/images/parametric-5.jpg",
        "caption": "Morpheus (hotel)"
      },
      {
        "src": "/images/parametric-6.jpg",
        "caption": "Louvre Abu Dhabi"
      },
      {
        "src": "/images/parametric-7.jpg",
        "caption": "Galaxy SOHO"
      },
      {
        "src": "/images/parametric-8.jpg",
        "caption": "Museum of the Future"
      }
    ],
    "subgenres": [
      {
        "name": "Paramétrisme fluide",
        "note": "Topographies continues sans angle droit (Zaha Hadid)"
      },
      {
        "name": "Résille perforée",
        "note": "Coupoles filtrant le soleil comme un moucharabieh 3D"
      },
      {
        "name": "Blobitecture",
        "note": "Enveloppes organiques gonflées générées par code"
      }
    ],
    "moodKeywords": [
      "Fluide",
      "Algorithmique",
      "Futuriste",
      "Sculptural"
    ],
    "materials": [
      "Aluminium anodisé",
      "Fibre de verre",
      "Verre courbé",
      "Acier robotisé"
    ],
    "palette": [
      {
        "name": "Blanc fluide",
        "hex": "#EAECEB"
      },
      {
        "name": "Bleu futur",
        "hex": "#4B82A8"
      },
      {
        "name": "Cuivre Vessel",
        "hex": "#B87654"
      },
      {
        "name": "Argent",
        "hex": "#C6CDD4"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Heydar Aliyev Center",
        "location": "Bakou, Dubaï, Chine & Hambourg",
        "year": "2014"
      },
      {
        "name": "Elbphilharmonie",
        "location": "Bakou, Dubaï, Chine & Hambourg",
        "year": "2014"
      },
      {
        "name": "Vessel (structure)",
        "location": "Bakou, Dubaï, Chine & Hambourg",
        "year": "2014"
      }
    ],
    "keyFigures": [
      "Zaha Hadid Architects",
      "MAD Architects",
      "Jean Nouvel"
    ],
    "innovation": "La modélisation algorithmique (Grasshopper/Rhino) pilotant la fabrication robotisée."
  },
  {
    "id": "biophilic",
    "index": 46,
    "period": "2012 — 2026+",
    "shortYear": "2026",
    "name": "Biophilique, Bois CLT & IA",
    "subtitle": "Forêts verticales, serres géantes et bas-carbone",
    "region": "Singapour, Milan, Scandinavie & Mondial",
    "summary": "L’horizon le plus récent réunit urgence écologique, intelligence artificielle et vivant : tours-forêts rafraîchissant la ville, gratte-ciel en bois massif lamellé-croisé (CLT) et jardins-dômes.",
    "accentColor": "#6fbf8a",
    "images": [
      {
        "src": "/images/biophilic-1.jpg",
        "caption": "Bosco Verticale"
      },
      {
        "src": "/images/biophilic-2.jpg",
        "caption": "Gardens by the Bay"
      },
      {
        "src": "/images/biophilic-3.jpg",
        "caption": "Jewel Changi Airport"
      },
      {
        "src": "/images/biophilic-4.jpg",
        "caption": "One Central Park"
      },
      {
        "src": "/images/biophilic-5.jpg",
        "caption": "CopenHill"
      },
      {
        "src": "/images/biophilic-6.jpg",
        "caption": "The Shard"
      },
      {
        "src": "/images/biophilic-7.jpg",
        "caption": "Mjøstårnet"
      },
      {
        "src": "/images/biophilic-8.jpg",
        "caption": "Oasia Hotel Downtown"
      }
    ],
    "subgenres": [
      {
        "name": "Forêts verticales",
        "note": "Façades habitées par des centaines d’arbres (Boeri)"
      },
      {
        "name": "Mass Timber / CLT",
        "note": "Tours contemporaines en bois lamellé-croisé"
      },
      {
        "name": "Solarpunk & IA générative",
        "note": "Optimisation énergétique et bio-inspiration totale"
      }
    ],
    "moodKeywords": [
      "Régénératif",
      "Vivant",
      "Bas-carbone",
      "Solarpunk"
    ],
    "materials": [
      "Bois massif CLT",
      "Végétation intégrée",
      "Verre solaire",
      "Terre 3D"
    ],
    "palette": [
      {
        "name": "Vert canopée",
        "hex": "#5EA87A"
      },
      {
        "name": "Bois CLT",
        "hex": "#C8A882"
      },
      {
        "name": "Brume verre",
        "hex": "#D7E3DC"
      },
      {
        "name": "Terre cuite",
        "hex": "#B48870"
      }
    ],
    "iconicBuildings": [
      {
        "name": "Bosco Verticale",
        "location": "Singapour, Milan, Scandinavie & Mondial",
        "year": "2026"
      },
      {
        "name": "Gardens by the Bay",
        "location": "Singapour, Milan, Scandinavie & Mondial",
        "year": "2026"
      },
      {
        "name": "Jewel Changi Airport",
        "location": "Singapour, Milan, Scandinavie & Mondial",
        "year": "2026"
      }
    ],
    "keyFigures": [
      "Stefano Boeri",
      "Bjarke Ingels (BIG)",
      "Kengo Kuma"
    ],
    "innovation": "La construction bas-carbone en bois massif (CLT), l’impression 3D terre et les façades vivantes."
  }
];
