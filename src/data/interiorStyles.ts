export type InteriorCategory =
  | 'royal-historic'
  | 'artistic-glam'
  | 'modern-midcentury'
  | 'organic-zen'
  | 'industrial-urban'
  | 'global-craft'
  | 'retro-coastal';

export interface InteriorReferenceLink {
  label: string;
  url: string;
  kind: 'magazine' | 'museum' | 'archive' | 'studio';
  note: string;
}

export interface InteriorGalleryImage {
  src: string;
  caption: string;
}

export interface InteriorPaletteSwatch {
  name: string;
  hex: string;
}

export interface InteriorStyle {
  id: string;
  index: number;
  name: string;
  englishName: string;
  tagline: string;
  era: string;
  origin: string;
  category: InteriorCategory;
  categoryLabel: string;
  aspect: 'portrait' | 'square' | 'landscape';
  accentColor: string;
  image: string;
  images: InteriorGalleryImage[];
  summary: string;
  principles: string[];
  materials: string[];
  iconicFurniture: string[];
  lightingMood: string;
  keywords: string[];
  palette: InteriorPaletteSwatch[];
  references: InteriorReferenceLink[];
  useCases: string[];
}

export interface InteriorCuratedHub {
  name: string;
  url: string;
  tagline: string;
  category: string;
}

export const INTERIOR_CATEGORIES: { id: 'all' | InteriorCategory; label: string }[] = [
  { id: 'all', label: 'Tous' },
  { id: 'royal-historic', label: 'Classique & Palais' },
  { id: 'artistic-glam', label: 'Art Déco, Glam & Maximalisme' },
  { id: 'modern-midcentury', label: 'Moderne, Mid-Century & Minimal' },
  { id: 'organic-zen', label: 'Zen, Organique & Nature' },
  { id: 'industrial-urban', label: 'Industriel, Loft & Atmosphérique' },
  { id: 'global-craft', label: 'Monde & Savoir-Faire' },
  { id: 'retro-coastal', label: 'Rétro, Futurisme & Art de Vivre' },
];

export const INTERIOR_INSPIRATION_HUBS: InteriorCuratedHub[] = [
  {
    name: 'Architectural Digest',
    url: 'https://www.architecturaldigest.com',
    tagline: 'La référence internationale des intérieurs d’exception, palais et créateurs AD100',
    category: 'Revue Mondiale',
  },
  {
    name: 'AD France',
    url: 'https://www.admagazine.fr',
    tagline: 'Décoration, appartements haussmanniens, maisons d’architectes et haute déco française',
    category: 'Haute Déco',
  },
  {
    name: 'Dezeen Interiors',
    url: 'https://www.dezeen.com/interiors/',
    tagline: 'Actualité mondiale de l’architecture intérieure contemporaine et expérimentale',
    category: 'Architecture',
  },
  {
    name: 'The World of Interiors',
    url: 'https://www.worldofinteriors.com',
    tagline: 'Le magazine culte des demeures historiques, maisons d’artistes et intérieurs singuliers',
    category: 'Patrimoine & Art',
  },
  {
    name: 'ArchDaily Interiors',
    url: 'https://www.archdaily.com/category/interior-design',
    tagline: 'Base de données architecturale avec plans, matériaux et projets détaillés',
    category: 'Technique & Plans',
  },
  {
    name: 'Yellowtrace',
    url: 'https://www.yellowtrace.com.au',
    tagline: 'Curation pointue d’espaces contemporains, hôtels-boutiques et matériaux sculpturaux',
    category: 'Curation',
  },
  {
    name: 'The Local Project',
    url: 'https://thelocalproject.com.au',
    tagline: 'Reportages photographiques et vidéos de maisons minimalistes, organiques et chaleureuses',
    category: 'Organique & Minimal',
  },
  {
    name: 'Musée des Arts Décoratifs',
    url: 'https://madparis.fr',
    tagline: 'Du Moyen Âge au design contemporain : salles historiques et collections majeures à Paris',
    category: 'Musée',
  },
];

const RAW_INTERIOR_STYLES: Omit<InteriorStyle, 'index'>[] = [
  {
    "id": "rococo",
    "name": "Rococo (Louis XV)",
    "englishName": "French Rococo Interior",
    "tagline": "Boiseries dorées asymétriques, pastels poudrés, rocaille et grâce théâtrale",
    "era": "1730–1770 · Siècle des Lumières",
    "origin": "France · Paris & Versailles",
    "category": "royal-historic",
    "categoryLabel": "Classique & Palais",
    "aspect": "portrait",
    "accentColor": "#e2b887",
    "summary": "Né en France sous Louis XV en réaction à la solennité du Baroque, le Rococo transforme les salons en écrins intimes d’une légèreté virtuose. Les angles droits disparaissent au profit de courbes en C et en S, de coquilles rocaille, de miroirs trumeaux et de stucs dorés sur fonds pastel.",
    "principles": [
      "Asymétrie délicate inspirée des coquillages, volutes végétales et rinceaux",
      "Boiseries peintes en blanc cassé, vert céladon ou rose poudré rehaussées d’or",
      "Jeux de miroirs face à face pour démultiplier la lumière des bougies",
      "Intimité aristocratique des boudoirs et salons de conversation"
    ],
    "materials": [
      "Boiseries sculptées et dorées à la feuille",
      "Stuc et plâtre mouluré",
      "Soie damassée & brocart",
      "Marbre de Carrare",
      "Cristal de Bohême"
    ],
    "iconicFurniture": [
      "Fauteuil Bergère et Cabriolet Louis XV à pieds galbés",
      "Commode tombeau en marqueterie et bronzes dorés",
      "Lustre cage à pampilles de cristal",
      "Console rocaille surmontée d’un miroir trumeau"
    ],
    "lightingMood": "Lumière douce et scintillante réfléchie par les ors, les miroirs et les pampilles de cristal.",
    "keywords": [
      "Rocaille",
      "Louis XV",
      "Dorures",
      "Pastel",
      "Boiseries"
    ],
    "palette": [
      {
        "name": "Or Feuille",
        "hex": "#d4af6a"
      },
      {
        "name": "Rose Pompadour",
        "hex": "#dfabb0"
      },
      {
        "name": "Vert Céladon",
        "hex": "#b7c9be"
      },
      {
        "name": "Crème Stuc",
        "hex": "#f4efe6"
      }
    ],
    "references": [
      {
        "label": "Château de Versailles — Appartements",
        "url": "https://www.chateauversailles.fr",
        "kind": "museum",
        "note": "Chefs-d’œuvre absolus des boiseries et salons Louis XV"
      },
      {
        "label": "The Met — Rococo Decorative Arts",
        "url": "https://www.metmuseum.org/toah/hd/roco/hd_roco.htm",
        "kind": "museum",
        "note": "Essai historique et pièces de mobilier rococo de la collection du Met"
      },
      {
        "label": "Musée des Arts Décoratifs (MAD)",
        "url": "https://madparis.fr",
        "kind": "museum",
        "note": "Salles reconstituées du XVIIIe siècle français à Paris"
      }
    ],
    "useCases": [
      "Salons de réception",
      "Suites palatiales",
      "Boutiques haute parfumerie",
      "Hôtels particuliers"
    ],
    "image": "/images/interior/rococo-1.jpg",
    "images": [
      {
        "src": "/images/interior/rococo-1.jpg",
        "caption": "French Rococo Interior Design Style Guide"
      },
      {
        "src": "/images/interior/rococo-2.jpg",
        "caption": "Elegant French Rococo Living Room Design with Pastel Colors | Rococo ..."
      },
      {
        "src": "/images/interior/rococo-3.jpg",
        "caption": "Louis XV / Rococo style salon | Castle orgeval, Napoleon throne room ..."
      },
      {
        "src": "/images/interior/rococo-4.jpg",
        "caption": "Modern French Rococo Living Room | French rococo, Rococo interior ..."
      },
      {
        "src": "/images/interior/rococo-5.jpg",
        "caption": "Rococo Interior Design Style from Our Guide | Rococo deco, Rococo…"
      },
      {
        "src": "/images/interior/rococo-6.jpg",
        "caption": "Rococo Interior Design | Light, Ornate, Delicate, Pastel Colors"
      },
      {
        "src": "/images/interior/rococo-7.jpg",
        "caption": "French Rococo Interior Design Style Guide"
      },
      {
        "src": "/images/interior/rococo-8.jpg",
        "caption": "French Rococo Interior Design Style Guide"
      }
    ]
  },
  {
    "id": "baroque-interior",
    "name": "Baroque Intérieur",
    "englishName": "Grand Baroque Interior",
    "tagline": "Fastes monarchiques, marbres polychromes, ors profonds et clair-obscur dramatique",
    "era": "1600–1730 · Grand Siècle",
    "origin": "Italie & France · Rome & Versailles",
    "category": "royal-historic",
    "categoryLabel": "Classique & Palais",
    "aspect": "landscape",
    "accentColor": "#c9963b",
    "summary": "Expression de la puissance royale et ecclésiastique, l’intérieur baroque cherche l’émerveillement total. Les volumes sont monumentaux, les plafonds peints en trompe-l’œil ouvrent sur le ciel et les matériaux précieux — marbres veinés, velours cramoisi, ébène et bronze doré — orchestrent une mise en scène grandiose.",
    "principles": [
      "Symétrie axiale rigoureuse et perspectives théâtrales en enfilade",
      "Plafonds voûtés ornés de fresques, caissons et stucs en haut-relief",
      "Contraste dramatique entre bois sombres, velours profonds et dorures",
      "Mobilier massif à sculptures opulentes et marqueterie Boulle"
    ],
    "materials": [
      "Marbres polychromes",
      "Bronze doré",
      "Velours de Gênes cramoisi",
      "Ébène & écaille de tortue",
      "Fresques et stucs"
    ],
    "iconicFurniture": [
      "Cabinet en marqueterie Boulle (laiton et écaille)",
      "Lit à baldaquin drapé de damas et passementeries",
      "Fauteuil d’apparat à haut dossier et pieds tournés",
      "Torchères sculptées et grands lustres en bronze doré"
    ],
    "lightingMood": "Clair-obscur théâtral, faisceaux rasants et éclats dorés sur fonds sombres.",
    "keywords": [
      "Baroque",
      "Louis XIV",
      "Marbre",
      "Velours",
      "Théâtral"
    ],
    "palette": [
      {
        "name": "Or Impérial",
        "hex": "#c9963b"
      },
      {
        "name": "Rouge Cramoisi",
        "hex": "#7a1f2b"
      },
      {
        "name": "Ébène Profond",
        "hex": "#1d1816"
      },
      {
        "name": "Marbre Crème",
        "hex": "#e8dfd1"
      }
    ],
    "references": [
      {
        "label": "Galerie des Glaces — Versailles",
        "url": "https://www.chateauversailles.fr/decouvrir/domaine/chateau/galerie-glaces",
        "kind": "museum",
        "note": "Manifeste ultime de l’intérieur baroque français"
      },
      {
        "label": "Victoria & Albert Museum — Baroque",
        "url": "https://www.vam.ac.uk",
        "kind": "museum",
        "note": "Collections d’arts décoratifs et intérieurs européens du XVIIe siècle"
      },
      {
        "label": "Architectural Digest — Baroque Style",
        "url": "https://www.architecturaldigest.com",
        "kind": "magazine",
        "note": "Interprétations contemporaines et restaurations de palais baroques"
      }
    ],
    "useCases": [
      "Galeries d’apparat",
      "Salles à manger formelles",
      "Hôtels historiques",
      "Théâtres & opéras"
    ],
    "image": "/images/interior/baroque-interior-1.jpg",
    "images": [
      {
        "src": "/images/interior/baroque-interior-1.jpg",
        "caption": "Palace Interior with Ornate Decor and Marble Table | Ornate palace ..."
      },
      {
        "src": "/images/interior/baroque-interior-2.jpg",
        "caption": "Baroque Interior Design"
      },
      {
        "src": "/images/interior/baroque-interior-3.jpg",
        "caption": "Palace interior gold | Victoria aesthetic home decor, French style ..."
      },
      {
        "src": "/images/interior/baroque-interior-4.jpg",
        "caption": "Baroque-Style Living Room with Intricate Gold Accents | Baroque ..."
      },
      {
        "src": "/images/interior/baroque-interior-5.jpg",
        "caption": "Pin by Arvid Johannessen on Architecture | Baroque interior design ..."
      },
      {
        "src": "/images/interior/baroque-interior-6.jpg",
        "caption": "Baroque Interior Design | Baroque interior design, Baroque interior ..."
      },
      {
        "src": "/images/interior/baroque-interior-7.jpg",
        "caption": "Baroque Interior Design | Baroque interior design, Baroque interior ..."
      },
      {
        "src": "/images/interior/baroque-interior-8.jpg",
        "caption": "Pin by Fadbala on soft feminine | Classical house, Baroque…"
      }
    ]
  },
  {
    "id": "neoclassical-louis16",
    "name": "Néoclassique (Louis XVI)",
    "englishName": "Neoclassical Louis XVI",
    "tagline": "Symétrie antique, cannelures droites, médaillons et retenue aristocratique",
    "era": "1765–1795 · Retour à l’Antique",
    "origin": "France & Europe",
    "category": "royal-historic",
    "categoryLabel": "Classique & Palais",
    "aspect": "portrait",
    "accentColor": "#9ab3c4",
    "summary": "Inspiré par les fouilles de Pompéi et d’Herculanum, le style Néoclassique apaise l’exubérance rococo. Les lignes redeviennent droites, les colonnes cannelées rythment les murs, et l’ornementation — rubans, guirlandes de laurier, médaillons — s’exprime avec une grâce mesurée et lumineuse.",
    "principles": [
      "Retour à la géométrie pure, aux lignes droites et à la symétrie rigoureuse",
      "Motifs gréco-romains : cannelures, grecques, rosaces et médaillons ovales",
      "Palette douce et aristocratique de gris perle, bleu Trianon et blanc cassé",
      "Équilibre subtil entre rigueur architecturale et confort raffiné"
    ],
    "materials": [
      "Pierre calcaire & marbre blanc",
      "Acajou & noyer peint",
      "Soie rayée & toile de Jouy",
      "Laiton finement ciselé",
      "Parquet Versailles"
    ],
    "iconicFurniture": [
      "Fauteuil médaillon Louis XVI à pieds fuselés cannelés",
      "Secrétaire à abattant aux angles droits",
      "Cheminée en marbre blanc à pilastres",
      "Guéridon rond à galerie de laiton"
    ],
    "lightingMood": "Clarté équilibrée et matinale mettant en valeur les reliefs fins des moulures.",
    "keywords": [
      "Louis XVI",
      "Médaillon",
      "Symétrie",
      "Cannelures",
      "Trianon"
    ],
    "palette": [
      {
        "name": "Bleu Trianon",
        "hex": "#8ca6b8"
      },
      {
        "name": "Gris Perle",
        "hex": "#d5d3cd"
      },
      {
        "name": "Blanc Craie",
        "hex": "#f5f3ee"
      },
      {
        "name": "Laiton Doux",
        "hex": "#c4a66a"
      }
    ],
    "references": [
      {
        "label": "Petit Trianon — Versailles",
        "url": "https://www.chateauversailles.fr/decouvrir/domaine/domaine-trianon/petit-trianon",
        "kind": "museum",
        "note": "Archétype absolu de l’architecture intérieure néoclassique"
      },
      {
        "label": "The Met — Neoclassicism",
        "url": "https://www.metmuseum.org/toah/hd/neoc_1/hd_neoc_1.htm",
        "kind": "museum",
        "note": "Histoire et mobilier du mouvement néoclassique européen"
      },
      {
        "label": "AD France — Style Néoclassique",
        "url": "https://www.admagazine.fr",
        "kind": "magazine",
        "note": "Rénovations contemporaines d’appartements néoclassiques"
      }
    ],
    "useCases": [
      "Appartements classiques",
      "Salons lumineux",
      "Chambres élégantes",
      "Bureaux de direction"
    ],
    "image": "/images/interior/neoclassical-louis16-1.jpg",
    "images": [
      {
        "src": "/images/interior/neoclassical-louis16-1.jpg",
        "caption": "French Neoclassical / Louis XVI | Neoclassical interior, Luxury ..."
      },
      {
        "src": "/images/interior/neoclassical-louis16-2.jpg",
        "caption": "Louis Xvi Living Room Furniture - livingroom"
      },
      {
        "src": "/images/interior/neoclassical-louis16-3.jpg",
        "caption": "Louis XVI paneled room with Louis XV sofas. | Luxury homes interior ..."
      },
      {
        "src": "/images/interior/neoclassical-louis16-4.jpg",
        "caption": "Louis XVI Style Interior"
      },
      {
        "src": "/images/interior/neoclassical-louis16-5.jpg",
        "caption": "Louis Xvi Living Room Furniture - livingroom"
      },
      {
        "src": "/images/interior/neoclassical-louis16-6.jpg",
        "caption": "(#22) A carved and painted salon suite, Louis XVI, late 18th century ..."
      },
      {
        "src": "/images/interior/neoclassical-louis16-7.jpg",
        "caption": "Neo-Classical Living Room with Chandelier | Blue french living room ..."
      },
      {
        "src": "/images/interior/neoclassical-louis16-8.jpg",
        "caption": "5 Luxurious Interiors Inspired by Louis-Era French Design | Luxurious ..."
      }
    ]
  },
  {
    "id": "empire",
    "name": "Style Empire",
    "englishName": "French Empire Interior",
    "tagline": "Fastes napoléoniens, acajou massif, bronzes dorés et symboles impériaux",
    "era": "1804–1815 · Premier Empire",
    "origin": "France · Percier & Fontaine",
    "category": "royal-historic",
    "categoryLabel": "Classique & Palais",
    "aspect": "square",
    "accentColor": "#b8862d",
    "summary": "Codifié par les architectes Percier et Fontaine pour Napoléon Ier, le style Empire affirme une majesté romaine et égyptienne. L’acajou sombre aux surfaces planes met en valeur des bronzes dorés d’une précision militaire : aigles, abeilles, cygnes, sphinx et couronnes de laurier.",
    "principles": [
      "Volumes architecturaux solennels et silhouettes géométriques puissantes",
      "Contrastes francs entre acajou verni sombre et bronzes dorés brillants",
      "Draperies spectaculaires en tentes militaires ou tentures plissées",
      "Iconographie impériale et égyptomania héritée de la campagne d’Égypte"
    ],
    "materials": [
      "Acajou massif de Cuba",
      "Bronze doré au mercure",
      "Soierie vert empire & or",
      "Porphyre & marbre vert de mer",
      "Satin broché"
    ],
    "iconicFurniture": [
      "Lit bateau en acajou massif",
      "Fauteuil à accoudoirs en cols de cygne ou pieds sabre",
      "Guéridon tripode à griffes de lion",
      "Psyché (grand miroir basculant sur pied)"
    ],
    "lightingMood": "Éclat solennel des candélabres et lustres montgolfière sur soieries satinées.",
    "keywords": [
      "Napoléon",
      "Acajou",
      "Bronze Doré",
      "Cygne",
      "Impérial"
    ],
    "palette": [
      {
        "name": "Vert Empire",
        "hex": "#1f4734"
      },
      {
        "name": "Acajou Verni",
        "hex": "#4a1f18"
      },
      {
        "name": "Or Bruni",
        "hex": "#c89b3c"
      },
      {
        "name": "Crème Soie",
        "hex": "#ede4d3"
      }
    ],
    "references": [
      {
        "label": "Château de Malmaison",
        "url": "https://musees-nationaux-malmaison.fr",
        "kind": "museum",
        "note": "Résidence de Joséphine et Napoléon, vitrine intacte du style Empire"
      },
      {
        "label": "Château de Fontainebleau",
        "url": "https://www.chateaudefontainebleau.fr",
        "kind": "museum",
        "note": "Salle du Trône et appartements impériaux de Napoléon Ier"
      },
      {
        "label": "Mobilier National",
        "url": "https://www.mobiliernational.culture.gouv.fr",
        "kind": "archive",
        "note": "Archives officielles des commandes impériales de mobilier"
      }
    ],
    "useCases": [
      "Bibliothèques d’apparat",
      "Salles à manger solennelles",
      "Bureaux historiques",
      "Ambassades & hôtels"
    ],
    "image": "/images/interior/empire-1.jpg",
    "images": [
      {
        "src": "/images/interior/empire-1.jpg",
        "caption": "Interior Design; Directoire, French Empire | Architecte interieur ..."
      },
      {
        "src": "/images/interior/empire-2.jpg",
        "caption": "Louis XVI Carved and Painted Salon Suite"
      },
      {
        "src": "/images/interior/empire-3.jpg",
        "caption": "35 Salon ideas | french furniture, french decor, furniture"
      },
      {
        "src": "/images/interior/empire-4.jpg",
        "caption": "Intérieur du salon de musique de Joséphine à Malmaison - Musée…"
      },
      {
        "src": "/images/interior/empire-5.jpg",
        "caption": "🌊🌊🌊 | French style furniture, Victorian interiors, Empire design"
      },
      {
        "src": "/images/interior/empire-6.jpg",
        "caption": "An Empire salon or possibly a dining room. | French doors interior ..."
      },
      {
        "src": "/images/interior/empire-7.jpg",
        "caption": "Salas muy imponentes - Diseño de Interiores | French empire style ..."
      },
      {
        "src": "/images/interior/empire-8.jpg",
        "caption": "French Style Classic Interior Decor | Louis xv room decor, Louis xv ..."
      }
    ]
  },
  {
    "id": "haussmannian",
    "name": "Haussmannien Parisien",
    "englishName": "Parisian Haussmann Apartment",
    "tagline": "Parquet point de Hongrie, moulures blanches, cheminées en marbre et chic intemporel",
    "era": "1853–1900 → Intemporel",
    "origin": "France · Paris",
    "category": "royal-historic",
    "categoryLabel": "Classique & Palais",
    "aspect": "portrait",
    "accentColor": "#d8cfc2",
    "summary": "Symbole mondial de l’élégance parisienne, l’appartement haussmannien associe une enveloppe architecturale classique — hauteurs sous plafond de 3,20 m, cimaises, rosaces et cheminées en marbre — à une liberté totale d’aménagement contemporain où les pièces de design dialoguent avec le XIXe siècle.",
    "principles": [
      "Pièces de réception en enfilade baignées de lumière par de hautes portes-fenêtres",
      "Sols en parquet chêne point de Hongrie ou bâtons rompus",
      "Murs blancs rythmés par des soubassements, moulures et corniches",
      "Dialogue raffiné entre architecture ancienne et mobilier design contemporain"
    ],
    "materials": [
      "Parquet chêne point de Hongrie",
      "Plâtre mouluré blanc",
      "Marbre noir ou blanc veiné",
      "Laiton patiné",
      "Lin & velours"
    ],
    "iconicFurniture": [
      "Cheminée en marbre surmontée d’un grand miroir doré Louis-Philippe",
      "Canapé contemporain sculptural (Togo, Camaleonda ou bouclé)",
      "Table en marbre ou bois brut entourée de chaises vintage",
      "Suspensions iconiques (Vertigo, Flos ou lustre ancien revisité)"
    ],
    "lightingMood": "Lumière parisienne diffuse filtrant à travers des voilages blancs sur parquet chaud.",
    "keywords": [
      "Paris",
      "Parquet Hongrie",
      "Moulures",
      "Cheminée",
      "Chic"
    ],
    "palette": [
      {
        "name": "Blanc Haussmann",
        "hex": "#f3f1ec"
      },
      {
        "name": "Chêne Miel",
        "hex": "#b78d5c"
      },
      {
        "name": "Marbre Gris",
        "hex": "#7f8286"
      },
      {
        "name": "Laiton Vieilli",
        "hex": "#bfa065"
      }
    ],
    "references": [
      {
        "label": "AD France — Appartements Parisiens",
        "url": "https://www.admagazine.fr/architecture/appartements",
        "kind": "magazine",
        "note": "Sélection d’appartements haussmanniens revisités par les plus grands décorateurs"
      },
      {
        "label": "Milk Decoration",
        "url": "https://www.milkdecoration.com",
        "kind": "magazine",
        "note": "Intérieurs parisiens mêlant patrimoine haussmannien et design contemporain"
      },
      {
        "label": "The Socialite Family",
        "url": "https://www.thesocialitefamily.com",
        "kind": "studio",
        "note": "L’art de vivre parisien moderne entre vintage italien et moulures"
      }
    ],
    "useCases": [
      "Appartements urbains",
      "Salons de réception",
      "Showrooms mode",
      "Bureaux créatifs"
    ],
    "image": "/images/interior/haussmannian-1.jpg",
    "images": [
      {
        "src": "/images/interior/haussmannian-1.jpg",
        "caption": "A Stylish Haussmannian Apartment in Paris | Parisian living room ..."
      },
      {
        "src": "/images/interior/haussmannian-2.jpg",
        "caption": "Pin on For the Home | Paris apartment interiors, Dream house interior ..."
      },
      {
        "src": "/images/interior/haussmannian-3.jpg",
        "caption": "Parisian Apartment Interior Design | Haussmann Style Living Room 🇫🇷 ..."
      },
      {
        "src": "/images/interior/haussmannian-4.jpg",
        "caption": "Haussmann era Paris apartment | Parisian living room, Parisian…"
      },
      {
        "src": "/images/interior/haussmannian-5.jpg",
        "caption": "HAUSSMANN I - Parisian Apartment on Behance | Paris apartment…"
      },
      {
        "src": "/images/interior/haussmannian-6.jpg",
        "caption": "48 Paris Haussmann Apartment ideas | house interior, interior design ..."
      },
      {
        "src": "/images/interior/haussmannian-7.jpg",
        "caption": "Transform Your Minimalist Living Room with Stunning Wall Colors ..."
      },
      {
        "src": "/images/interior/haussmannian-8.jpg",
        "caption": "Elegant Haussmann, Paris - Images | The Interior Archive | Parisian ..."
      }
    ]
  },
  {
    "id": "victorian",
    "name": "Victorien",
    "englishName": "Victorian Parlor Interior",
    "tagline": "Opulence textile, papiers peints fleuris, bois sombres et cabinets de curiosités",
    "era": "1837–1901 · Ère Victorienne",
    "origin": "Royaume-Uni",
    "category": "royal-historic",
    "categoryLabel": "Classique & Palais",
    "aspect": "portrait",
    "accentColor": "#8b3a4a",
    "summary": "Né de l’essor industriel britannique, l’intérieur victorien célèbre l’abondance, le confort feutré et le goût de la collection. Chaque surface est habillée : papiers peints William Morris, tapis persans, rideaux lourds à embrasses, vitrines remplies d’objets rapportés de voyages et bois profondément sculptés.",
    "principles": [
      "Horreur du vide : superposition généreuse de textiles, cadres et objets",
      "Couleurs riches et profondes (bordeaux, vert bouteille, bleu paon, prune)",
      "Papiers peints botaniques ou damassés et boiseries foncées",
      "Confort capitonné et atmosphère chaleureuse de salon anglais"
    ],
    "materials": [
      "Acajou & noyer sombre",
      "Velours capitonné",
      "Papiers peints imprimés",
      "Laiton & fonte",
      "Vitraux colorés"
    ],
    "iconicFurniture": [
      "Canapé Chesterfield ou banquette capitonnée en velours",
      "Bibliothèque vitrée et cabinet de curiosités",
      "Fauteuil crapaud à franges et passementerie",
      "Cheminée victorienne à carreaux de faïence émaillés"
    ],
    "lightingMood": "Lueur tamisée et enveloppante des lampes à abat-jour frangé et appliques en laiton.",
    "keywords": [
      "Victorien",
      "Capitonné",
      "Papiers Peints",
      "Curiosités",
      "Anglais"
    ],
    "palette": [
      {
        "name": "Bordeaux Velours",
        "hex": "#6e2230"
      },
      {
        "name": "Vert Bouteille",
        "hex": "#214235"
      },
      {
        "name": "Noyer Sombre",
        "hex": "#3b2419"
      },
      {
        "name": "Or Patiné",
        "hex": "#c69c53"
      }
    ],
    "references": [
      {
        "label": "V&A — Victorian Interior Design",
        "url": "https://www.vam.ac.uk/collections/victorian",
        "kind": "museum",
        "note": "Archives de référence du mobilier, textiles et papiers peints victoriens"
      },
      {
        "label": "House & Garden UK",
        "url": "https://www.houseandgarden.co.uk",
        "kind": "magazine",
        "note": "Maisons victoriennes londoniennes restaurées avec brio"
      },
      {
        "label": "William Morris Gallery",
        "url": "https://www.wmgallery.org.uk",
        "kind": "museum",
        "note": "Motifs textiles et papiers peints emblématiques du XIXe siècle anglais"
      }
    ],
    "useCases": [
      "Maisons de ville",
      "Salons feutrés",
      "Bars à cocktails",
      "Bibliothèques & clubs"
    ],
    "image": "/images/interior/victorian-1.jpg",
    "images": [
      {
        "src": "/images/interior/victorian-1.jpg",
        "caption": "Discover 12 Parlor ideas | victorian house interiors, victorian living ..."
      },
      {
        "src": "/images/interior/victorian-2.jpg",
        "caption": "Victorian Parlor | Victorian interior, Victorian homes, Victorian rooms"
      },
      {
        "src": "/images/interior/victorian-3.jpg",
        "caption": "Antique Interior Design"
      },
      {
        "src": "/images/interior/victorian-4.jpg",
        "caption": "1000+ images about Victorian Interior on Pinterest | Victorian ..."
      },
      {
        "src": "/images/interior/victorian-5.jpg",
        "caption": "Discover 12 Parlor ideas | victorian house interiors, victorian living ..."
      },
      {
        "src": "/images/interior/victorian-6.jpg",
        "caption": "Discover 12 Parlor and victorian interior ideas on this Pinterest…"
      },
      {
        "src": "/images/interior/victorian-7.jpg",
        "caption": "Elegant Victorian Parlor Ideas for a Timeless Home"
      },
      {
        "src": "/images/interior/victorian-8.jpg",
        "caption": "Victorian Wallpaper Sitting Room Traditional - | Victorian living room ..."
      }
    ]
  },
  {
    "id": "georgian",
    "name": "Géorgien",
    "englishName": "Georgian Interior",
    "tagline": "Proportions palladiennes, boiseries peintes, fenêtres à guillotine et élégance britannique",
    "era": "1714–1830 · Angleterre Géorgienne",
    "origin": "Royaume-Uni · Londres & Bath",
    "category": "royal-historic",
    "categoryLabel": "Classique & Palais",
    "aspect": "landscape",
    "accentColor": "#6f8c7a",
    "summary": "Inspiré par Andrea Palladio et Robert Adam, l’intérieur géorgien incarne l’équilibre architectural anglais. Ses pièces aux proportions mathématiques parfaites, ses hautes fenêtres à guillotine et ses boiseries peintes en vert sauge, bleu canard ou pierre offrent un cadre d’une distinction sereine.",
    "principles": [
      "Proportions classiques rigoureuses héritées de la Renaissance palladienne",
      "Boiseries murales peintes (paneling) du sol au plafond dans des tons mats",
      "Grandes fenêtres à petits carreaux (sash windows) apportant une lumière franche",
      "Ébénisterie fine signée Chippendale, Hepplewhite et Sheraton"
    ],
    "materials": [
      "Boiseries en pin peint mat",
      "Acajou & noyer ciré",
      "Pierre de Portland",
      "Lin & soie anglaise",
      "Tapis d’Aubusson ou persans"
    ],
    "iconicFurniture": [
      "Chaises Chippendale à dossier ajouré",
      "Fauteuil à oreilles (Wingback chair)",
      "Bibliothèque architecturale intégrée à fronton",
      "Cheminée en marbre sculpté de style Robert Adam"
    ],
    "lightingMood": "Lumière du jour généreuse à travers de grandes fenêtres à meneaux sur peintures mates.",
    "keywords": [
      "Palladien",
      "Boiseries Peintes",
      "Chippendale",
      "Sash Windows",
      "British"
    ],
    "palette": [
      {
        "name": "Vert Sauge Géorgien",
        "hex": "#6a8072"
      },
      {
        "name": "Bleu Wedgwood",
        "hex": "#6f8fa3"
      },
      {
        "name": "Pierre de Bath",
        "hex": "#dfd5c3"
      },
      {
        "name": "Acajou Ciré",
        "hex": "#5c3322"
      }
    ],
    "references": [
      {
        "label": "Sir John Soane’s Museum",
        "url": "https://www.soane.org",
        "kind": "museum",
        "note": "Maison-musée géorgienne exceptionnelle au cœur de Londres"
      },
      {
        "label": "The Georgian Group",
        "url": "https://georgiangroup.org.uk",
        "kind": "archive",
        "note": "Patrimoine et guide de l’architecture intérieure géorgienne"
      },
      {
        "label": "Farrow & Ball — Historic Colours",
        "url": "https://www.farrow-ball.com",
        "kind": "studio",
        "note": "Nuancier historique inspiré des demeures géorgiennes britanniques"
      }
    ],
    "useCases": [
      "Townhouses",
      "Salons formels",
      "Salles à manger",
      "Bureaux patrimoniaux"
    ],
    "image": "/images/interior/georgian-1.jpg",
    "images": [
      {
        "src": "/images/interior/georgian-1.jpg",
        "caption": "Georgian Interior Design: A Step-by-Step Guide to Creating Classic ..."
      },
      {
        "src": "/images/interior/georgian-2.jpg",
        "caption": "Georgian Inspired Family Home - Traditional - Living Room - Belfast ..."
      },
      {
        "src": "/images/interior/georgian-3.jpg",
        "caption": "Traditional Georgian Living Room"
      },
      {
        "src": "/images/interior/georgian-4.jpg",
        "caption": "Traditional Georgian Living Room"
      },
      {
        "src": "/images/interior/georgian-5.jpg",
        "caption": "British traditional interior design | Georgian interiors living room ..."
      },
      {
        "src": "/images/interior/georgian-6.jpg",
        "caption": "Interior Design: Georgian House - Traditional - Living Room ..."
      },
      {
        "src": "/images/interior/georgian-7.jpg",
        "caption": "Lovely Shade of Green Wall Color for Your Living Room | Georgian villa ..."
      },
      {
        "src": "/images/interior/georgian-8.jpg",
        "caption": "Georgian Interiors - Be My Guest | Georgian interiors, House interior ..."
      }
    ]
  },
  {
    "id": "italian-renaissance",
    "name": "Renaissance Italienne",
    "englishName": "Italian Renaissance Palazzo",
    "tagline": "Plafonds à caissons, fresques, terrazzo, pierres sculptées et harmonie humaniste",
    "era": "1420–1600 · Quattrocento & Cinquecento",
    "origin": "Italie · Florence, Rome & Venise",
    "category": "royal-historic",
    "categoryLabel": "Classique & Palais",
    "aspect": "landscape",
    "accentColor": "#b86b43",
    "summary": "Les palazzi de la Renaissance italienne réinventent l’espace domestique selon les lois de la perspective et de la proportion dorée. Plafonds à caissons peints, sols en terrazzo vénitien ou terre cuite, arcades en pietra serena et mobilier architectural en noyer sculpté créent une noblesse intemporelle.",
    "principles": [
      "Clarté géométrique, symétrie humaniste et voûtes en plein cintre",
      "Plafonds à caissons en bois polychrome ou voûtes ornées de fresques",
      "Sols minéraux en terrazzo vénitien, marbre géométrique ou cotto toscan",
      "Mobilier peu nombreux mais monumental traité comme de l’architecture"
    ],
    "materials": [
      "Pietra serena & marbre",
      "Noyer italien sculpté",
      "Terrazzo vénitien",
      "Fresques à la chaux",
      "Velours & brocart de soie"
    ],
    "iconicFurniture": [
      "Cassone (grand coffre de mariage peint ou sculpté)",
      "Chaise Savonarole pliante en X",
      "Table de réfectoire monumentale en noyer massif",
      "Credenza architecturale à pilastres"
    ],
    "lightingMood": "Lumière méditerranéenne filtrée par de hauts volets intérieurs révélant fresques et pierre.",
    "keywords": [
      "Palazzo",
      "Caissons",
      "Fresques",
      "Terrazzo",
      "Florence"
    ],
    "palette": [
      {
        "name": "Ocre Sienne",
        "hex": "#b86b43"
      },
      {
        "name": "Pietra Serena",
        "hex": "#7b8084"
      },
      {
        "name": "Noyer Patiné",
        "hex": "#523624"
      },
      {
        "name": "Chaux Vénitienne",
        "hex": "#ebe0cf"
      }
    ],
    "references": [
      {
        "label": "Palazzo Davanzati — Florence",
        "url": "https://www.bargellomusei.beniculturali.it",
        "kind": "museum",
        "note": "Exemple préservé d’un intérieur patricien florentin de la Renaissance"
      },
      {
        "label": "AD Italia — Palazzi",
        "url": "https://www.ad-italia.it",
        "kind": "magazine",
        "note": "Intérieurs de palais italiens restaurés entre fresques et design"
      },
      {
        "label": "The Met — Italian Renaissance",
        "url": "https://www.metmuseum.org/toah/hd/itar/hd_itar.htm",
        "kind": "museum",
        "note": "Arts décoratifs et studiolo de la Renaissance italienne"
      }
    ],
    "useCases": [
      "Palais & demeures historiques",
      "Galeries d’art",
      "Hôtels patrimoniaux",
      "Salles de réception"
    ],
    "image": "/images/interior/italian-renaissance-1.jpg",
    "images": [
      {
        "src": "/images/interior/italian-renaissance-1.jpg",
        "caption": "Vintage Interiors - Bedroom with Bed, Chandelier, and Paintings ..."
      },
      {
        "src": "/images/interior/italian-renaissance-2.jpg",
        "caption": "Firenze, Palazzo Vecchio, Sala dei Gigli | Coffered ceiling ..."
      },
      {
        "src": "/images/interior/italian-renaissance-3.jpg",
        "caption": "This is a sample of Renaissance Architecture.Renaissance design has ..."
      },
      {
        "src": "/images/interior/italian-renaissance-4.jpg",
        "caption": "Renaissance Architecture"
      },
      {
        "src": "/images/interior/italian-renaissance-5.jpg",
        "caption": "The Gilded Interiors of One of Venice’s Most Opulent Renaissance ..."
      },
      {
        "src": "/images/interior/italian-renaissance-6.jpg",
        "caption": "Room AI – What is Italian Renaissance? (Interior Design explained)"
      },
      {
        "src": "/images/interior/italian-renaissance-7.jpg",
        "caption": "History of Interior Design : Italian Renaissance"
      },
      {
        "src": "/images/interior/italian-renaissance-8.jpg",
        "caption": "History of Interior Design : Italian Renaissance"
      }
    ]
  },
  {
    "id": "tudor-gothic",
    "name": "Tudor & Néogothique",
    "englishName": "Tudor & Gothic Revival",
    "tagline": "Poutres massives, lambris de chêne foncé, vitraux et cheminées monumentales",
    "era": "1485–1603 & XIXe · Manoirs & Gothique",
    "origin": "Angleterre & Europe du Nord",
    "category": "royal-historic",
    "categoryLabel": "Classique & Palais",
    "aspect": "portrait",
    "accentColor": "#7c5438",
    "summary": "Évoquant les grands manoirs anglais et les demeures médiévales revisitées au XIXe siècle, le style Tudor & Néogothique mise sur la force de la matière : charpentes apparentes en chêne sombre, lambris à plis de serviette, fenêtres à meneaux plombés et foyers en pierre taillée.",
    "principles": [
      "Présence dominante du chêne massif foncé en poutres, plafonds et lambris",
      "Arcs brisés, fenêtres à meneaux et vitraux géométriques en losanges",
      "Cheminées monumentales en pierre sculptée comme cœur de la pièce",
      "Textiles lourds : tapisseries murales, velours, laine et cuir patiné"
    ],
    "materials": [
      "Chêne massif sombre",
      "Pierre de taille brute",
      "Fer forgé noir",
      "Verre plombé & vitrail",
      "Tapisserie & laine épaisse"
    ],
    "iconicFurniture": [
      "Grande table de banquet en chêne massif",
      "Lit à colonnes sculptées (four-poster bed)",
      "Coffre médiéval clouté et bancs à haut dossier",
      "Lustre circulaire en fer forgé"
    ],
    "lightingMood": "Chaleur intimiste d’un feu de cheminée et lumière tamisée filtrée par des vitraux.",
    "keywords": [
      "Tudor",
      "Chêne Foncé",
      "Poutres",
      "Manoir",
      "Néogothique"
    ],
    "palette": [
      {
        "name": "Chêne Fumé",
        "hex": "#3d281a"
      },
      {
        "name": "Pierre Ancienne",
        "hex": "#b7aa97"
      },
      {
        "name": "Rouge Tapisserie",
        "hex": "#7b2d26"
      },
      {
        "name": "Plâtre Chaux",
        "hex": "#e8dfd0"
      }
    ],
    "references": [
      {
        "label": "National Trust — Tudor Houses",
        "url": "https://www.nationaltrust.org.uk",
        "kind": "museum",
        "note": "Manoirs Tudor authentiques et intérieurs boisés d’Angleterre"
      },
      {
        "label": "Strawberry Hill House",
        "url": "https://www.strawberryhillhouse.org.uk",
        "kind": "museum",
        "note": "Chef-d’œuvre fondateur du Gothic Revival britannique"
      },
      {
        "label": "World of Interiors",
        "url": "https://www.worldofinteriors.com",
        "kind": "magazine",
        "note": "Reportages uniques sur des demeures historiques et manoirs habités"
      }
    ],
    "useCases": [
      "Manoirs & maisons anciennes",
      "Bibliothèques",
      "Salles à manger de caractère",
      "Hôtels de campagne"
    ],
    "image": "/images/interior/tudor-gothic-1.jpg",
    "images": [
      {
        "src": "/images/interior/tudor-gothic-1.jpg",
        "caption": "Cozy Tudor Style Living Room with Fireplace"
      },
      {
        "src": "/images/interior/tudor-gothic-2.jpg",
        "caption": "Modern Traditional Tudor Revival Living Room: The definitive living ..."
      },
      {
        "src": "/images/interior/tudor-gothic-3.jpg",
        "caption": "Oak Paneling Walls Inside Luxurious Living Room | Tudor style homes ..."
      },
      {
        "src": "/images/interior/tudor-gothic-4.jpg",
        "caption": "Vintage Fireplace Design and Makeover Ideas | Living room built ins ..."
      },
      {
        "src": "/images/interior/tudor-gothic-5.jpg",
        "caption": "3+ Dynamic and Dramatic Color Palettes for a Gothic House Interior ..."
      },
      {
        "src": "/images/interior/tudor-gothic-6.jpg",
        "caption": "Gothic manor house interior | Gothic drawing room, Gothic panelling ..."
      },
      {
        "src": "/images/interior/tudor-gothic-7.jpg",
        "caption": "Gothic Interior Design: Wood Hall"
      },
      {
        "src": "/images/interior/tudor-gothic-8.jpg",
        "caption": "Gothic Mansion Interior with Wood Paneling and Chandelier | Victorian ..."
      }
    ]
  },
  {
    "id": "gustavian",
    "name": "Gustavien Suédois",
    "englishName": "Swedish Gustavian Interior",
    "tagline": "Néoclassicisme nordique délavé, gris perle, lin naturel et bois patiné lumineux",
    "era": "1771–1809 → Nordique Classique",
    "origin": "Suède · Roi Gustave III",
    "category": "royal-historic",
    "categoryLabel": "Classique & Palais",
    "aspect": "portrait",
    "accentColor": "#a8b5bd",
    "summary": "Né de l’admiration du roi Gustave III pour Versailles, le style Gustavien réinterprète le Louis XVI avec une simplicité nordique poétique. Pour capter la rare lumière d’hiver, les bois sont peints en gris perle, bleu glacier ou blanc craie, les tissus sont en lin à carreaux et les poêles en faïence trônent dans les angles.",
    "principles": [
      "Luminosité maximale grâce à des teintes poudrées, pâles et crayeuses",
      "Mobilier néoclassique épuré en bois peint patiné et légèrement usé",
      "Sols en larges planches de pin blanchi ou parquet clair",
      "Mélange d’élégance aristocratique et de sobriété rurale scandinave"
    ],
    "materials": [
      "Pin & bouleau peint patiné",
      "Lin lavé uni ou à carreaux",
      "Faïence émaillée (poêles)",
      "Cristal suédois",
      "Plâtre mat"
    ],
    "iconicFurniture": [
      "Poêle en faïence blanche (Kakelugn) en angle",
      "Banquette gustavienne en bois gris sculpté",
      "Horloge comtoise suédoise galbée (Mora clock)",
      "Lustre en cristal à filet de perles"
    ],
    "lightingMood": "Clarté nordique pure et apaisante amplifiée par les tons craie et gris perle.",
    "keywords": [
      "Suédois",
      "Patine",
      "Gris Perle",
      "Lin",
      "Kakelugn"
    ],
    "palette": [
      {
        "name": "Gris Gustavien",
        "hex": "#adb5b8"
      },
      {
        "name": "Bleu Glacier",
        "hex": "#9bb0bd"
      },
      {
        "name": "Blanc Craie",
        "hex": "#f2efe9"
      },
      {
        "name": "Lin Brut",
        "hex": "#d4c7b4"
      }
    ],
    "references": [
      {
        "label": "Drottningholm Palace — Suède",
        "url": "https://www.kungligaslotten.se",
        "kind": "museum",
        "note": "Palais royal suédois emblématique de l’époque gustavienne"
      },
      {
        "label": "Elle Decoration Sweden",
        "url": "https://www.elle.se/decoration",
        "kind": "magazine",
        "note": "Intérieurs suédois mêlant héritage gustavien et fraîcheur actuelle"
      },
      {
        "label": "Bukowskis — Gustavian Archive",
        "url": "https://www.bukowskis.com",
        "kind": "archive",
        "note": "Maison de ventes de référence pour le mobilier gustavien authentique"
      }
    ],
    "useCases": [
      "Chambres apaisantes",
      "Maisons de campagne",
      "Salons lumineux",
      "Maisons d’hôtes"
    ],
    "image": "/images/interior/gustavian-1.jpg",
    "images": [
      {
        "src": "/images/interior/gustavian-1.jpg",
        "caption": "Inspiring Interiors | Swedish decor, Gustavian style, Swedish interiors"
      },
      {
        "src": "/images/interior/gustavian-2.jpg",
        "caption": "Gustavian interior Stockholm | Swedish interiors, Gustavian style ..."
      },
      {
        "src": "/images/interior/gustavian-3.jpg",
        "caption": "Swedish Interiors by Eleish van Breems: The Swedish Floor | Swedish ..."
      },
      {
        "src": "/images/interior/gustavian-4.jpg",
        "caption": "Three Reasons to Love Swedish Gustavian Style | Luxurious bedrooms ..."
      },
      {
        "src": "/images/interior/gustavian-5.jpg",
        "caption": "Gustavian Living Room with 18th and 19th C Swedish Antiques | Swedish ..."
      },
      {
        "src": "/images/interior/gustavian-6.jpg",
        "caption": "Swedish Decor: Elegant Gustavian Style Interior"
      },
      {
        "src": "/images/interior/gustavian-7.jpg",
        "caption": "Elegant Swedish Decor Living Room | Blue and white checkered living ..."
      },
      {
        "src": "/images/interior/gustavian-8.jpg",
        "caption": "Vintagehome | Swedish interiors, Gustavian decor, Gustavian interiors"
      }
    ]
  },
  {
    "id": "art-deco-interior",
    "name": "Art Déco Intérieur",
    "englishName": "Art Deco Luxury Interior",
    "tagline": "Géométrie radieuse, laiton brossé, laque noire, velours émeraude et marbre veiné",
    "era": "1920–1939 · Années Folles",
    "origin": "France & États-Unis · Paris & New York",
    "category": "artistic-glam",
    "categoryLabel": "Art Déco, Glam & Maximalisme",
    "aspect": "portrait",
    "accentColor": "#d4a84b",
    "summary": "Triomphe du luxe moderne et de l’artisanat d’exception, l’Art Déco conjugue symétrie géométrique, motifs en éventail ou soleil couchant et matériaux somptueux : ébène de Macassar, galuchat, laiton poli, laque brillante et velours bijou.",
    "principles": [
      "Géométrie stylisée : chevrons, soleils rayonnants, arcs en escalier et éventails",
      "Matériaux précieux et reflets brillants (laiton, chrome, miroirs fumés, laque)",
      "Contrastes profonds entre noir laqué, or et teintes pierres précieuses",
      "Savoir-faire d’ébénisterie d’art hérité de Ruhlmann et Jean-Michel Frank"
    ],
    "materials": [
      "Laiton poli & chrome",
      "Ébène de Macassar & palissandre",
      "Marbre noir Portoro",
      "Velours émeraude & saphir",
      "Verre dépoli Lalique"
    ],
    "iconicFurniture": [
      "Fauteuil Club ou coquille en velours côtelé",
      "Meuble bar en laque noire et marqueterie géométrique",
      "Lustre en verre opalescent et laiton étagé",
      "Paravent laqué à motifs géométriques dorés"
    ],
    "lightingMood": "Éclairage tamisé et glamour filtré par des verres dépolis et réverbéré par le laiton.",
    "keywords": [
      "Années 20",
      "Laiton",
      "Géométrie",
      "Velours",
      "Gatsby"
    ],
    "palette": [
      {
        "name": "Vert Émeraude",
        "hex": "#164e3f"
      },
      {
        "name": "Or Laiton",
        "hex": "#d4a84b"
      },
      {
        "name": "Laque Noire",
        "hex": "#141416"
      },
      {
        "name": "Crème Champagne",
        "hex": "#eee2cd"
      }
    ],
    "references": [
      {
        "label": "MAD Paris — Collections Art Déco",
        "url": "https://madparis.fr",
        "kind": "museum",
        "note": "Appartement de Jeanne Lanvin et chefs-d’œuvre Art Déco"
      },
      {
        "label": "Architectural Digest — Art Deco",
        "url": "https://www.architecturaldigest.com",
        "kind": "magazine",
        "note": "Intérieurs Art Déco historiques et interprétations contemporaines"
      },
      {
        "label": "Cité de l’Architecture — Art Déco",
        "url": "https://www.citedelarchitecture.fr",
        "kind": "museum",
        "note": "Ressources sur l’Exposition internationale de 1925 à Paris"
      }
    ],
    "useCases": [
      "Bars & restaurants",
      "Hôtels de luxe",
      "Salons de réception",
      "Salles de bain en marbre"
    ],
    "image": "/images/interior/art-deco-interior-1.jpg",
    "images": [
      {
        "src": "/images/interior/art-deco-interior-1.jpg",
        "caption": "11 Art Deco Style Living Room Ideas - Home Decor Palace | Art deco ..."
      },
      {
        "src": "/images/interior/art-deco-interior-2.jpg",
        "caption": "Discover the Timeless Charm of Art Deco Interior Design | Art deco ..."
      },
      {
        "src": "/images/interior/art-deco-interior-3.jpg",
        "caption": "A Luxurious Living Room Design | Art deco apartments, Art deco home ..."
      },
      {
        "src": "/images/interior/art-deco-interior-4.jpg",
        "caption": "15 Stunning Art Deco Living Rooms to Inspire Your Makeover -…"
      },
      {
        "src": "/images/interior/art-deco-interior-5.jpg",
        "caption": "15 Stunning Art Deco 1920s Interior Ideas to Transform Your Space ..."
      },
      {
        "src": "/images/interior/art-deco-interior-6.jpg",
        "caption": "Glamorous Art Deco Living Room: Velvet, Gold, & Geometrics"
      },
      {
        "src": "/images/interior/art-deco-interior-7.jpg",
        "caption": "Luxurious Art Deco Living Room Design with Velvet & Gold Accents |…"
      },
      {
        "src": "/images/interior/art-deco-interior-8.jpg",
        "caption": "Glamorous Art Deco Living Room: Geometric Shapes, Metallic Accents ..."
      }
    ]
  },
  {
    "id": "art-nouveau-interior",
    "name": "Art Nouveau Intérieur",
    "englishName": "Art Nouveau Interior",
    "tagline": "Lignes coup-de-fouet, vitraux floraux, ferronnerie organique et bois courbé",
    "era": "1890–1910 · Belle Époque",
    "origin": "Belgique, France & Autriche · Horta, Guimard, Majorelle",
    "category": "artistic-glam",
    "categoryLabel": "Art Déco, Glam & Maximalisme",
    "aspect": "portrait",
    "accentColor": "#7da88b",
    "summary": "Conçu comme une œuvre d’art totale (Gesamtkunstwerk), l’intérieur Art Nouveau abolit la frontière entre architecture, mobilier et nature. Les escaliers, boiseries, poignées de porte et verrières s’entrelacent en courbes sinueuses inspirées des tiges, iris et libellules.",
    "principles": [
      "Lignes organiques asymétriques dites en « coup de fouet »",
      "Continuité totale entre architecture, ferronnerie, vitraux et mobilier",
      "Verrières zénithales et vitraux colorés baignant l’espace d’une lumière teintée",
      "Palette naturelle de vert sauge, moutarde, bronze et bois chaud"
    ],
    "materials": [
      "Bois courbé et sculpté (noyer, acajou)",
      "Fer forgé fluide",
      "Vitrail & pâte de verre (Tiffany, Gallé)",
      "Céramique émaillée",
      "Mosaïque florale"
    ],
    "iconicFurniture": [
      "Lampe Tiffany ou Daum en pâte de verre colorée",
      "Escalier sculptural à garde-corps végétal en fer forgé",
      "Mobilier Majorelle en bois sculpté aux lignes sinueuses",
      "Verrière florale et porte vitrée asymétrique"
    ],
    "lightingMood": "Lumière féerique filtrée par des verrières colorées et des lampes en verre opalescent.",
    "keywords": [
      "Coup de Fouet",
      "Vitrail",
      "Organique",
      "Horta",
      "Belle Époque"
    ],
    "palette": [
      {
        "name": "Vert Absinthe",
        "hex": "#7da88b"
      },
      {
        "name": "Ambre Vitrail",
        "hex": "#c98b3e"
      },
      {
        "name": "Bois Acajou",
        "hex": "#5e3322"
      },
      {
        "name": "Bleu Paon",
        "hex": "#2f5f68"
      }
    ],
    "references": [
      {
        "label": "Musée Horta — Bruxelles",
        "url": "https://www.hortamuseum.be",
        "kind": "museum",
        "note": "Maison-atelier de Victor Horta, sommet absolu de l’intérieur Art Nouveau"
      },
      {
        "label": "Musée de l’École de Nancy",
        "url": "https://musee-ecole-de-nancy.nancy.fr",
        "kind": "museum",
        "note": "Mobilier Majorelle, verreries Gallé et intérieurs Art Nouveau français"
      },
      {
        "label": "Casa Batlló — Barcelone",
        "url": "https://www.casabatllo.es",
        "kind": "museum",
        "note": "L’interprétation organique et chromatique du modernisme par Gaudí"
      }
    ],
    "useCases": [
      "Maisons Belle Époque",
      "Brasseries historiques",
      "Jardins d’hiver",
      "Boutiques de caractère"
    ],
    "image": "/images/interior/art-nouveau-interior-1.jpg",
    "images": [
      {
        "src": "/images/interior/art-nouveau-interior-1.jpg",
        "caption": "Romantic Art Nouveau Living Room with Floral Motifs and Stained Glass ..."
      },
      {
        "src": "/images/interior/art-nouveau-interior-2.jpg",
        "caption": "art nouveau stained glass interior | Art nouveau house, Modern houses ..."
      },
      {
        "src": "/images/interior/art-nouveau-interior-3.jpg",
        "caption": "Modern Interior Design Ideas | Art noveau interiores, Art nouveau ..."
      },
      {
        "src": "/images/interior/art-nouveau-interior-4.jpg",
        "caption": "Step into this stunning art nouveau living room where intricate floral ..."
      },
      {
        "src": "/images/interior/art-nouveau-interior-5.jpg",
        "caption": "Art Nouveau Interior Design: Timeless Elegance | Art nouveau furniture ..."
      },
      {
        "src": "/images/interior/art-nouveau-interior-6.jpg",
        "caption": "30 Art Nouveau Interior Design Ideas for Timeless Elegance | Stained ..."
      },
      {
        "src": "/images/interior/art-nouveau-interior-7.jpg",
        "caption": "victor horta - Recherche Google | Art nouveau interior, Art nouveau ..."
      },
      {
        "src": "/images/interior/art-nouveau-interior-8.jpg",
        "caption": "Victor Horta 1861 | Art nouveau interior, Art nouveau architecture,…"
      }
    ]
  },
  {
    "id": "hollywood-regency",
    "name": "Hollywood Regency",
    "englishName": "Hollywood Regency Glam",
    "tagline": "Glamour cinématographique, miroirs biseautés, laque brillante et contrastes dramatiques",
    "era": "1930–1960 → Néo-Glam",
    "origin": "États-Unis · Beverly Hills",
    "category": "artistic-glam",
    "categoryLabel": "Art Déco, Glam & Maximalisme",
    "aspect": "square",
    "accentColor": "#d97398",
    "summary": "Né dans les villas des stars de l’âge d’or hollywoodien sous l’impulsion de Dorothy Draper et Billy Haines, Hollywood Regency célèbre le spectacle domestique : sols en damier noir et blanc, meubles miroirs, laques éclatantes, laiton doré et touches de rose fuchsia, turquoise ou vert émeraude.",
    "principles": [
      "Contrastes graphiques forts (noir laqué, blanc brillant et accents saturés)",
      "Omniprésence des surfaces réfléchissantes : miroirs, verre, chrome et laiton",
      "Mobilier bas et accueillant pensé pour les réceptions et cocktails",
      "Mélange théâtral de néoclassicisme, chinoiserie et glamour moderne"
    ],
    "materials": [
      "Laque haute brillance",
      "Miroir biseauté",
      "Laiton & acrylique Lucite",
      "Velours & satin de soie",
      "Marbre noir et blanc"
    ],
    "iconicFurniture": [
      "Commode ou console entièrement habillée de miroirs",
      "Canapé tuxedo capitonné en velours vif",
      "Lustre Sputnik ou palmier en laiton doré",
      "Chaises chinoiseries en bambou doré"
    ],
    "lightingMood": "Éclat de cinéma : lumières rasantes sur laques brillantes et reflets multiples.",
    "keywords": [
      "Glamour",
      "Laque",
      "Miroirs",
      "Damier",
      "Beverly Hills"
    ],
    "palette": [
      {
        "name": "Rose Hollywood",
        "hex": "#d97398"
      },
      {
        "name": "Noir Laqué",
        "hex": "#161618"
      },
      {
        "name": "Or Brillant",
        "hex": "#dbb156"
      },
      {
        "name": "Blanc Gloss",
        "hex": "#f7f5f2"
      }
    ],
    "references": [
      {
        "label": "Architectural Digest — Hollywood Regency",
        "url": "https://www.architecturaldigest.com",
        "kind": "magazine",
        "note": "L’héritage de Dorothy Draper, Kelly Wearstler et Jonathan Adler"
      },
      {
        "label": "Jonathan Adler",
        "url": "https://jonathanadler.com",
        "kind": "studio",
        "note": "L’interprétation moderne et ludique du Modern American Glamour"
      },
      {
        "label": "Elle Decor — Glam Interiors",
        "url": "https://www.elledecor.com",
        "kind": "magazine",
        "note": "Inspirations de salons glamour et matériaux laqués"
      }
    ],
    "useCases": [
      "Salons cocktail",
      "Loges & dressings",
      "Hôtels-boutiques",
      "Appartements audacieux"
    ],
    "image": "/images/interior/hollywood-regency-1.jpg",
    "images": [
      {
        "src": "/images/interior/hollywood-regency-1.jpg",
        "caption": "Glamorous Hollywood Regency Long and Narrow Living Room in 2025 ..."
      },
      {
        "src": "/images/interior/hollywood-regency-2.jpg",
        "caption": "Hollywood Glam Interior Design Style Guide: Tips & Tricks | Modern ..."
      },
      {
        "src": "/images/interior/hollywood-regency-3.jpg",
        "caption": "Hollywood Regency Decor Ideas for an Elegant Home Interior | Luxury ..."
      },
      {
        "src": "/images/interior/hollywood-regency-4.jpg",
        "caption": "Unleash Your Inner Star with Hollywood Regency Interior Design"
      },
      {
        "src": "/images/interior/hollywood-regency-5.jpg",
        "caption": "Hollywood Regency Interior Design: Unleash your inner star | Hollywood ..."
      },
      {
        "src": "/images/interior/hollywood-regency-6.jpg",
        "caption": "hollywood regency interior design - Google Search | Hollywood interior ..."
      },
      {
        "src": "/images/interior/hollywood-regency-7.jpg",
        "caption": "Vintage Hollywood Glam Living Room 🛋️ | Old hollywood aesthetic room ..."
      },
      {
        "src": "/images/interior/hollywood-regency-8.jpg",
        "caption": "Before & After: Classy Hollywood Regency Living Room - Decorilla…"
      }
    ]
  },
  {
    "id": "maximalism",
    "name": "Maximalisme",
    "englishName": "Eclectic Maximalism",
    "tagline": "« More is More » : accumulation curatée, motifs superposés, couleurs saturées et récits personnels",
    "era": "2010–Aujourd’hui · Anti-Minimalisme",
    "origin": "International · Londres, Paris & Milan",
    "category": "artistic-glam",
    "categoryLabel": "Art Déco, Glam & Maximalisme",
    "aspect": "portrait",
    "accentColor": "#c84b31",
    "summary": "Manifeste joyeux contre l’austérité minimaliste, le Maximalisme célèbre la personnalité, la mémoire et la richesse visuelle. Loin du désordre, c’est un art de la curation savante où murs de cadres, papiers peints panoramiques, livres, textiles imprimés et pièces d’époques diverses composent un tableau vivant.",
    "principles": [
      "Superposition assumée de motifs (floraux, rayures, léopard, géométries)",
      "Murs-galeries denses allant parfois jusqu’au plafond",
      "Palette saturée et joyeuse liant des objets de provenances hétéroclites",
      "Chaque pièce raconte une histoire, un voyage ou une passion"
    ],
    "materials": [
      "Papiers peints panoramiques",
      "Velours imprimés",
      "Céramiques émaillées",
      "Tapis tissés graphiques",
      "Laiton & bois colorés"
    ],
    "iconicFurniture": [
      "Bibliothèque débordante de livres d’art et d’objets chinés",
      "Canapé en velours bijou couvert de coussins dépareillés",
      "Miroirs anciens accumulés ou cadres dorés en composition",
      "Lampes sculpturales en céramique et abat-jours plissés imprimés"
    ],
    "lightingMood": "Chaleur foisonnante de dizaines de points lumineux créant profondeur et relief.",
    "keywords": [
      "More is More",
      "Éclectique",
      "Motifs",
      "Curated",
      "Couleur"
    ],
    "palette": [
      {
        "name": "Vermillon",
        "hex": "#c84b31"
      },
      {
        "name": "Bleu Cobalt",
        "hex": "#1e4b8f"
      },
      {
        "name": "Moutarde",
        "hex": "#d9a036"
      },
      {
        "name": "Vert Jungle",
        "hex": "#1d5c46"
      }
    ],
    "references": [
      {
        "label": "Apartment Therapy — Maximalism",
        "url": "https://www.apartmenttherapy.com",
        "kind": "magazine",
        "note": "Visites d’intérieurs maximalistes vibrants et conseils d’équilibre"
      },
      {
        "label": "House & Garden — Maximalist Rooms",
        "url": "https://www.houseandgarden.co.uk",
        "kind": "magazine",
        "note": "Les plus beaux intérieurs anglais riches en motifs et couleurs"
      },
      {
        "label": "Yatzer — Eclectic Interiors",
        "url": "https://www.yatzer.com",
        "kind": "magazine",
        "note": "Projets d’architecture intérieure audacieux et narratifs"
      }
    ],
    "useCases": [
      "Appartements d’artistes",
      "Salons vivants",
      "Restaurants signatures",
      "Hôtels éclectiques"
    ],
    "image": "/images/interior/maximalism-1.jpg",
    "images": [
      {
        "src": "/images/interior/maximalism-1.jpg",
        "caption": "Amazing Maximalist Interior Desighns | Maximalist decor, Eclectic ..."
      },
      {
        "src": "/images/interior/maximalism-2.jpg",
        "caption": "modern maximalist home ideas maximalist bedroom diy art maximalist ..."
      },
      {
        "src": "/images/interior/maximalism-3.jpg",
        "caption": "21+ Vibrant Maximalist Living Room Inspirations for Your Home • 333 ..."
      },
      {
        "src": "/images/interior/maximalism-4.jpg",
        "caption": "Modern Ideas for Maximalist Living Room Decor | Maximalist interior ..."
      },
      {
        "src": "/images/interior/maximalism-5.jpg",
        "caption": "Maximalist Interior Design Inspiration | Maximalist interior design ..."
      },
      {
        "src": "/images/interior/maximalism-6.jpg",
        "caption": "49 Boho Living Room Ideas for a Cozy and Chic Space | Eccentric ..."
      },
      {
        "src": "/images/interior/maximalism-7.jpg",
        "caption": "Quick & Gorgeous: Living Room Design in a Snap home decor ideas…"
      },
      {
        "src": "/images/interior/maximalism-8.jpg",
        "caption": "How To Decorate Maximalist - Shark Printables | Luxury living room ..."
      }
    ]
  },
  {
    "id": "dopamine-decor",
    "name": "Dopamine Decor",
    "englishName": "Dopamine Decor",
    "tagline": "Explosion chromatique joyeuse, formes ludiques, objets pop et énergie visuelle décomplexée",
    "era": "2020–Aujourd’hui · Pop Contemporain",
    "origin": "International · Culture Visuelle",
    "category": "artistic-glam",
    "categoryLabel": "Art Déco, Glam & Maximalisme",
    "aspect": "square",
    "accentColor": "#ff5c8a",
    "summary": "Guidé par l’impact émotionnel de la couleur sur l’humeur, le Dopamine Decor transforme la maison en terrain de jeu optimiste. Couleurs bonbon et néon doux, miroirs ondulés, tapis tuftés à la main, meubles gonflés et objets nostalgiques créent un espace immédiatement stimulant.",
    "principles": [
      "Color-blocking assumé combinant pastels sucrés et couleurs primaires vives",
      "Silhouettes rondes, ondulées, gonflées (chubby design) et ludiques",
      "Objets d’art pop, néons doux, bougies torsadées et tapis tuftés",
      "Liberté totale guidée par le plaisir émotionnel plutôt que par les règles"
    ],
    "materials": [
      "Résine & acrylique coloré",
      "Laine tuftée",
      "Céramique brillante",
      "Velours coloré",
      "Bois laqué pastel"
    ],
    "iconicFurniture": [
      "Miroir ondulé Ultrafragola ou cadre mousse coloré",
      "Canapé modulaire arrondi rose, lilas ou jaune beurre",
      "Tapis tufté graphique à damiers ondulés",
      "Lampes champignon en verre coloré (Nesso, Murano)"
    ],
    "lightingMood": "Lumière joyeuse et colorée ponctuée de lampes champignon et halos néon doux.",
    "keywords": [
      "Couleur",
      "Ludique",
      "Pop",
      "Tufting",
      "Optimiste"
    ],
    "palette": [
      {
        "name": "Rose Pop",
        "hex": "#ff5c8a"
      },
      {
        "name": "Jaune Beurre",
        "hex": "#f9d65c"
      },
      {
        "name": "Lilas Doux",
        "hex": "#b79ced"
      },
      {
        "name": "Bleu Klein",
        "hex": "#2563eb"
      }
    ],
    "references": [
      {
        "label": "Sight Unseen",
        "url": "https://www.sightunseen.com",
        "kind": "magazine",
        "note": "Le magazine de référence du design indépendant coloré et sculptural"
      },
      {
        "label": "Wallpaper* — Colourful Interiors",
        "url": "https://www.wallpaper.com",
        "kind": "magazine",
        "note": "Projets d’intérieurs contemporains célébrant la couleur"
      },
      {
        "label": "Domino Magazine",
        "url": "https://www.domino.com",
        "kind": "magazine",
        "note": "Inspirations de décoration joyeuse, accessible et expressive"
      }
    ],
    "useCases": [
      "Studios créatifs",
      "Salons pop",
      "Chambres expressives",
      "Concept stores"
    ],
    "image": "/images/interior/dopamine-decor-1.jpg",
    "images": [
      {
        "src": "/images/interior/dopamine-decor-1.jpg",
        "caption": "58 Dopamine Decor Ideas for the Living Room That Spark Instant Joy ..."
      },
      {
        "src": "/images/interior/dopamine-decor-2.jpg",
        "caption": "27 Dopamine Decor Living Rooms That Radiate Joy | Living room design ..."
      },
      {
        "src": "/images/interior/dopamine-decor-3.jpg",
        "caption": "Maximalist Living Room Decor — Bold Color, Texture & Antique Mixing"
      },
      {
        "src": "/images/interior/dopamine-decor-4.jpg",
        "caption": "Dopamine Decor in Modern Living Room | Living room decor apartment ..."
      },
      {
        "src": "/images/interior/dopamine-decor-5.jpg",
        "caption": "a colorful dopamine living room with a rattan sofa and colorful…"
      },
      {
        "src": "/images/interior/dopamine-decor-6.jpg",
        "caption": "Maximalist Room Aesthetic: Embrace Bold, Lush Decor for Maximum Impact"
      },
      {
        "src": "/images/interior/dopamine-decor-7.jpg",
        "caption": "Modern maximalist interior design living room with floral sofa and ..."
      },
      {
        "src": "/images/interior/dopamine-decor-8.jpg",
        "caption": "Elevate Your Living Room with Soft Pastel Colours"
      }
    ]
  },
  {
    "id": "memphis-interior",
    "name": "Memphis Milano",
    "englishName": "Memphis Group Interior",
    "tagline": "Postmodernisme italien des années 80, terrazzo graphique, stratifiés et géométries rebelles",
    "era": "1981–1988 → Néo-Memphis",
    "origin": "Italie · Ettore Sottsass, Milan",
    "category": "artistic-glam",
    "categoryLabel": "Art Déco, Glam & Maximalisme",
    "aspect": "square",
    "accentColor": "#ff4d6d",
    "summary": "Fondé à Milan en 1981 par Ettore Sottsass, le groupe Memphis fait exploser les dogmes du « bon goût » moderniste. Les intérieurs deviennent des collages tridimensionnels mêlant stratifiés à motifs Bacterio, totems asymétriques, couleurs acides et formes géométriques élémentaires.",
    "principles": [
      "Rejet du fonctionnalisme sérieux au profit de l’ironie et du jeu formel",
      "Assemblages asymétriques de cylindres, cônes, sphères et zigzags",
      "Utilisation noble de matériaux industriels comme le stratifié plastique",
      "Motifs graphiques noir et blanc (Squiggle, terrazzo) couplés à des teintes pop"
    ],
    "materials": [
      "Stratifié Abet Laminati",
      "Terrazzo multicolore",
      "Verre coloré",
      "Métal laqué",
      "Néons & plastiques brillants"
    ],
    "iconicFurniture": [
      "Bibliothèque Carlton d’Ettore Sottsass",
      "Lampe Tahiti en forme d’oiseau stylisé",
      "Table basse à pieds géométriques asymétriques",
      "Fauteuil Bel Air ou First de Michele De Lucchi"
    ],
    "lightingMood": "Éclairage net et graphique soulignant les volumes colorés et les motifs.",
    "keywords": [
      "Postmoderne",
      "Sottsass",
      "Années 80",
      "Stratifié",
      "Terrazzo"
    ],
    "palette": [
      {
        "name": "Corail Memphis",
        "hex": "#ff4d6d"
      },
      {
        "name": "Turquoise 80s",
        "hex": "#2ec4b6"
      },
      {
        "name": "Jaune Primaire",
        "hex": "#ffbe0b"
      },
      {
        "name": "Noir Graphique",
        "hex": "#18181b"
      }
    ],
    "references": [
      {
        "label": "Memphis Milano — Archives Officielles",
        "url": "https://www.memphis-milano.com",
        "kind": "archive",
        "note": "Catalogue historique et rééditions officielles du groupe Memphis"
      },
      {
        "label": "Triennale Milano",
        "url": "https://triennale.org",
        "kind": "museum",
        "note": "Musée du design italien conservant les icônes postmodernes"
      },
      {
        "label": "Dezeen — Postmodernism",
        "url": "https://www.dezeen.com",
        "kind": "magazine",
        "note": "Renaissance contemporaine des intérieurs néo-Memphis"
      }
    ],
    "useCases": [
      "Espaces culturels",
      "Cafés & bars design",
      "Bureaux créatifs",
      "Intérieurs de collectionneurs"
    ],
    "image": "/images/interior/memphis-interior-1.jpg",
    "images": [
      {
        "src": "/images/interior/memphis-interior-1.jpg",
        "caption": "100+ Memphismilano Pictures"
      },
      {
        "src": "/images/interior/memphis-interior-2.jpg",
        "caption": "Memphis Style Interior Design: Retro 80s Aesthetic | Bright pastel ..."
      },
      {
        "src": "/images/interior/memphis-interior-3.jpg",
        "caption": "The Legacy of the Memphis Group | Memphis design, Interior design,…"
      },
      {
        "src": "/images/interior/memphis-interior-4.jpg",
        "caption": "Design Photographs | Postmodern interior design, Memphis design, 80s ..."
      },
      {
        "src": "/images/interior/memphis-interior-5.jpg",
        "caption": "Pin by Алексей Карасев on Интерьер | 80s interior, Memphis design,…"
      },
      {
        "src": "/images/interior/memphis-interior-6.jpg",
        "caption": "Memphis meltdown via @thecut | Memphis design, 80s interior, Design ..."
      },
      {
        "src": "/images/interior/memphis-interior-7.jpg",
        "caption": "Bondville: Memphis style - the Eighties shape confetti interiors trend ..."
      },
      {
        "src": "/images/interior/memphis-interior-8.jpg",
        "caption": "Memphis Design Style House | New memphis interior, Memphis style ..."
      }
    ]
  },
  {
    "id": "boho-chic",
    "name": "Bohème Chic (Boho)",
    "englishName": "Bohemian Eclectic Interior",
    "tagline": "Tapis berbères, rotin tressé, macramé, plantes luxuriantes et textiles voyageurs",
    "era": "1960–Aujourd’hui · Nomade & Chaleureux",
    "origin": "International · Californie, Maroc & Ibiza",
    "category": "artistic-glam",
    "categoryLabel": "Art Déco, Glam & Maximalisme",
    "aspect": "portrait",
    "accentColor": "#c97b4b",
    "summary": "Inspiré par l’esprit libre des artistes et des voyageurs, le Bohème Chic privilégie le confort informel, l’artisanat textile et la vie végétale. Tapis kilim ou Beni Ouarain superposés, fauteuils en rotin, coussins brodés, terre cuite et guirlandes chaudes composent un cocon solaire et décontracté.",
    "principles": [
      "Superposition généreuse de textiles artisanaux (kilims, kantha, macramé)",
      "Assises basses, poufs, coussins de sol et atmosphère conviviale",
      "Présence abondante de plantes suspendues et fibres végétales brutes",
      "Palette terreuse et épicée (terracotta, ocre, sable, vert feuillage)"
    ],
    "materials": [
      "Rotin, osier & bambou",
      "Laine berbère & coton tissé",
      "Terre cuite brute",
      "Bois recyclé",
      "Lin froissé"
    ],
    "iconicFurniture": [
      "Fauteuil Emmanuelle (Peacock chair) en rotin",
      "Tapis Beni Ouarain ou kilim ancien superposé",
      "Suspension en rotin tressé ou macramé",
      "Banquette basse couverte de coussins ethniques"
    ],
    "lightingMood": "Lumière dorée et chaleureuse tamisée par des lanternes ajourées et le feuillage.",
    "keywords": [
      "Rotin",
      "Kilim",
      "Plantes",
      "Artisanat",
      "Nomade"
    ],
    "palette": [
      {
        "name": "Terracotta",
        "hex": "#c97b4b"
      },
      {
        "name": "Sable Chaud",
        "hex": "#e6d5be"
      },
      {
        "name": "Vert Monstera",
        "hex": "#3d6b4c"
      },
      {
        "name": "Ocre Épice",
        "hex": "#c8923a"
      }
    ],
    "references": [
      {
        "label": "Jungalow — Justina Blakeney",
        "url": "https://www.jungalow.com",
        "kind": "studio",
        "note": "Référence mondiale du style bohème végétal et coloré"
      },
      {
        "label": "Apartment Therapy — Boho",
        "url": "https://www.apartmenttherapy.com",
        "kind": "magazine",
        "note": "Visites d’intérieurs bohèmes chaleureux dans le monde entier"
      },
      {
        "label": "Côté Maison — Esprit Bohème",
        "url": "https://www.cotemaison.fr",
        "kind": "magazine",
        "note": "Matières naturelles et mises en scène bohème chic à la française"
      }
    ],
    "useCases": [
      "Salons cocooning",
      "Chambres d’été",
      "Terrasses couvertes",
      "Maisons de vacances"
    ],
    "image": "/images/interior/boho-chic-1.jpg",
    "images": [
      {
        "src": "/images/interior/boho-chic-1.jpg",
        "caption": "Cozy Modern Boho Living Room | Rattan furniture living room, Boho room ..."
      },
      {
        "src": "/images/interior/boho-chic-2.jpg",
        "caption": "Elegant Boho Living Room with Rattan and Wood Furniture | Boho chic ..."
      },
      {
        "src": "/images/interior/boho-chic-3.jpg",
        "caption": "Cozy Bohemian Living Room Ideas: Warm Earth Tones & Rattan Style Décor ..."
      },
      {
        "src": "/images/interior/boho-chic-4.jpg",
        "caption": "Boho decor | living room | rattan | Boho living room, Living room ..."
      },
      {
        "src": "/images/interior/boho-chic-5.jpg",
        "caption": "Pin on House Plants 🪴 in 2024 | Home interior design, Earthy living ..."
      },
      {
        "src": "/images/interior/boho-chic-6.jpg",
        "caption": "Rattan boho living rooms | Bohemian living room with rattan furniture ..."
      },
      {
        "src": "/images/interior/boho-chic-7.jpg",
        "caption": "Boho-Chic Living Room Design | Rattan boho living rooms"
      },
      {
        "src": "/images/interior/boho-chic-8.jpg",
        "caption": "How To Style A Boho Home - Edward George | Living room decor ..."
      }
    ]
  },
  {
    "id": "grandmillennial",
    "name": "Grandmillennial",
    "englishName": "Grandmillennial & Chintz",
    "tagline": "Renouveau assumé du chintz, porcelaines bleu-blanc, volants et charme de maison de famille",
    "era": "2019–Aujourd’hui · Néo-Traditionnel",
    "origin": "États-Unis & Royaume-Uni",
    "category": "artistic-glam",
    "categoryLabel": "Art Déco, Glam & Maximalisme",
    "aspect": "portrait",
    "accentColor": "#5b7fb8",
    "summary": "Réhabilitation affectueuse et moderne du « chic de grand-mère », le Grandmillennial remet au goût du jour les tissus chintz fleuris, les porcelaines bleu et blanc, les abat-jours plissés, le rotin peint et les broderies, tout en les rafraîchissant avec de l’art contemporain et des couleurs pimpantes.",
    "principles": [
      "Tissus fleuris, toile de Jouy, vichy et rayures associés sans complexe",
      "Collections de porcelaines chinoises bleu et blanc exposées en symétrie",
      "Finitions couture : passementerie, volants, jupons de tables et broderies",
      "Équilibre entre nostalgie rassurante et fraîcheur jeune"
    ],
    "materials": [
      "Chintz & coton imprimé",
      "Porcelaine bleu et blanc",
      "Rotin & bambou peint",
      "Laiton brillant",
      "Sisal & jonc de mer"
    ],
    "iconicFurniture": [
      "Canapé à jupe plissée en tissu floral",
      "Vases gingembre (ginger jars) bleu et blanc",
      "Chaise Chippendale en bambou laqué blanc ou vert",
      "Lampe à pied porcelaine et abat-jour plissé"
    ],
    "lightingMood": "Lumière douce de maison de campagne filtrée par des rideaux doublés et abat-jours en tissu.",
    "keywords": [
      "Chintz",
      "Porcelaine",
      "Néo-Traditionnel",
      "Fleurs",
      "Cosy"
    ],
    "palette": [
      {
        "name": "Bleu Porcelaine",
        "hex": "#4b72b0"
      },
      {
        "name": "Rose Pivoine",
        "hex": "#e39aa8"
      },
      {
        "name": "Vert Jardin",
        "hex": "#5f8c68"
      },
      {
        "name": "Blanc Crème",
        "hex": "#f6f2ea"
      }
    ],
    "references": [
      {
        "label": "House Beautiful — Grandmillennial",
        "url": "https://www.housebeautiful.com",
        "kind": "magazine",
        "note": "Le magazine qui a popularisé le terme et ses plus beaux intérieurs"
      },
      {
        "label": "Veranda Magazine",
        "url": "https://www.veranda.com",
        "kind": "magazine",
        "note": "Haute décoration traditionnelle, chintz et arts de la table"
      },
      {
        "label": "Schumacher — Fabrics & Wallpapers",
        "url": "https://schumacher.com",
        "kind": "studio",
        "note": "Maison textile historique incontournable des motifs floraux"
      }
    ],
    "useCases": [
      "Maisons familiales",
      "Chambres d’amis",
      "Salons de thé",
      "Salles à manger chaleureuses"
    ],
    "image": "/images/interior/grandmillennial-1.jpg",
    "images": [
      {
        "src": "/images/interior/grandmillennial-1.jpg",
        "caption": "Grandmillennial Living Room Chintz and Charm | Chic traditional decor ..."
      },
      {
        "src": "/images/interior/grandmillennial-2.jpg",
        "caption": "Grandmillennial Bedroom with Floral Wallpaper"
      },
      {
        "src": "/images/interior/grandmillennial-3.jpg",
        "caption": "Tour A Grandmillennial Home Bursting with Chintz and Charm - The Glam ..."
      },
      {
        "src": "/images/interior/grandmillennial-4.jpg",
        "caption": "Tour A Grandmillennial Home Bursting with Chintz and Charm - The Glam ..."
      },
      {
        "src": "/images/interior/grandmillennial-5.jpg",
        "caption": "Chintz classic traditional style | Grandmillennial home decor ideas ..."
      },
      {
        "src": "/images/interior/grandmillennial-6.jpg",
        "caption": "Tour A Grandmillennial Home Bursting with Chintz and Charm - The Glam ..."
      },
      {
        "src": "/images/interior/grandmillennial-7.jpg",
        "caption": "Tour A Grandmillennial Home Bursting with Chintz and Charm - The Glam ..."
      },
      {
        "src": "/images/interior/grandmillennial-8.jpg",
        "caption": "Tour A Grandmillennial Home Bursting with Chintz and Charm - The Glam ..."
      }
    ]
  },
  {
    "id": "french-country",
    "name": "Campagne Chic & Shabby",
    "englishName": "French Country & Shabby Chic",
    "tagline": "Bois blanchi patiné, lin froissé, faïences anciennes et romantisme rural intemporel",
    "era": "1980–Aujourd’hui · Romantisme Rural",
    "origin": "France & Royaume-Uni",
    "category": "artistic-glam",
    "categoryLabel": "Art Déco, Glam & Maximalisme",
    "aspect": "landscape",
    "accentColor": "#cbb9a4",
    "summary": "À la croisée des maisons de famille françaises et du romantisme anglais, le style Campagne Chic & Shabby privilégie la patine du temps, les meubles chinés repeints à la chaux, les draps en lin lavé, les bouquets champêtres et une douceur lumineuse presque nostalgique.",
    "principles": [
      "Meubles anciens chinés au bois blanchi, cérusé ou patiné à la main",
      "Palette pastel et neutre : lin, écru, taupe, rose fané et gris doux",
      "Textiles souples et naturels : lin lavé, boutis, dentelle et coton ancien",
      "Charme de l’imperfection rustique adouci par des courbes romantiques"
    ],
    "materials": [
      "Bois patiné & blanchi",
      "Lin lavé & boutis",
      "Pierre calcaire",
      "Faïence blanche ancienne",
      "Fer forgé patiné"
    ],
    "iconicFurniture": [
      "Table de ferme en bois brut entourée de chaises médaillon patinées",
      "Vaisselier ancien rempli de grès et faïence blanche",
      "Canapé houssé de lin naturel tombant jusqu’au sol",
      "Lustre en fer patiné et pampilles anciennes"
    ],
    "lightingMood": "Clarté douce et vaporeuse de fin d’après-midi dans une maison de campagne.",
    "keywords": [
      "Patine",
      "Lin Lavé",
      "Chiné",
      "Romantique",
      "Campagne"
    ],
    "palette": [
      {
        "name": "Lin Naturel",
        "hex": "#d2c3ae"
      },
      {
        "name": "Blanc Craie",
        "hex": "#f5f1ea"
      },
      {
        "name": "Rose Fané",
        "hex": "#d8b4b0"
      },
      {
        "name": "Gris Taupe",
        "hex": "#9b9187"
      }
    ],
    "references": [
      {
        "label": "Côté Ouest & Côté Sud",
        "url": "https://www.cotemaison.fr",
        "kind": "magazine",
        "note": "L’art de vivre des maisons de campagne françaises"
      },
      {
        "label": "Country Living",
        "url": "https://www.countryliving.com",
        "kind": "magazine",
        "note": "Inspirations de cottages, fermes rénovées et brocantes"
      },
      {
        "label": "Astier de Villatte",
        "url": "https://www.astierdevillatte.com",
        "kind": "studio",
        "note": "Céramiques blanches poétiques emblématiques du charme français"
      }
    ],
    "useCases": [
      "Maisons de campagne",
      "Chambres romantiques",
      "Cuisines familiales",
      "Gîtes de charme"
    ],
    "image": "/images/interior/french-country-1.jpg",
    "images": [
      {
        "src": "/images/interior/french-country-1.jpg",
        "caption": "Shabby French Chic, French Country Rug, Salon Shabby Chic, French ..."
      },
      {
        "src": "/images/interior/french-country-2.jpg",
        "caption": "Pin by lorna ball on home ideas | French country living room, Country ..."
      },
      {
        "src": "/images/interior/french-country-3.jpg",
        "caption": "Pin by debra on home sweet home | Blue and white living room, French ..."
      },
      {
        "src": "/images/interior/french-country-4.jpg",
        "caption": "Romantic French Cottage.... | Shabby chic living room, Chic living…"
      },
      {
        "src": "/images/interior/french-country-5.jpg",
        "caption": "Pin by kissesfromsherry on Home Interiors, Porches and Patios | French ..."
      },
      {
        "src": "/images/interior/french-country-6.jpg",
        "caption": "French Shabby Chic Living Room | Romantic french living room, White ..."
      },
      {
        "src": "/images/interior/french-country-7.jpg",
        "caption": "Discover 87 French Country Interior and french country living room ..."
      },
      {
        "src": "/images/interior/french-country-8.jpg",
        "caption": "🌿 Rustic Farmhouse Living Room Decor French Country Shabby Chic 🌿 in ..."
      }
    ]
  },
  {
    "id": "mid-century-modern",
    "name": "Mid-Century Modern",
    "englishName": "Mid-Century Modern Interior",
    "tagline": "Teck chaleureux, pieds compas, baies vitrées et icônes du design Eames & Noguchi",
    "era": "1945–1969 · Âge d’Or Moderne",
    "origin": "États-Unis & Californie · Palm Springs",
    "category": "modern-midcentury",
    "categoryLabel": "Moderne, Mid-Century & Minimal",
    "aspect": "landscape",
    "accentColor": "#d97736",
    "summary": "Incarnation de l’optimisme d’après-guerre, le Mid-Century Modern marie lignes épurées, ergonomie organique et ouverture spectaculaire sur le jardin. Bois de teck et noyer, cuir cognac, larges baies vitrées et mobilier culte signé Charles & Ray Eames, Saarinen ou Noguchi en font le style le plus aimé du XXe siècle.",
    "principles": [
      "Formes épurées aux lignes horizontales basses et pieds compas effilés",
      "Continuité fluide entre l’intérieur et la nature via de grandes baies vitrées",
      "Mélange de bois chauds (teck, noyer) et de matériaux industriels (fibre de verre, métal)",
      "Touches de couleurs rétro : orange brûlé, moutarde, vert avocat et bleu pétrole"
    ],
    "materials": [
      "Teck & noyer américain",
      "Cuir cognac",
      "Contreplaqué moulé",
      "Terrazzo & brique",
      "Laine bouclée & tweed"
    ],
    "iconicFurniture": [
      "Eames Lounge Chair 670 & Ottoman",
      "Table basse Noguchi en verre et bois sculpté",
      "Enfilade basse en teck à portes coulissantes",
      "Lampe Arco de Castiglioni ou suspension Nelson Bubble"
    ],
    "lightingMood": "Lumière californienne généreuse traversant de grandes parois vitrées sur bois chaud.",
    "keywords": [
      "Mid-Century",
      "Teck",
      "Eames",
      "Pieds Compas",
      "Palm Springs"
    ],
    "palette": [
      {
        "name": "Noyer Chaud",
        "hex": "#8c532c"
      },
      {
        "name": "Orange Brûlé",
        "hex": "#d96b27"
      },
      {
        "name": "Vert Olive",
        "hex": "#5f6f46"
      },
      {
        "name": "Crème Sable",
        "hex": "#ece4d5"
      }
    ],
    "references": [
      {
        "label": "Herman Miller — Mid-Century Icons",
        "url": "https://www.hermanmiller.com",
        "kind": "studio",
        "note": "Éditeur historique des créations Eames, Nelson et Noguchi"
      },
      {
        "label": "Dwell Magazine",
        "url": "https://www.dwell.com",
        "kind": "magazine",
        "note": "La bible contemporaine de l’architecture et des intérieurs modernes"
      },
      {
        "label": "Vitra Design Museum",
        "url": "https://www.design-museum.de",
        "kind": "museum",
        "note": "Collections majeures du mobilier Mid-Century international"
      }
    ],
    "useCases": [
      "Maisons d’architecte",
      "Salons ouverts",
      "Bureaux design",
      "Appartements lumineux"
    ],
    "image": "/images/interior/mid-century-modern-1.jpg",
    "images": [
      {
        "src": "/images/interior/mid-century-modern-1.jpg",
        "caption": "40 Cozy Mid Century Modern Living Room Ideas - Home Soils | Mid…"
      },
      {
        "src": "/images/interior/mid-century-modern-2.jpg",
        "caption": "8 Mid-Century Modern Living Rooms Without an Eames Chair in Sight"
      },
      {
        "src": "/images/interior/mid-century-modern-3.jpg",
        "caption": "Pin by Sara Byrd on Modern | Mid century modern living room, Mid ..."
      },
      {
        "src": "/images/interior/mid-century-modern-4.jpg",
        "caption": "70 Best 1950s Mid-Century Modern Interior Designs You Need to See in ..."
      },
      {
        "src": "/images/interior/mid-century-modern-5.jpg",
        "caption": "25 Best Mid-Century Modern Interior Design Ideas in 2027"
      },
      {
        "src": "/images/interior/mid-century-modern-6.jpg",
        "caption": "Eames Up Your Living Room Modern Mid Century Living Room, Living Room ..."
      },
      {
        "src": "/images/interior/mid-century-modern-7.jpg",
        "caption": "23 Stunning Mid Century Modern Apartment Ideas Interior Designers Love ..."
      },
      {
        "src": "/images/interior/mid-century-modern-8.jpg",
        "caption": "Mid-Century Interior Design: 7 Tips for Creating a Timeless Modern"
      }
    ]
  },
  {
    "id": "bauhaus-interior",
    "name": "Bauhaus Intérieur",
    "englishName": "Bauhaus Functionalist Interior",
    "tagline": "Acier tubulaire chromé, couleurs primaires, fonctionnalité pure et clarté géométrique",
    "era": "1919–1933 · École de Dessau",
    "origin": "Allemagne · Weimar & Dessau",
    "category": "modern-midcentury",
    "categoryLabel": "Moderne, Mid-Century & Minimal",
    "aspect": "square",
    "accentColor": "#e03e2d",
    "summary": "L’école du Bauhaus a inventé l’intérieur moderne tel que nous le connaissons : « la forme suit la fonction ». Fini les ornements superflus ; place à l’acier tubulaire cintré, au verre, aux murs blancs lumineux ponctués de rouge, bleu et jaune primaires, et au mobilier pensé pour la production industrielle.",
    "principles": [
      "Rigueur géométrique : plans orthogonaux, volumes ouverts et lisibilité totale",
      "Honnêteté des matériaux industriels : acier chromé, verre, béton et cuir tendu",
      "Accents chromatiques primaires (rouge, bleu, jaune) sur fond blanc et noir",
      "Mobilier léger, suspendu ou en porte-à-faux libérant l’espace au sol"
    ],
    "materials": [
      "Acier tubulaire chromé",
      "Verre clair & pavés de verre",
      "Cuir noir tendu",
      "Linoléum & béton lissé",
      "Textiles tissés géométriques"
    ],
    "iconicFurniture": [
      "Fauteuil Wassily (B3) de Marcel Breuer",
      "Chaise cantilever Cesca (B32) en tube d’acier et cannage",
      "Fauteuil Barcelona de Mies van der Rohe",
      "Lampe de table WG24 de Wilhelm Wagenfeld"
    ],
    "lightingMood": "Lumière franche et rationnelle à travers de larges fenêtres en bandeau.",
    "keywords": [
      "Bauhaus",
      "Tube Acier",
      "Primaire",
      "Breuer",
      "Fonctionnalisme"
    ],
    "palette": [
      {
        "name": "Rouge Bauhaus",
        "hex": "#d93829"
      },
      {
        "name": "Bleu Primaire",
        "hex": "#1d4ed8"
      },
      {
        "name": "Jaune Cadmium",
        "hex": "#f2c12e"
      },
      {
        "name": "Blanc Dessau",
        "hex": "#f4f4f2"
      }
    ],
    "references": [
      {
        "label": "Bauhaus Dessau Foundation",
        "url": "https://www.bauhaus-dessau.de",
        "kind": "museum",
        "note": "Les Maisons des Maîtres et ateliers originaux du Bauhaus"
      },
      {
        "label": "Knoll — Bauhaus Collection",
        "url": "https://www.knoll.com",
        "kind": "studio",
        "note": "Éditeur officiel des icônes de Breuer et Mies van der Rohe"
      },
      {
        "label": "ArchDaily — Bauhaus Interiors",
        "url": "https://www.archdaily.com",
        "kind": "magazine",
        "note": "L’influence durable du Bauhaus sur l’architecture intérieure"
      }
    ],
    "useCases": [
      "Lofts modernes",
      "Bureaux d’architectes",
      "Studios graphiques",
      "Appartements épurés"
    ],
    "image": "/images/interior/bauhaus-interior-1.jpg",
    "images": [
      {
        "src": "/images/interior/bauhaus-interior-1.jpg",
        "caption": "Wassily chair in living room | Bauhaus interior, Interior, Wassily chair"
      },
      {
        "src": "/images/interior/bauhaus-interior-2.jpg",
        "caption": "Minimalist Living Room with Bauhaus Design | Bauhaus style living room ..."
      },
      {
        "src": "/images/interior/bauhaus-interior-3.jpg",
        "caption": "Adele's Mid-Century Modern Living Room Design featuring Wassily Chair ..."
      },
      {
        "src": "/images/interior/bauhaus-interior-4.jpg",
        "caption": "Bauhaus Interior Design Living Rooms | Bauhaus interior, Bauhaus…"
      },
      {
        "src": "/images/interior/bauhaus-interior-5.jpg",
        "caption": "Pin by Stephanie Johnson on Interiors | Wassily chair, Living room ..."
      },
      {
        "src": "/images/interior/bauhaus-interior-6.jpg",
        "caption": "Bauhaus tubular steel furniture | Bauhaus furniture, Bauhaus interior ..."
      },
      {
        "src": "/images/interior/bauhaus-interior-7.jpg",
        "caption": "Modern Bauhaus Living Room with Metal Furniture | TheCandie.com ..."
      },
      {
        "src": "/images/interior/bauhaus-interior-8.jpg",
        "caption": "Bauhaus Movement on Instagram: “The #Wassily #Chair, designed at the # ..."
      }
    ]
  },
  {
    "id": "minimalism-architectural",
    "name": "Minimalisme Architectural",
    "englishName": "Architectural Minimalism",
    "tagline": "Espaces épurés, lignes silencieuses, lumière sculpturale et absence de superflu",
    "era": "1980–Aujourd’hui · « Less is More »",
    "origin": "Royaume-Uni, Japon & Belgique · Pawson, Ando, Van Duysen",
    "category": "modern-midcentury",
    "categoryLabel": "Moderne, Mid-Century & Minimal",
    "aspect": "landscape",
    "accentColor": "#a3a3a3",
    "summary": "Porté par des maîtres comme John Pawson, Tadao Ando ou Claudio Silvestrin, le minimalisme architectural réduit l’espace à l’essentiel : la proportion, la matière et la lumière. Chaque raccord est invisible, les rangements s’effacent dans les murs et le vide devient un luxe contemplatif.",
    "principles": [
      "Épuration radicale : rangements invisibles, plinthes affleurantes et zéro bruit visuel",
      "La lumière naturelle agit comme le principal matériau décoratif",
      "Continuité des surfaces du sol au mur dans une palette quasi monochrome",
      "Précision extrême des détails constructifs et des alignements"
    ],
    "materials": [
      "Pierre calcaire adoucie",
      "Béton architectural",
      "Chêne blanchi mat",
      "Plâtre lisse sans joint",
      "Verre extra-clair"
    ],
    "iconicFurniture": [
      "Îlot de cuisine monolithique en pierre ou inox brossé",
      "Table en chêne massif aux lignes parfaitement rectilignes",
      "Canapé bas monolithique en lin naturel",
      "Éclairage architectural encastré et gorges lumineuses invisibles"
    ],
    "lightingMood": "Lumière zénithale sculptant des ombres nettes et silencieuses sur des plans purs.",
    "keywords": [
      "Minimalisme",
      "Silence",
      "Lumière",
      "Pawson",
      "Monolithe"
    ],
    "palette": [
      {
        "name": "Blanc Galerie",
        "hex": "#f4f3ef"
      },
      {
        "name": "Pierre Calcaire",
        "hex": "#d6d1c7"
      },
      {
        "name": "Gris Béton",
        "hex": "#9a9a98"
      },
      {
        "name": "Noir Fin",
        "hex": "#1c1c1e"
      }
    ],
    "references": [
      {
        "label": "John Pawson — Works",
        "url": "https://www.johnpawson.com",
        "kind": "studio",
        "note": "Monographies de référence de l’architecture intérieure minimaliste"
      },
      {
        "label": "Minimalissimo",
        "url": "https://minimalissimo.com",
        "kind": "magazine",
        "note": "Revue dédiée au minimalisme dans l’architecture et le design"
      },
      {
        "label": "Dezeen — Minimalist Interiors",
        "url": "https://www.dezeen.com/tag/minimalist-interiors/",
        "kind": "magazine",
        "note": "Sélection mondiale de projets d’intérieurs minimalistes"
      }
    ],
    "useCases": [
      "Maisons contemporaines",
      "Galeries & showrooms",
      "Spas minimalistes",
      "Appartements sereins"
    ],
    "image": "/images/interior/minimalism-architectural-1.jpg",
    "images": [
      {
        "src": "/images/interior/minimalism-architectural-1.jpg",
        "caption": "Modern minimalist house interior living rooms | Modern minimalist…"
      },
      {
        "src": "/images/interior/minimalism-architectural-2.jpg",
        "caption": "Doris Lockhart Saatchi's iconic John Pawson house becomes the final ..."
      },
      {
        "src": "/images/interior/minimalism-architectural-3.jpg",
        "caption": "Minimalist Living Room Ideas — AI Interior Design #1927 | CasaGPT"
      },
      {
        "src": "/images/interior/minimalism-architectural-4.jpg",
        "caption": "Minimalist Living Room Ideas — AI Interior Design #1927 | CasaGPT"
      },
      {
        "src": "/images/interior/minimalism-architectural-5.jpg",
        "caption": "Minimalist Bedroom Ideas — AI Interior Design #5417 | CasaGPT"
      },
      {
        "src": "/images/interior/minimalism-architectural-6.jpg",
        "caption": "Modern Minimalist Living Room and Modern Minimalist Kitchen 3D model ..."
      },
      {
        "src": "/images/interior/minimalism-architectural-7.jpg",
        "caption": "27 Most Beautiful Grey Living Room Design Ideas for 2027"
      },
      {
        "src": "/images/interior/minimalism-architectural-8.jpg",
        "caption": "Living Room Design :: Behance"
      }
    ]
  },
  {
    "id": "warm-minimalism",
    "name": "Minimalisme Chaleureux",
    "englishName": "Warm Minimalism",
    "tagline": "Courbes douces, enduits à la chaux, travertin, bouclé crème et sérénité tactile",
    "era": "2018–Aujourd’hui · Quiet Luxury",
    "origin": "Belgique, Danemark & Californie",
    "category": "modern-midcentury",
    "categoryLabel": "Moderne, Mid-Century & Minimal",
    "aspect": "portrait",
    "accentColor": "#d2b89a",
    "summary": "Version sensuelle et accueillante du minimalisme, le Warm Minimalism remplace la froideur clinique par des matières organiques et enveloppantes. Murs à la chaux brossée, travertin poreux, canapés courbes en laine bouclée et palette sable-avoine créent un sanctuaire apaisant.",
    "principles": [
      "Formes courbes, arches douces et mobilier aux angles arrondis",
      "Richesse tactile des textures plutôt que surcharge d’objets",
      "Palette monochrome chaude : écru, avoine, sable, greige et caramel",
      "Équilibre parfait entre calme visuel et confort enveloppant"
    ],
    "materials": [
      "Enduit à la chaux (limewash)",
      "Travertin brut",
      "Laine bouclée crème",
      "Chêne naturel brossé",
      "Lin épais"
    ],
    "iconicFurniture": [
      "Canapé courbe en tissu bouclé écru",
      "Table basse sculpturale en travertin massif",
      "Fauteuil bas Pacha ou lounge organique",
      "Vases en grès brut et lampes en albâtre"
    ],
    "lightingMood": "Lumière douce et dorée glissant sur les textures minérales de la chaux et de l’albâtre.",
    "keywords": [
      "Travertin",
      "Bouclé",
      "Chaux",
      "Quiet Luxury",
      "Sable"
    ],
    "palette": [
      {
        "name": "Crème Bouclé",
        "hex": "#f2ece2"
      },
      {
        "name": "Sable Travertin",
        "hex": "#d7c5ad"
      },
      {
        "name": "Argile Douce",
        "hex": "#b4977b"
      },
      {
        "name": "Chêne Fumé",
        "hex": "#6e5642"
      }
    ],
    "references": [
      {
        "label": "Vincent Van Duysen",
        "url": "https://vincentvanduysen.com",
        "kind": "studio",
        "note": "Maître belge du minimalisme chaleureux et intemporel"
      },
      {
        "label": "Norm Architects",
        "url": "https://normcph.com",
        "kind": "studio",
        "note": "Référence du « soft minimalism » à Copenhague"
      },
      {
        "label": "The Local Project",
        "url": "https://thelocalproject.com.au",
        "kind": "magazine",
        "note": "Reportages d’intérieurs minimalistes chaleureux et organiques"
      }
    ],
    "useCases": [
      "Salons apaisants",
      "Suites parentales",
      "Spas & bien-être",
      "Résidences contemporaines"
    ],
    "image": "/images/interior/warm-minimalism-1.jpg",
    "images": [
      {
        "src": "/images/interior/warm-minimalism-1.jpg",
        "caption": "7 Elements of a Perfect Warm Minimalist Living Room Design | Living ..."
      },
      {
        "src": "/images/interior/warm-minimalism-2.jpg",
        "caption": "Travertine Sand | Limestone wall interior, Wall cladding interior ..."
      },
      {
        "src": "/images/interior/warm-minimalism-3.jpg",
        "caption": "travertine stone anchors the living room's interior design, making it…"
      },
      {
        "src": "/images/interior/warm-minimalism-4.jpg",
        "caption": "7 Elements of a Perfect Warm Minimalist Living Room Design"
      },
      {
        "src": "/images/interior/warm-minimalism-5.jpg",
        "caption": "modern living room, travertine stone accents are integrated to create ..."
      },
      {
        "src": "/images/interior/warm-minimalism-6.jpg",
        "caption": "Travertine and Limestone for Contemporary Living Room Design"
      },
      {
        "src": "/images/interior/warm-minimalism-7.jpg",
        "caption": "Modern Minimalist Beige Living Room Interior Design Ideas for 2026 ..."
      },
      {
        "src": "/images/interior/warm-minimalism-8.jpg",
        "caption": "Minimalism Meets Comfort in the Soft Apartment"
      }
    ]
  },
  {
    "id": "brutalist-interior",
    "name": "Brutalisme Intérieur",
    "englishName": "Brutalist Concrete Interior",
    "tagline": "Béton brut banché, volumes monolithiques, pierre massive et radicalité plastique",
    "era": "1955–Aujourd’hui · Béton Brut",
    "origin": "Europe, Japon & Amérique Latine",
    "category": "modern-midcentury",
    "categoryLabel": "Moderne, Mid-Century & Minimal",
    "aspect": "portrait",
    "accentColor": "#8c8f94",
    "summary": "Inspiré par Le Corbusier et Tadao Ando, l’intérieur brutaliste célèbre la puissance sculpturale de la matière brute. Les murs en béton banché conservent l’empreinte du bois, les escaliers semblent taillés dans la roche et la lumière naturelle découpe l’espace avec une intensité presque sacrée.",
    "principles": [
      "Vérité constructive totale : béton brut, acier oxydé et pierre laissés sans fard",
      "Volumes monumentaux, doubles hauteurs et mobilier intégré monolithique",
      "Jeux dramatiques d’ombres portées et de fentes de lumière architecturale",
      "Adoucissement ponctuel par du cuir patiné, du bois massif ou des tapis épais"
    ],
    "materials": [
      "Béton brut banché",
      "Acier Corten & métal noirci",
      "Pierre basaltique",
      "Bois brûlé ou massif",
      "Cuir épais"
    ],
    "iconicFurniture": [
      "Table monolithique en béton ou pierre massive",
      "Banquette architecturale coulée dans la masse",
      "Fauteuils en cuir brutaliste et bois massif (Jeanneret, Rick Owens)",
      "Luminaires sculpturaux en métal brut"
    ],
    "lightingMood": "Contrastes francs de lumière naturelle traversant des ouvertures géométriques.",
    "keywords": [
      "Béton Brut",
      "Monolithe",
      "Ando",
      "Sculptural",
      "Minéral"
    ],
    "palette": [
      {
        "name": "Béton Brut",
        "hex": "#8e9194"
      },
      {
        "name": "Anthracite",
        "hex": "#2b2d30"
      },
      {
        "name": "Pierre Claire",
        "hex": "#c8c5be"
      },
      {
        "name": "Cuir Tabac",
        "hex": "#7a4e32"
      }
    ],
    "references": [
      {
        "label": "Dezeen — Brutalist Interiors",
        "url": "https://www.dezeen.com/tag/brutalism/",
        "kind": "magazine",
        "note": "Sélection internationale d’intérieurs en béton brut"
      },
      {
        "label": "ArchDaily — Concrete Interiors",
        "url": "https://www.archdaily.com",
        "kind": "magazine",
        "note": "Maisons brutalistes et architectures intérieures monolithiques"
      },
      {
        "label": "SOS Brutalism",
        "url": "https://www.sosbrutalism.org",
        "kind": "archive",
        "note": "Base de données mondiale de l’architecture brutaliste"
      }
    ],
    "useCases": [
      "Maisons d’architecte",
      "Galeries d’art",
      "Lofts sculpturaux",
      "Boutiques conceptuelles"
    ],
    "image": "/images/interior/brutalist-interior-1.jpg",
    "images": [
      {
        "src": "/images/interior/brutalist-interior-1.jpg",
        "caption": "Modern Living Room Design with Dark Gray Tones and Concrete Walls ..."
      },
      {
        "src": "/images/interior/brutalist-interior-2.jpg",
        "caption": "Brutalist Interior Design — Raw Concrete, Real Restraint | ArtFasad ..."
      },
      {
        "src": "/images/interior/brutalist-interior-3.jpg",
        "caption": "20+ Bold Brutalist Interior Design Ideas"
      },
      {
        "src": "/images/interior/brutalist-interior-4.jpg",
        "caption": "8 Brutalist Interior Design Ideas to Embrace Raw Beauty in Your Home"
      },
      {
        "src": "/images/interior/brutalist-interior-5.jpg",
        "caption": "20+ Intriguing and Bold Brutalist Interior Design Inspirations • 333 ..."
      },
      {
        "src": "/images/interior/brutalist-interior-6.jpg",
        "caption": "16 Living Rooms With Brutalist Design | Loft mexico, Concrete interior ..."
      },
      {
        "src": "/images/interior/brutalist-interior-7.jpg",
        "caption": "\"Brutalist Living Room Inspirations\" | Industrial home design ..."
      },
      {
        "src": "/images/interior/brutalist-interior-8.jpg",
        "caption": "Brutalist Home Interior"
      }
    ]
  },
  {
    "id": "scandinavian",
    "name": "Scandinave & Hygge",
    "englishName": "Scandinavian Hygge Interior",
    "tagline": "Bouleau clair, lumière naturelle maximale, textiles douillets et fonctionnalité joyeuse",
    "era": "1950–Aujourd’hui · Art de Vivre Nordique",
    "origin": "Danemark, Suède & Norvège",
    "category": "modern-midcentury",
    "categoryLabel": "Moderne, Mid-Century & Minimal",
    "aspect": "landscape",
    "accentColor": "#8fa8b5",
    "summary": "Conçu pour affronter les longs hivers nordiques, le style Scandinave mise sur la lumière, la fonctionnalité démocratique et la chaleur du Hygge. Parquets en bois clair, murs blancs, laine tricotée, bougies et design intemporel composent des intérieurs simples, sains et profondément accueillants.",
    "principles": [
      "Maximisation de la lumière naturelle : murs blancs et fenêtres dégagées",
      "Bois clairs (bouleau, frêne, pin, chêne savonné) omniprésents",
      "Confort Hygge : plaids en laine, peaux de mouton, coussins et bougies",
      "Design fonctionnel, ergonomique et accessible au quotidien"
    ],
    "materials": [
      "Bouleau & chêne clair",
      "Laine mérinos & feutre",
      "Lin naturel",
      "Céramique mate",
      "Peau lainée"
    ],
    "iconicFurniture": [
      "Chaise Wishbone (CH24) de Hans Wegner",
      "Suspension PH5 de Poul Henningsen",
      "Canapé en tissu gris clair sur pieds bois",
      "Poêle à bois nordique minimaliste"
    ],
    "lightingMood": "Clarté blanche le jour, lueur dorée et intime de lampes diffuses et bougies le soir.",
    "keywords": [
      "Hygge",
      "Bois Clair",
      "Nordique",
      "Lumière",
      "Cocooning"
    ],
    "palette": [
      {
        "name": "Blanc Nordique",
        "hex": "#f5f5f2"
      },
      {
        "name": "Bouleau Clair",
        "hex": "#dec9ab"
      },
      {
        "name": "Bleu Fjord",
        "hex": "#7f9baa"
      },
      {
        "name": "Gris Laine",
        "hex": "#b7b9b6"
      }
    ],
    "references": [
      {
        "label": "Nordic Design",
        "url": "https://nordicdesign.ca",
        "kind": "magazine",
        "note": "Curation quotidienne d’appartements et maisons scandinaves"
      },
      {
        "label": "HAY — Danish Design",
        "url": "https://hay.dk",
        "kind": "studio",
        "note": "Mobilier et accessoires contemporains scandinaves"
      },
      {
        "label": "Louis Poulsen",
        "url": "https://www.louispoulsen.com",
        "kind": "studio",
        "note": "L’art nordique de sculpter la lumière sans éblouissement"
      }
    ],
    "useCases": [
      "Appartements familiaux",
      "Salons lumineux",
      "Chambres cocooning",
      "Cuisines épurées"
    ],
    "image": "/images/interior/scandinavian-1.jpg",
    "images": [
      {
        "src": "/images/interior/scandinavian-1.jpg",
        "caption": "Scandinavian Living Room Featuring Light Wood Furniture"
      },
      {
        "src": "/images/interior/scandinavian-2.jpg",
        "caption": "Scandinavian Living Room Design Ideas: Hygge Elements | Living room ..."
      },
      {
        "src": "/images/interior/scandinavian-3.jpg",
        "caption": "Minimalist Scandinavian Living Room Inspiration | Neutral living room ..."
      },
      {
        "src": "/images/interior/scandinavian-4.jpg",
        "caption": "Cozy Scandinavian Bungalow Living Room with Vaulted Ceiling and ..."
      },
      {
        "src": "/images/interior/scandinavian-5.jpg",
        "caption": "34 Scandinavian Living Room Ideas to Bring Simplicity and Serenity to ..."
      },
      {
        "src": "/images/interior/scandinavian-6.jpg",
        "caption": "Small Scandinavian Living Room Ideas | Scandinavian style design ..."
      },
      {
        "src": "/images/interior/scandinavian-7.jpg",
        "caption": "What is Hygge? A Simple Guide to Hygge Interior Design | Стиль хюгге в ..."
      },
      {
        "src": "/images/interior/scandinavian-8.jpg",
        "caption": "Warm Scandinavian Living Room Ideas | Minimalist Hygge Interior ..."
      }
    ]
  },
  {
    "id": "danish-modern",
    "name": "Danois Moderne",
    "englishName": "Danish Modern Craft",
    "tagline": "Ébénisterie sculpturale, chêne huilé, cuir cognac, corde papier et ergonomie intemporelle",
    "era": "1940–1970 → Héritage Ébéniste",
    "origin": "Danemark · Copenhague",
    "category": "modern-midcentury",
    "categoryLabel": "Moderne, Mid-Century & Minimal",
    "aspect": "portrait",
    "accentColor": "#b8824c",
    "summary": "Plus chaud et artisanal que le minimalisme industriel, le Danois Moderne repose sur la virtuosité des maîtres ébénistes (Wegner, Juhl, Mogensen, Jacobsen). Chaque chaise est une sculpture organique taillée dans le chêne ou le teck, conçue pour vieillir avec noblesse grâce au cuir sellier et à la corde de papier tressée.",
    "principles": [
      "Travail artisanal du bois massif aux assemblages visibles et courbes fluides",
      "Ergonomie organique épousant naturellement le corps humain",
      "Patine noble de matériaux vivants : cuir cognac, chêne huilé et laiton",
      "Sobriété chaleureuse centrée sur la qualité de chaque pièce"
    ],
    "materials": [
      "Chêne & teck huilé",
      "Cuir pleine fleur cognac",
      "Corde de papier tressée",
      "Laine Kvadrat",
      "Laiton brossé"
    ],
    "iconicFurniture": [
      "Fauteuil Chieftain ou Pelican de Finn Juhl",
      "Chaise Wishbone CH24 et Shell Chair de Hans Wegner",
      "Fauteuil Egg ou Swan d’Arne Jacobsen",
      "Table de salle à manger en chêne massif aux bords biseautés"
    ],
    "lightingMood": "Lumière douce et chaleureuse caressant les veines du bois massif et le cuir patiné.",
    "keywords": [
      "Ébénisterie",
      "Wegner",
      "Chêne Huilé",
      "Cuir Cognac",
      "Craft"
    ],
    "palette": [
      {
        "name": "Chêne Huilé",
        "hex": "#b4824f"
      },
      {
        "name": "Cuir Cognac",
        "hex": "#8e4f2b"
      },
      {
        "name": "Laine Écru",
        "hex": "#e8e1d5"
      },
      {
        "name": "Anthracite Doux",
        "hex": "#343739"
      }
    ],
    "references": [
      {
        "label": "Carl Hansen & Søn",
        "url": "https://www.carlhansen.com",
        "kind": "studio",
        "note": "Manufacture danoise historique des chefs-d’œuvre de Hans Wegner"
      },
      {
        "label": "Fritz Hansen",
        "url": "https://www.fritzhansen.com",
        "kind": "studio",
        "note": "Icônes du design danois moderne depuis 1872"
      },
      {
        "label": "Designmuseum Danmark",
        "url": "https://designmuseum.dk",
        "kind": "museum",
        "note": "Le musée de référence de l’histoire du design danois à Copenhague"
      }
    ],
    "useCases": [
      "Salles à manger design",
      "Salons d’amateurs",
      "Bureaux chaleureux",
      "Hôtels nordiques"
    ],
    "image": "/images/interior/danish-modern-1.jpg",
    "images": [
      {
        "src": "/images/interior/danish-modern-1.jpg",
        "caption": "Danish Modern Living Room Furniture. timeless collection"
      },
      {
        "src": "/images/interior/danish-modern-2.jpg",
        "caption": "Living rooms | New living room, Minimalism interior, Dining room design"
      },
      {
        "src": "/images/interior/danish-modern-3.jpg",
        "caption": "Luxury Living Room with Wide Oak Plank Floor and Morning Light —…"
      },
      {
        "src": "/images/interior/danish-modern-4.jpg",
        "caption": "29 Cozy and Simple Scandinavian Living Room Ideas | Living room ..."
      },
      {
        "src": "/images/interior/danish-modern-5.jpg",
        "caption": "25 Must-Try Ideas for a Stunning Nordic Living Room Scandinavian ..."
      },
      {
        "src": "/images/interior/danish-modern-6.jpg",
        "caption": "Mid-century Living Room - Scandinavian Apartment | Living room ..."
      },
      {
        "src": "/images/interior/danish-modern-7.jpg",
        "caption": "Mid Century Danish Living Room at Tayla Wilkin blog"
      },
      {
        "src": "/images/interior/danish-modern-8.jpg",
        "caption": "Danish modern interior design | Mid century living and dining room ..."
      }
    ]
  },
  {
    "id": "contemporary-luxury",
    "name": "Contemporain Sculptural",
    "englishName": "Sculptural Contemporary",
    "tagline": "Mobilier-sculpture, matériaux nobles sur-mesure, éclairage architectural et fluidité",
    "era": "2015–Aujourd’hui · Haute Architecture Intérieure",
    "origin": "Paris, Milan & New York",
    "category": "modern-midcentury",
    "categoryLabel": "Moderne, Mid-Century & Minimal",
    "aspect": "landscape",
    "accentColor": "#c4a47c",
    "summary": "Incarné par des studios tels que Joseph Dirand, Kelly Wearstler ou Gilles & Boissier, le Contemporain Sculptural traite chaque pièce comme une composition sur-mesure. Marbres veinés spectaculaires, mobilier aux formes organiques, bois fumés et éclairages intégrés composent un luxe calme et puissant.",
    "principles": [
      "Pièces de mobilier sculpturales traitées comme des œuvres d’art",
      "Matériaux nobles aux veinages expressifs (marbre Calacatta Viola, onyx, bronze)",
      "Fluidité spatiale, portes toute hauteur et menus détails sur-mesure",
      "Éclairage architectural scénographié soulignant volumes et matières"
    ],
    "materials": [
      "Marbre veiné & onyx",
      "Bronze coulé",
      "Chêne fumé",
      "Velours & soie sauvage",
      "Albâtre lumineux"
    ],
    "iconicFurniture": [
      "Table monolithique en marbre sculptural",
      "Canapé organique sur-mesure en tissu texturé",
      "Appliques et suspensions en albâtre et bronze",
      "Cheminée contemporaine habillée de pierre naturelle"
    ],
    "lightingMood": "Scénographie lumineuse précise mêlant lumière naturelle et halos doux en albâtre.",
    "keywords": [
      "Sculptural",
      "Sur-Mesure",
      "Marbre",
      "Bronze",
      "Haute Déco"
    ],
    "palette": [
      {
        "name": "Marbre Ivoire",
        "hex": "#eee9e0"
      },
      {
        "name": "Bronze Fumé",
        "hex": "#6a5948"
      },
      {
        "name": "Veinage Prune",
        "hex": "#5e3d47"
      },
      {
        "name": "Or Champagne",
        "hex": "#cbb28b"
      }
    ],
    "references": [
      {
        "label": "Architectural Digest — AD100",
        "url": "https://www.architecturaldigest.com/ad100",
        "kind": "magazine",
        "note": "Le classement mondial des plus grands architectes d’intérieur contemporains"
      },
      {
        "label": "Yellowtrace",
        "url": "https://www.yellowtrace.com.au",
        "kind": "magazine",
        "note": "Curation pointue d’architecture intérieure sculpturale et contemporaine"
      },
      {
        "label": "Wallpaper* — Interior Design",
        "url": "https://www.wallpaper.com/design-interiors",
        "kind": "magazine",
        "note": "Projets résidentiels et hôteliers d’avant-garde"
      }
    ],
    "useCases": [
      "Penthouses",
      "Hôtels 5 étoiles",
      "Résidences d’exception",
      "Flagships luxe"
    ],
    "image": "/images/interior/contemporary-luxury-1.jpg",
    "images": [
      {
        "src": "/images/interior/contemporary-luxury-1.jpg",
        "caption": "Manhattan apartment living room, a haven of tranquility with refined ..."
      },
      {
        "src": "/images/interior/contemporary-luxury-2.jpg",
        "caption": "Luxury Interior Design Studio — AuraNest Interiors"
      },
      {
        "src": "/images/interior/contemporary-luxury-3.jpg",
        "caption": "Luxury Contemporary Living Room :: Behance"
      },
      {
        "src": "/images/interior/contemporary-luxury-4.jpg",
        "caption": "Luxury Contemporary Living Room :: Behance"
      },
      {
        "src": "/images/interior/contemporary-luxury-5.jpg",
        "caption": "Double Height Living Room Luxury Interiors Projects :: Photos, videos ..."
      },
      {
        "src": "/images/interior/contemporary-luxury-6.jpg",
        "caption": "MODERN LUXURY LIVING ROOM :: Behance"
      },
      {
        "src": "/images/interior/contemporary-luxury-7.jpg",
        "caption": "MODERN LUXURY LIVING ROOM :: Behance"
      },
      {
        "src": "/images/interior/contemporary-luxury-8.jpg",
        "caption": "Luxury Living& Dining Interior Design :: Behance"
      }
    ]
  },
  {
    "id": "monochrome-gallery",
    "name": "Galerie Monochrome",
    "englishName": "Monochrome Gallery Living",
    "tagline": "Espaces muséaux ton sur ton, volumes blancs ou anthracite et pièces traitées en œuvres",
    "era": "2000–Aujourd’hui · Art & Living",
    "origin": "New York, Paris & Anvers",
    "category": "modern-midcentury",
    "categoryLabel": "Moderne, Mid-Century & Minimal",
    "aspect": "portrait",
    "accentColor": "#c9c9c9",
    "summary": "Inspiré par les galeries d’art contemporain et le concept de « White Cube » habité, cet intérieur joue sur une palette ton sur ton radicale (tout blanc, tout crème ou tout anthracite). La texture remplace la couleur, et chaque tableau, sculpture ou fauteuil devient un point focal absolu.",
    "principles": [
      "Harmonie monochrome stricte mettant l’accent sur les ombres et les reliefs",
      "Curation d’art contemporain et de mobilier de collection en édition limitée",
      "Circulation fluide et respirations généreuses autour de chaque pièce",
      "Contraste subtil entre surfaces mates, satinées et textiles texturés"
    ],
    "materials": [
      "Plâtre blanc mat",
      "Résine coulée au sol",
      "Lin & laine bouclée",
      "Acier brossé",
      "Pierre monochrome"
    ],
    "iconicFurniture": [
      "Canapé modulaire blanc ou gris perle sculptural",
      "Socles et consoles minimalistes pour sculptures",
      "Table basse en pierre brute ou résine mate",
      "Rails d’éclairage muséal discrets au plafond"
    ],
    "lightingMood": "Lumière diffuse de galerie avec accents directionnels sur les œuvres d’art.",
    "keywords": [
      "Monochrome",
      "Galerie",
      "White Cube",
      "Art",
      "Collection"
    ],
    "palette": [
      {
        "name": "Blanc Pur",
        "hex": "#f6f6f4"
      },
      {
        "name": "Gris Plâtre",
        "hex": "#d4d4d0"
      },
      {
        "name": "Graphite",
        "hex": "#4a4b4e"
      },
      {
        "name": "Noir Encre",
        "hex": "#161618"
      }
    ],
    "references": [
      {
        "label": "Axel Vervoordt",
        "url": "https://www.axel-vervoordt.com",
        "kind": "studio",
        "note": "Maître incontesté du dialogue entre art, silence et espaces monochromes"
      },
      {
        "label": "Sight Unseen — Spaces",
        "url": "https://www.sightunseen.com",
        "kind": "magazine",
        "note": "Maisons de collectionneurs et appartements-galeries"
      },
      {
        "label": "Frame Magazine",
        "url": "https://frameweb.com",
        "kind": "magazine",
        "note": "Design spatial contemporain, galeries et résidences expérimentales"
      }
    ],
    "useCases": [
      "Appartements de collectionneurs",
      "Galeries d’art",
      "Showrooms",
      "Lofts contemporains"
    ],
    "image": "/images/interior/monochrome-gallery-1.jpg",
    "images": [
      {
        "src": "/images/interior/monochrome-gallery-1.jpg",
        "caption": "Minimalist White Living Room: Timeless Elegance in Clean Design"
      },
      {
        "src": "/images/interior/monochrome-gallery-2.jpg",
        "caption": "4 Monochrome, Minimalist Living Room Ideas | Contemporary gray sofa ..."
      },
      {
        "src": "/images/interior/monochrome-gallery-3.jpg",
        "caption": "Two Monochrome Modern Masterpieces of Interior Design | Monochromatic ..."
      },
      {
        "src": "/images/interior/monochrome-gallery-4.jpg",
        "caption": "A Monochrome Interior Design For This Home In Singapore - Design Skill ..."
      },
      {
        "src": "/images/interior/monochrome-gallery-5.jpg",
        "caption": "Serene Minimalist Living Room with Elegant Monochrome Design | Simple ..."
      },
      {
        "src": "/images/interior/monochrome-gallery-6.jpg",
        "caption": "Chic Monochrome Living Room: White Couch, Minimalist Design | Black…"
      },
      {
        "src": "/images/interior/monochrome-gallery-7.jpg",
        "caption": "Monochrome: A Timeless Trend in Interior Design"
      },
      {
        "src": "/images/interior/monochrome-gallery-8.jpg",
        "caption": "Chic Monochrome Living Room: White L-Shaped Couch, Black Coffee Table ..."
      }
    ]
  },
  {
    "id": "japandi",
    "name": "Japandi",
    "englishName": "Japandi Interior",
    "tagline": "Fusion du zen japonais et de la chaleur scandinave : bois clair, lignes basses et calme absolu",
    "era": "2017–Aujourd’hui · Hybride Zen-Nordique",
    "origin": "Japon × Scandinavie",
    "category": "organic-zen",
    "categoryLabel": "Zen, Organique & Nature",
    "aspect": "portrait",
    "accentColor": "#b89f7d",
    "summary": "Rencontre naturelle entre le minimalisme fonctionnel scandinave et la sérénité artisanale japonaise, le Japandi marie mobilier bas, bois clairs et sombres, céramiques faites main, papier washi et matières naturelles. Un style apaisant où chaque objet a une utilité et une beauté discrète.",
    "principles": [
      "Mobilier aux lignes basses créant une sensation d’espace et d’ancrage",
      "Dialogue entre bois clair nordique et accents de bois sombre ou noir (Shou Sugi Ban)",
      "Célébration de l’artisanat : céramique grès, vannerie et papier washi",
      "Désencombrement apaisant et palette neutre terre-sable-charbon"
    ],
    "materials": [
      "Chêne clair & bois brûlé",
      "Papier washi",
      "Grès artisanal",
      "Lin naturel & coton",
      "Pierre naturelle"
    ],
    "iconicFurniture": [
      "Lanternes Akari en papier washi d’Isamu Noguchi",
      "Table basse minimaliste en chêne massif",
      "Fauteuils bas en bois et corde tressée",
      "Cloisons à tasseaux de bois verticaux"
    ],
    "lightingMood": "Lumière douce et filtrée à travers des lanternes en papier de riz et des stores en lin.",
    "keywords": [
      "Japandi",
      "Zen",
      "Washi",
      "Lignes Basses",
      "Sérénité"
    ],
    "palette": [
      {
        "name": "Sable Washi",
        "hex": "#ebe3d5"
      },
      {
        "name": "Chêne Doux",
        "hex": "#bfa380"
      },
      {
        "name": "Argile Taupe",
        "hex": "#8c7a6b"
      },
      {
        "name": "Charbon Sumi",
        "hex": "#282624"
      }
    ],
    "references": [
      {
        "label": "Norm Architects — Japandi",
        "url": "https://normcph.com",
        "kind": "studio",
        "note": "Pionniers du dialogue architectural entre le Danemark et le Japon"
      },
      {
        "label": "Kinfolk Magazine",
        "url": "https://www.kinfolk.com",
        "kind": "magazine",
        "note": "Esthétique slow living et intérieurs d’inspiration Japandi"
      },
      {
        "label": "Dezeen — Japandi Interiors",
        "url": "https://www.dezeen.com",
        "kind": "magazine",
        "note": "Projets d’appartements et maisons fusionnant Japon et Scandinavie"
      }
    ],
    "useCases": [
      "Appartements urbains zen",
      "Chambres sereines",
      "Salons minimalistes",
      "Spas & salons de thé"
    ],
    "image": "/images/interior/japandi-1.jpg",
    "images": [
      {
        "src": "/images/interior/japandi-1.jpg",
        "caption": "Japandi Living Room Mix Natural Elements | Minimalist living room ..."
      },
      {
        "src": "/images/interior/japandi-2.jpg",
        "caption": "Japandi Style Living Room: Blending Natural Elements | Japanese home ..."
      },
      {
        "src": "/images/interior/japandi-3.jpg",
        "caption": "10 Japandi Living Room Ideas: Embrace Serenity with Minimalist Design ..."
      },
      {
        "src": "/images/interior/japandi-4.jpg",
        "caption": "The Art Of Japandi: 40 Interior Decor Inspirations | Japandi Interiors ..."
      },
      {
        "src": "/images/interior/japandi-5.jpg",
        "caption": "Japandi style living rooms for a serene sanctuary | Japandi interior ..."
      },
      {
        "src": "/images/interior/japandi-6.jpg",
        "caption": "Embrace Minimalism 30 Japandi Living Room Design Ideas | Zen interior ..."
      },
      {
        "src": "/images/interior/japandi-7.jpg",
        "caption": "The best of 2 worlds: How to Master Japandi Interior Design for a ..."
      },
      {
        "src": "/images/interior/japandi-8.jpg",
        "caption": "Japandi style living rooms for a serene sanctuary | Minimalist living ..."
      }
    ]
  },
  {
    "id": "wabi-sabi",
    "name": "Wabi-Sabi",
    "englishName": "Wabi-Sabi Interior",
    "tagline": "Beauté de l’imperfection et du temps qui passe : argile brute, bois vieilli, lin froissé et patine",
    "era": "XVe siècle → Contemporain Organique",
    "origin": "Japon · Philosophie Zen",
    "category": "organic-zen",
    "categoryLabel": "Zen, Organique & Nature",
    "aspect": "portrait",
    "accentColor": "#a89279",
    "summary": "Issu de la philosophie esthétique japonaise célébrant l’impermanence et l’imperfection, l’intérieur Wabi-Sabi embrasse les textures brutes, les murs à la chaux ou à l’argile nuancés, les bois fissurés, les poteries asymétriques et la poésie silencieuse des matériaux qui vieillissent avec grâce.",
    "principles": [
      "Acceptation de l’asymétrie, de la rugosité et des traces du temps",
      "Matières 100 % naturelles et non traitées : argile, pierre, lin, bois brut",
      "Palette organique sourde : terre, cendre, mousse, argile et pierre",
      "Sobriété méditative laissant respirer le vide et la lumière"
    ],
    "materials": [
      "Enduit terre et argile",
      "Bois flotté ou vieilli",
      "Lin froissé brut",
      "Pierre brute & travertin",
      "Céramique grès artisanal"
    ],
    "iconicFurniture": [
      "Table en bois massif brut aux bords organiques",
      "Tabourets et bancs sculptés dans des troncs anciens",
      "Vases en terre cuite ou céramique kintsugi",
      "Canapé bas déstructuré en lin naturel non repassé"
    ],
    "lightingMood": "Lumière naturelle rasante révélant les nuances et grains des murs à l’argile.",
    "keywords": [
      "Wabi-Sabi",
      "Imperfection",
      "Argile",
      "Patine",
      "Organique"
    ],
    "palette": [
      {
        "name": "Argile Crue",
        "hex": "#b8a38c"
      },
      {
        "name": "Plâtre Cendre",
        "hex": "#d9d2c7"
      },
      {
        "name": "Terre Sèche",
        "hex": "#7d6854"
      },
      {
        "name": "Mousse Sombre",
        "hex": "#4d5245"
      }
    ],
    "references": [
      {
        "label": "Axel Vervoordt — Wabi Inspirations",
        "url": "https://www.axel-vervoordt.com",
        "kind": "studio",
        "note": "L’ouvrage et les intérieurs de référence du Wabi-Sabi contemporain"
      },
      {
        "label": "Est Living — Wabi-Sabi",
        "url": "https://www.estliving.com",
        "kind": "magazine",
        "note": "Reportages d’intérieurs organiques et poétiques"
      },
      {
        "label": "Cereal Magazine",
        "url": "https://readcereal.com",
        "kind": "magazine",
        "note": "Photographie d’espaces calmes, texturés et intemporels"
      }
    ],
    "useCases": [
      "Maisons de retraite",
      "Salons méditatifs",
      "Hôtels slow-luxury",
      "Ateliers d’artistes"
    ],
    "image": "/images/interior/wabi-sabi-1.jpg",
    "images": [
      {
        "src": "/images/interior/wabi-sabi-1.jpg",
        "caption": "Earthy living room inspiration | Earthy home aesthetic, Wabisabi…"
      },
      {
        "src": "/images/interior/wabi-sabi-2.jpg",
        "caption": "21 Exquisite Living Rooms That Perfectly Embrace Wabi-Sabi Elegance ..."
      },
      {
        "src": "/images/interior/wabi-sabi-3.jpg",
        "caption": "Before & After: Wabi Sabi Interior Design Ideas - Decorilla"
      },
      {
        "src": "/images/interior/wabi-sabi-4.jpg",
        "caption": "Timeless Wabi Sabi Apartment Ideas | Minimalist living room, Modern ..."
      },
      {
        "src": "/images/interior/wabi-sabi-5.jpg",
        "caption": "Earthy Living Room: Create a Cohesive and Inviting Atmosphere | Wabi ..."
      },
      {
        "src": "/images/interior/wabi-sabi-6.jpg",
        "caption": "Pin by Simona Trasatti on ARREDO CASA | Wabi sabi living room, Wabi ..."
      },
      {
        "src": "/images/interior/wabi-sabi-7.jpg",
        "caption": "Wabi Sabi Interior Design: Create a Warm and Serene Living Room | Wabi ..."
      },
      {
        "src": "/images/interior/wabi-sabi-8.jpg",
        "caption": "Pin by Raff’s Picks on Pins by you in 2024 | Wabi sabi living room ..."
      }
    ]
  },
  {
    "id": "japanese-ryokan",
    "name": "Japonais Traditionnel (Washitsu)",
    "englishName": "Traditional Japanese Ryokan",
    "tagline": "Tatamis parfumés, cloisons shoji translucides, cèdre hinoki et cadre vivant sur le jardin",
    "era": "Époque Muromachi–Edo → Intemporel",
    "origin": "Japon · Kyoto",
    "category": "organic-zen",
    "categoryLabel": "Zen, Organique & Nature",
    "aspect": "landscape",
    "accentColor": "#9db086",
    "summary": "L’architecture intérieure japonaise traditionnelle (Washitsu) repose sur une modularité millénaire basée sur le tatami. Les parois coulissantes shoji et fusuma modulent l’espace à volonté, le bois de cyprès hinoki reste nu et l’alcôve tokonoma accueille un seul rouleau calligraphié ou un bouquet ikebana.",
    "principles": [
      "Modularité spatiale par panneaux coulissants shoji (papier) et fusuma",
      "Sols en tatamis de paille de riz dictant les proportions de la pièce",
      "Alcôve contemplative tokonoma dédiée à une œuvre unique et saisonnière",
      "Galerie engawa créant un seuil poétique entre l’intérieur et le jardin"
    ],
    "materials": [
      "Cèdre & cyprès hinoki",
      "Paille de riz (tatami)",
      "Papier washi translucide",
      "Bambou",
      "Enduit de terre japonais (juraku)"
    ],
    "iconicFurniture": [
      "Table basse chabudai et coussins de sol zabuton",
      "Futon plié le jour pour libérer l’espace",
      "Paravent peint byobu",
      "Baignoire traditionnelle en bois de hinoki (onsen)"
    ],
    "lightingMood": "Lueur laiteuse et apaisante filtrée par le papier washi des écrans shoji.",
    "keywords": [
      "Washitsu",
      "Tatami",
      "Shoji",
      "Ryokan",
      "Hinoki"
    ],
    "palette": [
      {
        "name": "Paille Tatami",
        "hex": "#c8be8d"
      },
      {
        "name": "Cèdre Hinoki",
        "hex": "#c99c6e"
      },
      {
        "name": "Papier Shoji",
        "hex": "#f4efe4"
      },
      {
        "name": "Mousse Jardin",
        "hex": "#546b47"
      }
    ],
    "references": [
      {
        "label": "Hoshinoya Kyoto",
        "url": "https://hoshinoya.com",
        "kind": "studio",
        "note": "Interprétation contemporaine raffinée des ryokans traditionnels"
      },
      {
        "label": "ArchDaily — Japanese Interiors",
        "url": "https://www.archdaily.com",
        "kind": "magazine",
        "note": "Maisons japonaises contemporaines héritières du washitsu"
      },
      {
        "label": "Casa Brutus",
        "url": "https://casabrutus.com",
        "kind": "magazine",
        "note": "La revue japonaise incontournable d’architecture et design intérieur"
      }
    ],
    "useCases": [
      "Maisons zen",
      "Salons de thé",
      "Spas & bains",
      "Chambres minimalistes"
    ],
    "image": "/images/interior/japanese-ryokan-1.jpg",
    "images": [
      {
        "src": "/images/interior/japanese-ryokan-1.jpg",
        "caption": "Japanese Washitsu Interior Design and Woodwork by Sukiyado | Japanese ..."
      },
      {
        "src": "/images/interior/japanese-ryokan-2.jpg",
        "caption": "32 best Washitsu images on Pinterest | Washitsu, Japan style and ..."
      },
      {
        "src": "/images/interior/japanese-ryokan-3.jpg",
        "caption": "Japanese Traditional Interior Design: Embracing Heritage"
      },
      {
        "src": "/images/interior/japanese-ryokan-4.jpg",
        "caption": "Tranquil Traditional Japanese Washitsu Interior · Free Stock Photo"
      },
      {
        "src": "/images/interior/japanese-ryokan-5.jpg",
        "caption": "40 Japanese Interior Design Ideas for Zen Living Spaces"
      },
      {
        "src": "/images/interior/japanese-ryokan-6.jpg",
        "caption": "Traditional japanese tatami room interior with sliding shoji screens ..."
      },
      {
        "src": "/images/interior/japanese-ryokan-7.jpg",
        "caption": "30 Japanese Interior Design Ideas for A Modern Look"
      },
      {
        "src": "/images/interior/japanese-ryokan-8.jpg",
        "caption": "Interior Design Mockup: A Japanese-style tea room with tatami mats ..."
      }
    ]
  },
  {
    "id": "organic-modern",
    "name": "Organique Moderne",
    "englishName": "Organic Modern Interior",
    "tagline": "Courbes biomorphiques, pierre brute, bois sculpté et dialogue fluide avec la nature",
    "era": "2015–Aujourd’hui · Biomorphe",
    "origin": "Californie, Australie & Europe",
    "category": "organic-zen",
    "categoryLabel": "Zen, Organique & Nature",
    "aspect": "portrait",
    "accentColor": "#c29c74",
    "summary": "Fusion du modernisme épuré et des formes libres de la nature, l’Organique Moderne adoucit l’architecture par des murs galbés, des meubles biomorphiques, des bois clairs veinés et des pierres brutes. Chaque espace respire la chaleur, la douceur et la sérénité.",
    "principles": [
      "Courbes douces et formes asymétriques inspirées des galets et dunes",
      "Combinaison équilibrée de lignes architecturales modernes et matières brutes",
      "Palette neutre inspirée de la terre : sable, argile, sauge, ivoire et noyer",
      "Mise en valeur de branches sculpturales, pierres et céramiques organiques"
    ],
    "materials": [
      "Bois de chêne & noyer naturel",
      "Pierre calcaire & travertin",
      "Tissu bouclé & lin",
      "Céramique brute",
      "Jute & laine"
    ],
    "iconicFurniture": [
      "Canapé haricot ou courbe biomorphique",
      "Table basse galet en bois sculpté ou travertin",
      "Fauteuils en bois courbé et corde",
      "Suspensions organiques en papier mâché ou plâtre"
    ],
    "lightingMood": "Lumière naturelle abondante caressant des volumes blancs courbes et des bois blonds.",
    "keywords": [
      "Biomorphe",
      "Courbes",
      "Naturel",
      "Pierre",
      "Californien"
    ],
    "palette": [
      {
        "name": "Ivoire Galet",
        "hex": "#f1ece3"
      },
      {
        "name": "Chêne Naturel",
        "hex": "#c49d73"
      },
      {
        "name": "Sauge Douce",
        "hex": "#8c9c87"
      },
      {
        "name": "Terre d’Ombre",
        "hex": "#665344"
      }
    ],
    "references": [
      {
        "label": "Amber Interiors",
        "url": "https://amberinteriordesign.com",
        "kind": "studio",
        "note": "Référence californienne de l’esthétique organique moderne"
      },
      {
        "label": "The Local Project — Organic",
        "url": "https://thelocalproject.com.au",
        "kind": "magazine",
        "note": "Maisons contemporaines australiennes aux lignes organiques"
      },
      {
        "label": "Architectural Digest — Organic Modern",
        "url": "https://www.architecturaldigest.com",
        "kind": "magazine",
        "note": "Guide et exemples d’intérieurs organiques modernes"
      }
    ],
    "useCases": [
      "Villas contemporaines",
      "Salons familiaux",
      "Hôtels bien-être",
      "Appartements lumineux"
    ],
    "image": "/images/interior/organic-modern-1.jpg",
    "images": [
      {
        "src": "/images/interior/organic-modern-1.jpg",
        "caption": "Minimalist Living Room Nordic Sofas Curved Modern Aesthetics Sofas ..."
      },
      {
        "src": "/images/interior/organic-modern-2.jpg",
        "caption": "Living Room Collections Interior Design: Curved Sofas for Modern…"
      },
      {
        "src": "/images/interior/organic-modern-3.jpg",
        "caption": "Curved sofa | Curved couch ideas, Rounded sofa living room couch ..."
      },
      {
        "src": "/images/interior/organic-modern-4.jpg",
        "caption": "Organic Modern Living Room | Living room, Modern living room, Living ..."
      },
      {
        "src": "/images/interior/organic-modern-5.jpg",
        "caption": "Natural Modern Interior Design: Wood, Stone, and Sustainable Materials ..."
      },
      {
        "src": "/images/interior/organic-modern-6.jpg",
        "caption": "29 Serene Organic Modern Decor Ideas for a Natural Look | Home…"
      },
      {
        "src": "/images/interior/organic-modern-7.jpg",
        "caption": "Organic Modern Style in Interiors: A Look at the Latest Trends ..."
      },
      {
        "src": "/images/interior/organic-modern-8.jpg",
        "caption": "Organic Modern Style in Interiors: A Look at the Latest Trends ..."
      }
    ]
  },
  {
    "id": "biophilic",
    "name": "Biophilique",
    "englishName": "Biophilic Interior Design",
    "tagline": "Architecture végétalisée, murs vivants, puits de lumière zénithale et matériaux biosourcés",
    "era": "2010–Aujourd’hui · Éco-Architecture",
    "origin": "Singapour, Scandinavie & International",
    "category": "organic-zen",
    "categoryLabel": "Zen, Organique & Nature",
    "aspect": "portrait",
    "accentColor": "#4f8a5b",
    "summary": "Bien au-delà de quelques plantes en pot, le design biophilique intègre le vivant au cœur même de l’architecture intérieure : patios plantés intérieurs, murs végétaux, ventilation naturelle, puits de lumière, eau et matériaux biosourcés non toxiques pour reconnecter l’humain aux cycles naturels.",
    "principles": [
      "Intégration architecturale du végétal : jardins intérieurs, arbres et murs vivants",
      "Lumière naturelle circadienne et vues dégagées sur le ciel ou la végétation",
      "Matériaux biosourcés, locaux et sensoriels (bois, liège, terre crue, pierre)",
      "Présence apaisante de l’eau, de l’air et de formes fractales naturelles"
    ],
    "materials": [
      "Bois massif certifié",
      "Murs végétaux stabilisés ou vivants",
      "Terre crue & pierre",
      "Liège & bambou",
      "Verre ouvert sur patios"
    ],
    "iconicFurniture": [
      "Jardinières architecturales intégrées au mobilier",
      "Tables en bois brut issu de forêts durables",
      "Assises en fibres végétales et textiles bio",
      "Luminaires circadiens imitant la lumière solaire"
    ],
    "lightingMood": "Lumière du jour abondante filtrée par le feuillage créant des ombres mouvantes.",
    "keywords": [
      "Végétal",
      "Biophilie",
      "Patio",
      "Biosourcé",
      "Bien-être"
    ],
    "palette": [
      {
        "name": "Vert Feuillage",
        "hex": "#3d7a4c"
      },
      {
        "name": "Mousse Fraîche",
        "hex": "#7ca36b"
      },
      {
        "name": "Bois Brut",
        "hex": "#b88d5e"
      },
      {
        "name": "Pierre Claire",
        "hex": "#e8e3d9"
      }
    ],
    "references": [
      {
        "label": "Terrapin Bright Green — 14 Patterns",
        "url": "https://www.terrapinbrightgreen.com",
        "kind": "archive",
        "note": "Le référentiel scientifique des 14 principes du design biophilique"
      },
      {
        "label": "Dezeen — Biophilic Design",
        "url": "https://www.dezeen.com/tag/biophilic-design/",
        "kind": "magazine",
        "note": "Maisons, bureaux et hôtels pionniers de l’architecture biophilique"
      },
      {
        "label": "ArchDaily — Indoor Gardens",
        "url": "https://www.archdaily.com",
        "kind": "magazine",
        "note": "Projets intégrant arbres et patios au cœur des intérieurs"
      }
    ],
    "useCases": [
      "Maisons contemporaines",
      "Bureaux bien-être",
      "Hôtels écologiques",
      "Vérandas & atriums"
    ],
    "image": "/images/interior/biophilic-1.jpg",
    "images": [
      {
        "src": "/images/interior/biophilic-1.jpg",
        "caption": "Enhancing Wellness through Biophilic Interior Design Ideas • 333 ..."
      },
      {
        "src": "/images/interior/biophilic-2.jpg",
        "caption": "Biophilic Living Room Design || Nature-Inspired Serenity || Interior ..."
      },
      {
        "src": "/images/interior/biophilic-3.jpg",
        "caption": "Enhancing Wellness through Biophilic Interior Design Ideas • 333 ..."
      },
      {
        "src": "/images/interior/biophilic-4.jpg",
        "caption": "Biophilic Interior Design: Nature-Inspired Home Decor Ideas | Spacejoy"
      },
      {
        "src": "/images/interior/biophilic-5.jpg",
        "caption": "Minimal Biophilic Living Room Design || Natural Ambiance || Interior ..."
      },
      {
        "src": "/images/interior/biophilic-6.jpg",
        "caption": "Embrace the tranquility of a minimal biophilic living room design that ..."
      },
      {
        "src": "/images/interior/biophilic-7.jpg",
        "caption": "Biophilic Interior Design: Nature-Inspired Home Decor Ideas"
      },
      {
        "src": "/images/interior/biophilic-8.jpg",
        "caption": "Biophilic interior design: living walls | Modern house design, Natural ..."
      }
    ]
  },
  {
    "id": "mediterranean",
    "name": "Méditerranéen",
    "englishName": "Mediterranean Villa Interior",
    "tagline": "Chaux blanche immaculée, voûtes organiques, terre cuite, bois d’olivier et fraîcheur solaire",
    "era": "Vernaculaire → Chic Solaire",
    "origin": "Grèce, Espagne, Italie & Sud de la France",
    "category": "organic-zen",
    "categoryLabel": "Zen, Organique & Nature",
    "aspect": "landscape",
    "accentColor": "#3e7cb1",
    "summary": "Sculpté par le soleil et la mer, l’intérieur méditerranéen célèbre la fraîcheur des murs épais blanchis à la chaux, les banquettes maçonnées en alcôves, les sols en terre cuite ou pierre fraîche et les touches de bleu égéen ou de bois d’olivier.",
    "principles": [
      "Architecture sculptée à la main : niches, arches et banquettes maçonnées",
      "Murs blancs à la chaux reflétant la lumière solaire tout en gardant la fraîcheur",
      "Matières vernaculaires : terre cuite, pierre calcaire, lin et osier",
      "Transitions ouvertes vers les pergolas, terrasses et vues mer"
    ],
    "materials": [
      "Chaux blanche talochée",
      "Terre cuite & pierre naturelle",
      "Bois d’olivier & pin",
      "Lin blanc léger",
      "Céramique émaillée"
    ],
    "iconicFurniture": [
      "Banquette maçonnée couverte de matelas en lin blanc",
      "Grande table conviviale en bois massif patiné",
      "Jarres en terre cuite et céramiques artisanales",
      "Suspensions en fibres naturelles et voilages flottants"
    ],
    "lightingMood": "Soleil méditerranéen éclatant adouci par des murs blancs épais et des volets persiennés.",
    "keywords": [
      "Chaux",
      "Arches",
      "Terre Cuite",
      "Cyclades",
      "Solaire"
    ],
    "palette": [
      {
        "name": "Blanc Chaux",
        "hex": "#f7f5f0"
      },
      {
        "name": "Bleu Égéen",
        "hex": "#3472a8"
      },
      {
        "name": "Terre Cuite",
        "hex": "#c46d46"
      },
      {
        "name": "Olivier",
        "hex": "#76825c"
      }
    ],
    "references": [
      {
        "label": "Côté Sud Magazine",
        "url": "https://www.cotemaison.fr",
        "kind": "magazine",
        "note": "L’esprit méditerranéen de la Provence aux îles grecques"
      },
      {
        "label": "AD España — Casas Mediterráneas",
        "url": "https://www.revistaad.es",
        "kind": "magazine",
        "note": "Fincas d’Ibiza, Minorque et villas blanches contemporaines"
      },
      {
        "label": "Yatzer — Greek Island Villas",
        "url": "https://www.yatzer.com",
        "kind": "magazine",
        "note": "Architecture intérieure cycladique contemporaine"
      }
    ],
    "useCases": [
      "Villas de vacances",
      "Hôtels côtiers",
      "Maisons d’été",
      "Salles de bain minérales"
    ],
    "image": "/images/interior/mediterranean-1.jpg",
    "images": [
      {
        "src": "/images/interior/mediterranean-1.jpg",
        "caption": "Elegant Mediterranean Living Room Decor for Your Forever Home | Arched ..."
      },
      {
        "src": "/images/interior/mediterranean-2.jpg",
        "caption": "modern mediterranean living room - Google Search in 2024 ..."
      },
      {
        "src": "/images/interior/mediterranean-3.jpg",
        "caption": "Like the wooden beams and arches | Mediterranean living room ..."
      },
      {
        "src": "/images/interior/mediterranean-4.jpg",
        "caption": "35 Mediterranean Living Rooms – The Crafty Hacks | Mediterranean ..."
      },
      {
        "src": "/images/interior/mediterranean-5.jpg",
        "caption": "Mediterranean Interior Style: The Ultimate Guide"
      },
      {
        "src": "/images/interior/mediterranean-6.jpg",
        "caption": "55 Mediterranean Living Room Designs"
      },
      {
        "src": "/images/interior/mediterranean-7.jpg",
        "caption": "30 Mediterranean Living Room Ideas: Warm & Inviting Spaces in 2025 ..."
      },
      {
        "src": "/images/interior/mediterranean-8.jpg",
        "caption": "55 Mediterranean Living Room Ideas That Will Transport You To A…"
      }
    ]
  },
  {
    "id": "provencal",
    "name": "Provençal",
    "englishName": "Provençal Bastide Interior",
    "tagline": "Pierres apparentes, tomettes patinées, poutres blanchies, lavande et élégance du Sud",
    "era": "XVIIIe–Aujourd’hui · Bastides & Mas",
    "origin": "France · Provence & Luberon",
    "category": "organic-zen",
    "categoryLabel": "Zen, Organique & Nature",
    "aspect": "portrait",
    "accentColor": "#a88cb5",
    "summary": "Des mas en pierre du Luberon aux bastides d’Aix-en-Provence, l’intérieur provençal respire la douceur de vivre méridionale. Sols en tomettes hexagonales ou dalles de pierre, poutres anciennes, tissus indiens ou lin lavé et palettes inspirées de l’ocre, de l’olive et de la lavande.",
    "principles": [
      "Mise en valeur du bâti ancien : murs de pierre, plafonds à la française et cheminées",
      "Sols authentiques en tomettes de terre cuite ou dalles de pierre vieillie",
      "Palette douce et solaire : ocre, lavande grisée, vert olive et blanc cassé",
      "Art de vivre convivial centré sur la cuisine et la grande tablée"
    ],
    "materials": [
      "Pierre du Luberon",
      "Tomettes anciennes",
      "Bois de chêne & noyer patiné",
      "Lin & tissus provençaux",
      "Fer forgé artisanal"
    ],
    "iconicFurniture": [
      "Grande table de ferme en bois blanchi",
      "Buffet provençal sculpté ou pétrin ancien",
      "Évier monumental en pierre taillée",
      "Chaises paillées et fauteuils en lin naturel"
    ],
    "lightingMood": "Lumière dorée du Sud filtrée par des persiennes entrouvertes sur pierre fraîche.",
    "keywords": [
      "Bastide",
      "Tomettes",
      "Pierre",
      "Luberon",
      "Lavande"
    ],
    "palette": [
      {
        "name": "Ocre Roussillon",
        "hex": "#c98b4e"
      },
      {
        "name": "Pierre Luberon",
        "hex": "#dfd4c3"
      },
      {
        "name": "Vert Olive",
        "hex": "#72805a"
      },
      {
        "name": "Lavande Grisée",
        "hex": "#9987a8"
      }
    ],
    "references": [
      {
        "label": "AD France — Maisons en Provence",
        "url": "https://www.admagazine.fr",
        "kind": "magazine",
        "note": "Mas et bastides revisités par les plus beaux noms de la déco"
      },
      {
        "label": "Souleiado — Tissus de Provence",
        "url": "https://www.souleiado.com",
        "kind": "studio",
        "note": "Patrimoine textile provençal historique depuis 1806"
      },
      {
        "label": "Côté Sud — Bastides",
        "url": "https://www.cotemaison.fr",
        "kind": "magazine",
        "note": "Architectures intérieures et jardins de Provence"
      }
    ],
    "useCases": [
      "Mas & bastides",
      "Cuisines de campagne",
      "Maisons d’hôtes",
      "Salles à manger familiales"
    ],
    "image": "/images/interior/provencal-1.jpg",
    "images": [
      {
        "src": "/images/interior/provencal-1.jpg",
        "caption": "Provencal living room | French country house, House design, House interior"
      },
      {
        "src": "/images/interior/provencal-2.jpg",
        "caption": "Provence Style Living Room | French country living room, French ..."
      },
      {
        "src": "/images/interior/provencal-3.jpg",
        "caption": "The Ultimate French Country Living Room Guide - Edward George | French ..."
      },
      {
        "src": "/images/interior/provencal-4.jpg",
        "caption": "13 French Cottage Living Room Designs To Adore - DreamyHomeStyle ..."
      },
      {
        "src": "/images/interior/provencal-5.jpg",
        "caption": "Décor de Provence | Provence style interior, Barn renovation, Home ..."
      },
      {
        "src": "/images/interior/provencal-6.jpg",
        "caption": "Neutral Provence Living Room with Elegant Furniture | French villa ..."
      },
      {
        "src": "/images/interior/provencal-7.jpg",
        "caption": "15 Provence Style Interior Designs That Are More Than Inviting |…"
      },
      {
        "src": "/images/interior/provencal-8.jpg",
        "caption": "15 Provence Style Interior Designs That Are More Than Inviting ..."
      }
    ]
  },
  {
    "id": "alpine-chalet",
    "name": "Chalet Alpin & Rustique Chic",
    "englishName": "Modern Alpine Chalet",
    "tagline": "Vieux bois brossé, pierre de taille, cheminée centrale, peaux lainées et refuge de montagne",
    "era": "Vernaculaire → Montagne Contemporaine",
    "origin": "Alpes · France, Suisse & Autriche",
    "category": "organic-zen",
    "categoryLabel": "Zen, Organique & Nature",
    "aspect": "landscape",
    "accentColor": "#a87144",
    "summary": "Loin du chalet surchargé d’autrefois, le Chalet Alpin contemporain sublime la tradition montagnarde par des lignes architecturales épurées. Murs en vieux mélèze brossé, larges baies ouvrant sur les sommets enneigés, cheminée monumentale en pierre et textiles ultra-douillets en laine et fourrure.",
    "principles": [
      "Enveloppe chaleureuse en bois massif brossé (mélèze, épicéa, vieux chêne)",
      "Cadrage panoramique des sommets enneigés par de grandes baies vitrées",
      "Cheminée centrale en pierre brute ou métal noirci comme cœur du foyer",
      "Superposition de textiles tactiles : laine bouclée, feutre, cachemire et peaux"
    ],
    "materials": [
      "Vieux mélèze & épicéa brossé",
      "Pierre de taille & ardoise",
      "Laine épaisse & feutre",
      "Cuir sellier",
      "Acier noirci"
    ],
    "iconicFurniture": [
      "Canapés profonds en laine bouclée face à la cheminée",
      "Table monumentale en tronc ou planches massives",
      "Fauteuils en cuir et bois sculpté (style Charlotte Perriand)",
      "Luminaires en laiton brossé ou verre soufflé chaud"
    ],
    "lightingMood": "Lueur ambrée d’un feu de bois contrastant avec le bleu cristallin de la neige au dehors.",
    "keywords": [
      "Chalet",
      "Mélèze",
      "Cheminée",
      "Montagne",
      "Perriand"
    ],
    "palette": [
      {
        "name": "Mélèze Brossé",
        "hex": "#9b6b43"
      },
      {
        "name": "Pierre Ardoise",
        "hex": "#4a4e52"
      },
      {
        "name": "Laine Neige",
        "hex": "#f2eee6"
      },
      {
        "name": "Cuir Montagne",
        "hex": "#6c3f26"
      }
    ],
    "references": [
      {
        "label": "AD France — Chalets de Montagne",
        "url": "https://www.admagazine.fr",
        "kind": "magazine",
        "note": "Les plus beaux chalets contemporains de Megève, Verbier et Courchevel"
      },
      {
        "label": "Charlotte Perriand — Archives",
        "url": "https://www.charlotteperriand.com",
        "kind": "archive",
        "note": "L’œuvre pionnière de Perriand pour l’habitat de montagne moderne"
      },
      {
        "label": "Wallpaper* — Alpine Architecture",
        "url": "https://www.wallpaper.com",
        "kind": "magazine",
        "note": "Refuges alpins et chalets minimalistes en bois et pierre"
      }
    ],
    "useCases": [
      "Chalets de montagne",
      "Maisons en forêt",
      "Hôtels de ski",
      "Salons d’hiver"
    ],
    "image": "/images/interior/alpine-chalet-1.jpg",
    "images": [
      {
        "src": "/images/interior/alpine-chalet-1.jpg",
        "caption": "Cozy Chalet Living Room with Fireplace | Luxury ski chalets in megeve ..."
      },
      {
        "src": "/images/interior/alpine-chalet-2.jpg",
        "caption": "Chalet Banda Living Room with Oversized Marble Fireplace | Modern ski ..."
      },
      {
        "src": "/images/interior/alpine-chalet-3.jpg",
        "caption": "Rustic Stone Fireplace in a Cozy Chalet Style Living Room | Modern ..."
      },
      {
        "src": "/images/interior/alpine-chalet-4.jpg",
        "caption": "CHALET iNTERIOR FOR MOUNTAIN LOVERS⛰ on Instagram: \"🔥One of the most ..."
      },
      {
        "src": "/images/interior/alpine-chalet-5.jpg",
        "caption": "Ski cottage living room with fireplace | Modern ski chalet living room ..."
      },
      {
        "src": "/images/interior/alpine-chalet-6.jpg",
        "caption": "Luxurious Mountain Chalet Living Room Inspiration 🏔️🔥 | Rustik ..."
      },
      {
        "src": "/images/interior/alpine-chalet-7.jpg",
        "caption": "CHALETS INTERIOR | Alperna"
      },
      {
        "src": "/images/interior/alpine-chalet-8.jpg",
        "caption": "Pin on Fireplace | Mountain home interiors, Chalet living room, Cabin ..."
      }
    ]
  },
  {
    "id": "industrial-loft",
    "name": "Loft Industriel",
    "englishName": "Industrial Loft Interior",
    "tagline": "Briques rouges apparentes, verrières atelier, acier noir, conduits visibles et grands volumes",
    "era": "1960–Aujourd’hui · SoHo New York",
    "origin": "États-Unis & Europe · Usines réhabilitées",
    "category": "industrial-urban",
    "categoryLabel": "Industriel, Loft & Atmosphérique",
    "aspect": "landscape",
    "accentColor": "#b55d3c",
    "summary": "Né de la reconversion des manufactures et entrepôts de SoHo en ateliers d’artistes, le Loft Industriel célèbre la beauté brute des structures d’origine : plafonds cathédrale, poutres IPN rivetées, briques patinées, verrières d’atelier et grands plateaux ouverts sans cloisons.",
    "principles": [
      "Plan libre spectaculaire avec grandes hauteurs sous plafond et mezzanines",
      "Structure et réseaux assumés : poutres acier, briques, gaines et tuyaux",
      "Cloisons verrières en acier noir pour structurer sans couper la lumière",
      "Mobilier de métier chiné associé à de grands canapés en cuir vieilli"
    ],
    "materials": [
      "Brique rouge patinée",
      "Acier brut & fonte",
      "Béton ciré",
      "Bois massif récupéré",
      "Cuir vieilli"
    ],
    "iconicFurniture": [
      "Canapé club ou Chesterfield en cuir cognac patiné",
      "Table d’atelier sur tréteaux ou pieds en fonte",
      "Chaises Tolix en acier galvanisé",
      "Suspensions émaillées d’usine et lampes Jieldé"
    ],
    "lightingMood": "Lumière zénithale de grandes verrières le jour, halos chauds d’ampoules filament le soir.",
    "keywords": [
      "Loft",
      "Brique",
      "Verrière",
      "Acier",
      "SoHo"
    ],
    "palette": [
      {
        "name": "Brique Patinée",
        "hex": "#a85239"
      },
      {
        "name": "Acier Brut",
        "hex": "#2f3338"
      },
      {
        "name": "Béton Ciré",
        "hex": "#8c8e8c"
      },
      {
        "name": "Cuir Vieilli",
        "hex": "#854f2d"
      }
    ],
    "references": [
      {
        "label": "ArchDaily — Industrial Lofts",
        "url": "https://www.archdaily.com",
        "kind": "magazine",
        "note": "Réhabilitations d’usines et d’entrepôts en lofts d’architectes"
      },
      {
        "label": "Jieldé — Luminaires Industriels",
        "url": "https://www.jielde.com",
        "kind": "studio",
        "note": "Lampes articulées industrielles fabriquées à Lyon depuis 1950"
      },
      {
        "label": "Tolix — Mobilier Métal",
        "url": "https://www.tolix.com",
        "kind": "studio",
        "note": "Icône française du mobilier industriel en tôle emboutie"
      }
    ],
    "useCases": [
      "Lofts & ateliers",
      "Bureaux créatifs",
      "Restaurants urbains",
      "Bars & brasseries"
    ],
    "image": "/images/interior/industrial-loft-1.jpg",
    "images": [
      {
        "src": "/images/interior/industrial-loft-1.jpg",
        "caption": "Industrial Loft Living Room: Exposed Brick & Modern Design | Brick…"
      },
      {
        "src": "/images/interior/industrial-loft-2.jpg",
        "caption": "Minimalist brick decor | Industrial loft living room decor, Modern…"
      },
      {
        "src": "/images/interior/industrial-loft-3.jpg",
        "caption": "Brooklyn Loft - Industrial - Living Room - New York - by Studio ai ..."
      },
      {
        "src": "/images/interior/industrial-loft-4.jpg",
        "caption": "New York Red Brick Loft Interior | Loft style interior, Loft interiors ..."
      },
      {
        "src": "/images/interior/industrial-loft-5.jpg",
        "caption": "Get more from AutoPrint Interior Design on Patreon | Industrial loft ..."
      },
      {
        "src": "/images/interior/industrial-loft-6.jpg",
        "caption": "Modern Loft Design with Exposed Brick"
      },
      {
        "src": "/images/interior/industrial-loft-7.jpg",
        "caption": "Create a Vintage Industrial Loft with Exposed Brick Walls | Industrial ..."
      },
      {
        "src": "/images/interior/industrial-loft-8.jpg",
        "caption": "The Secret Color Formula for a Stunning NYC Industrial Loft Revealed ..."
      }
    ]
  },
  {
    "id": "soft-industrial",
    "name": "Industriel Doux",
    "englishName": "Soft Industrial Interior",
    "tagline": "Structure métallique brute adoucie par du bois chaud, des textiles cosy et des teintes neutres",
    "era": "2018–Aujourd’hui · Loft Raffiné",
    "origin": "Europe & Amérique du Nord",
    "category": "industrial-urban",
    "categoryLabel": "Industriel, Loft & Atmosphérique",
    "aspect": "portrait",
    "accentColor": "#a88362",
    "summary": "Évolution plus chaleureuse et résidentielle du loft brut, l’Industriel Doux conserve l’ossature graphique (verrières fines, béton, métal noir) mais l’enveloppe de confort : tapis berbères moelleux, bois miel, rideaux en lin, plantes vertes et éclairages indirects tamisés.",
    "principles": [
      "Équilibre entre matériaux bruts (métal, béton) et matières douces (lin, laine, bois)",
      "Verrières aux profilés affinés laissant circuler une lumière généreuse",
      "Palette adoucie de taupe, sable, cognac et noir mat",
      "Confort acoustique et tactile grâce aux tapis épais et voilages"
    ],
    "materials": [
      "Métal noir mat",
      "Chêne miel",
      "Béton doux",
      "Cuir souple & velours",
      "Lin & laine"
    ],
    "iconicFurniture": [
      "Verrière d’atelier fine séparant cuisine et salon",
      "Canapé généreux en tissu naturel ou cuir camel",
      "Table en chêne massif sur piètement acier minimaliste",
      "Suspensions en verre fumé et métal brossé"
    ],
    "lightingMood": "Ambiance urbaine douce mariant lumière naturelle et lampes à verre fumé chaleureuses.",
    "keywords": [
      "Soft Industrial",
      "Verrière",
      "Chaleureux",
      "Urbain",
      "Équilibre"
    ],
    "palette": [
      {
        "name": "Chêne Miel",
        "hex": "#b88a5c"
      },
      {
        "name": "Noir Mat",
        "hex": "#252629"
      },
      {
        "name": "Lin Greige",
        "hex": "#dad2c6"
      },
      {
        "name": "Camel Doux",
        "hex": "#a86b42"
      }
    ],
    "references": [
      {
        "label": "Milk Decoration — Lofts",
        "url": "https://www.milkdecoration.com",
        "kind": "magazine",
        "note": "Appartements urbains mêlant esprit atelier et douceur familiale"
      },
      {
        "label": "Elle Decoration — Soft Industrial",
        "url": "https://www.elledecoration.co.uk",
        "kind": "magazine",
        "note": "Comment adoucir les codes industriels avec des matières chaleureuses"
      },
      {
        "label": "Menu / Audo Copenhagen",
        "url": "https://audocph.com",
        "kind": "studio",
        "note": "Design urbain raffiné mêlant acier, bois et textiles tactiles"
      }
    ],
    "useCases": [
      "Appartements urbains",
      "Cuisines ouvertes",
      "Lofts familiaux",
      "Espaces de coworking"
    ],
    "image": "/images/interior/soft-industrial-1.jpg",
    "images": [
      {
        "src": "/images/interior/soft-industrial-1.jpg",
        "caption": "Cozy Industrial Living Room Design Ideas in 2025 | Industrial interior ..."
      },
      {
        "src": "/images/interior/soft-industrial-2.jpg",
        "caption": "23 Industrial Living Rooms with a Soft Edge That Feel Warm"
      },
      {
        "src": "/images/interior/soft-industrial-3.jpg",
        "caption": "23 Industrial Living Rooms with a Soft Edge That Feel Warm"
      },
      {
        "src": "/images/interior/soft-industrial-4.jpg",
        "caption": "Industrial Living Room Look: Raw Elegance Meets Cozy Comfort"
      },
      {
        "src": "/images/interior/soft-industrial-5.jpg",
        "caption": "Urban Elegance: A Transitional Loft Haven | Modern loft interior with ..."
      },
      {
        "src": "/images/interior/soft-industrial-6.jpg",
        "caption": "Stunning Industrial Loft Apartment Design | Loft interior design ..."
      },
      {
        "src": "/images/interior/soft-industrial-7.jpg",
        "caption": "urban loft apartment brick black aesthetic | Loft interior design,…"
      },
      {
        "src": "/images/interior/soft-industrial-8.jpg",
        "caption": "Industrial Loft: Raw Elegance Meets Modern Luxury | Loft interiors ..."
      }
    ]
  },
  {
    "id": "dark-academia",
    "name": "Dark Academia",
    "englishName": "Dark Academia Library Interior",
    "tagline": "Bibliothèques toute hauteur, acajou sombre, cuir chesterfield, laiton vieilli et mystère érudit",
    "era": "2019–Aujourd’hui · Héritage Oxbridge",
    "origin": "Royaume-Uni & Nouvelle-Angleterre",
    "category": "industrial-urban",
    "categoryLabel": "Industriel, Loft & Atmosphérique",
    "aspect": "portrait",
    "accentColor": "#8c6239",
    "summary": "Inspiré par les bibliothèques universitaires d’Oxford, les cabinets de travail anciens et la littérature classique, le Dark Academia enveloppe l’espace d’une aura érudite et romanesque. Murs couverts de livres reliés, boiseries sombres, bustes en plâtre, globes anciens et lampes de banquier créent un sanctuaire intellectuel.",
    "principles": [
      "Bibliothèques monumentales du sol au plafond avec échelle coulissante",
      "Palette automnale et sombre : brun tabac, vert chasseur, bordeaux et ocre",
      "Objets de savoir et d’art : manuscrits, bustes antiques, tableaux à l’huile",
      "Atmosphère feutrée, silencieuse et propice à la lecture et à l’étude"
    ],
    "materials": [
      "Noyer & acajou sombre",
      "Cuir vieilli capitonné",
      "Laiton patiné",
      "Tweed & laine écossaise",
      "Papier ancien & parchemin"
    ],
    "iconicFurniture": [
      "Bibliothèque sur-mesure en bois foncé avec échelle en laiton",
      "Grand bureau ministre à plateau de cuir vert doré aux petits fers",
      "Fauteuil Club ou Chesterfield en cuir brun patiné",
      "Lampe de banquier en laiton et verre vert opaline"
    ],
    "lightingMood": "Halos intimes de lampes de bureau et de bougies découpant la pénombre des boiseries.",
    "keywords": [
      "Bibliothèque",
      "Érudit",
      "Cuir",
      "Oxbridge",
      "Boiseries"
    ],
    "palette": [
      {
        "name": "Acajou Ancien",
        "hex": "#3d2317"
      },
      {
        "name": "Vert Bibliothèque",
        "hex": "#1e3d30"
      },
      {
        "name": "Laiton Vieilli",
        "hex": "#b08a4a"
      },
      {
        "name": "Parchemin",
        "hex": "#dfd2bc"
      }
    ],
    "references": [
      {
        "label": "Architectural Digest — Libraries",
        "url": "https://www.architecturaldigest.com",
        "kind": "magazine",
        "note": "Les plus belles bibliothèques privées et bureaux boisés"
      },
      {
        "label": "Bodleian Libraries — Oxford",
        "url": "https://www.bodleian.ox.ac.uk",
        "kind": "museum",
        "note": "Source d’inspiration architecturale majeure de l’esthétique Dark Academia"
      },
      {
        "label": "House & Garden — Dark Rooms",
        "url": "https://www.houseandgarden.co.uk",
        "kind": "magazine",
        "note": "L’art britannique des pièces sombres et enveloppantes"
      }
    ],
    "useCases": [
      "Bibliothèques privées",
      "Bureaux à domicile",
      "Salons de lecture",
      "Bars littéraires"
    ],
    "image": "/images/interior/dark-academia-1.jpg",
    "images": [
      {
        "src": "/images/interior/dark-academia-1.jpg",
        "caption": "20 Dark Academia Living Room Interior Designs To Fuel Your Dreams! -…"
      },
      {
        "src": "/images/interior/dark-academia-2.jpg",
        "caption": "Dark Academia Living Room Bookish Bliss: Library-Inspired Shelving ..."
      },
      {
        "src": "/images/interior/dark-academia-3.jpg",
        "caption": "Luxurious Dark Academia Living Room with Black Leather Sofa, Vintage ..."
      },
      {
        "src": "/images/interior/dark-academia-4.jpg",
        "caption": "Pin by 𝐈𝐬𝐚𝐛𝐞𝐥𝐥𝐚 on dark academia | Home library design, Home interior ..."
      },
      {
        "src": "/images/interior/dark-academia-5.jpg",
        "caption": "Pin di dark academia living room"
      },
      {
        "src": "/images/interior/dark-academia-6.jpg",
        "caption": "20 Dark Academia Living Room Interior Designs To Fuel Your Dreams! -…"
      },
      {
        "src": "/images/interior/dark-academia-7.jpg",
        "caption": "Dark Academia Home Library | Dark living rooms, Dark academia living ..."
      },
      {
        "src": "/images/interior/dark-academia-8.jpg",
        "caption": "Dark Living Room Renovation Inspiration, Dark Academia Living Room ..."
      }
    ]
  },
  {
    "id": "moody-dramatic",
    "name": "Moody & Dramatique",
    "englishName": "Moody Dramatic Interior",
    "tagline": "Murs sombres enveloppants, velours profonds, pierres veinées et éclairage théâtral",
    "era": "2018–Aujourd’hui · Chiaroscuro Moderne",
    "origin": "Europe · Londres, Paris & Anvers",
    "category": "industrial-urban",
    "categoryLabel": "Industriel, Loft & Atmosphérique",
    "aspect": "portrait",
    "accentColor": "#5b7a6c",
    "summary": "Loin de rétrécir l’espace, les teintes sombres — vert forêt, bleu nuit, aubergine, anthracite — effacent les limites des murs et créent un écrin d’une intensité cinématographique. Les matières nobles (velours, marbre noir, laiton brossé) y captent chaque rayon de lumière avec un relief saisissant.",
    "principles": [
      "Color-drenching : murs, plinthes et parfois plafonds peints dans une même teinte profonde",
      "Éclairage scénographié en clair-obscur privilégiant les sources basses et indirectes",
      "Contrastes tactiles entre peintures ultra-mates et reflets de laiton ou verre",
      "Atmosphère intime, sensuelle et sophistiquée de club privé"
    ],
    "materials": [
      "Peintures mates profondes",
      "Velours de mohair",
      "Marbre Nero Marquina",
      "Chêne brûlé ou teinté noir",
      "Laiton brossé"
    ],
    "iconicFurniture": [
      "Canapé profond en velours vert sapin, cognac ou anthracite",
      "Table basse en marbre noir veiné de blanc",
      "Appliques murales sculpturales en laiton diffusant une lumière rasante",
      "Rideaux lourds tombant du plafond au sol"
    ],
    "lightingMood": "Clair-obscur cinématographique sculpté par des appliques chaudes et bougies.",
    "keywords": [
      "Moody",
      "Color Drenching",
      "Velours",
      "Clair-Obscur",
      "Intime"
    ],
    "palette": [
      {
        "name": "Vert Forêt",
        "hex": "#1d352e"
      },
      {
        "name": "Bleu Nuit",
        "hex": "#1b263b"
      },
      {
        "name": "Aubergine",
        "hex": "#3d2233"
      },
      {
        "name": "Laiton Doux",
        "hex": "#c49e58"
      }
    ],
    "references": [
      {
        "label": "Abigail Ahern",
        "url": "https://abigailahern.com",
        "kind": "studio",
        "note": "Pionnière britannique des intérieurs sombres, glamour et enveloppants"
      },
      {
        "label": "Farrow & Ball — Dark Colours",
        "url": "https://www.farrow-ball.com",
        "kind": "studio",
        "note": "Teintes profondes emblématiques (Hague Blue, Railings, Studio Green)"
      },
      {
        "label": "Elle Decor — Moody Interiors",
        "url": "https://www.elledecor.com",
        "kind": "magazine",
        "note": "Salons et chambres sombres à l’atmosphère dramatique"
      }
    ],
    "useCases": [
      "Salons cinéma",
      "Chambres cocons",
      "Restaurants intimistes",
      "Bars & lounges"
    ],
    "image": "/images/interior/moody-dramatic-1.jpg",
    "images": [
      {
        "src": "/images/interior/moody-dramatic-1.jpg",
        "caption": "Dark and Moody lounge with a green velvet Sofa. | Moody living room ..."
      },
      {
        "src": "/images/interior/moody-dramatic-2.jpg",
        "caption": "Moody Dark Green Living Room Decor Ideas | Emerald green aesthetic ..."
      },
      {
        "src": "/images/interior/moody-dramatic-3.jpg",
        "caption": "Moody Green living room | Dark green living room, Dark living rooms ..."
      },
      {
        "src": "/images/interior/moody-dramatic-4.jpg",
        "caption": "10 Inviting Dark Green Living Room Ideas to Create a Cosy Space ..."
      },
      {
        "src": "/images/interior/moody-dramatic-5.jpg",
        "caption": "29 Ways To Transform Your Living Room Into A Space With Deep Greens…"
      },
      {
        "src": "/images/interior/moody-dramatic-6.jpg",
        "caption": "29 Moody Living Room Ideas: Create an Enchanting Atmosphere | Dark ..."
      },
      {
        "src": "/images/interior/moody-dramatic-7.jpg",
        "caption": "37 Dark and Moody Living Room Ideas for a Cozy Sophisticated Space ..."
      },
      {
        "src": "/images/interior/moody-dramatic-8.jpg",
        "caption": "Moody Green Living Room"
      }
    ]
  },
  {
    "id": "steampunk-industrial",
    "name": "Néo-Victorien Industriel",
    "englishName": "Steampunk & Victorian Industrial",
    "tagline": "Cuivre riveté, laiton mécanique, cuir vieilli, verres fumés et cabinet d’inventeur",
    "era": "XIXe Réinventé · Rétro-Industriel",
    "origin": "Europe & Royaume-Uni · Esprit Jules Verne",
    "category": "industrial-urban",
    "categoryLabel": "Industriel, Loft & Atmosphérique",
    "aspect": "square",
    "accentColor": "#c47d42",
    "summary": "À la croisée de l’esthétique victorienne et de la révolution industrielle, cet univers évoque le cabinet d’un explorateur ou d’un inventeur façon Jules Verne. Tuyauteries en cuivre poli, malles de voyage en cuir clouté, cartes anciennes, globes et ampoules Edison composent un décor narratif hors du temps.",
    "principles": [
      "Alliance de l’élégance victorienne et de la mécanique industrielle du XIXe",
      "Omniprésence des métaux chauds : cuivre, laiton, bronze et fonte rivetée",
      "Objets scientifiques et d’exploration : horloges, baromètres, cartes et globes",
      "Atmosphère chaleureuse de club d’explorateurs ou d’atelier d’horloger"
    ],
    "materials": [
      "Cuivre & laiton riveté",
      "Cuir sellier clouté",
      "Fonte noire",
      "Bois foncé patiné",
      "Verre soufflé & ampoules Edison"
    ],
    "iconicFurniture": [
      "Fauteuil aviateur ou Chesterfield en cuir usé et aluminium/cuivre",
      "Malle de voyage ancienne transformée en table basse",
      "Luminaires en tuyaux de cuivre et cages métalliques",
      "Vitrines d’apothicaire et horloges à mécanisme apparent"
    ],
    "lightingMood": "Lueur ambrée et chaleureuse des filaments Edison réverbérée par le cuivre.",
    "keywords": [
      "Cuivre",
      "Jules Verne",
      "Mécanique",
      "Explorateur",
      "Vintage"
    ],
    "palette": [
      {
        "name": "Cuivre Poli",
        "hex": "#b86b35"
      },
      {
        "name": "Bronze Sombre",
        "hex": "#4a3728"
      },
      {
        "name": "Cuir Tabac",
        "hex": "#6e3f23"
      },
      {
        "name": "Acier Fonte",
        "hex": "#2a2b2d"
      }
    ],
    "references": [
      {
        "label": "Maison Deyrolle — Paris",
        "url": "https://www.deyrolle.com",
        "kind": "museum",
        "note": "Cabinet de curiosités historique parisien, source d’inspiration unique"
      },
      {
        "label": "Timothy Oulton",
        "url": "https://www.timothyoulton.com",
        "kind": "studio",
        "note": "Mobilier inspiré des malles, de l’aviation et de l’héritage britannique"
      },
      {
        "label": "World of Interiors — Cabinets",
        "url": "https://www.worldofinteriors.com",
        "kind": "magazine",
        "note": "Intérieurs excentriques et cabinets de collectionneurs"
      }
    ],
    "useCases": [
      "Bars thématiques",
      "Bureaux d’exception",
      "Salles de jeux & billard",
      "Hôtels narratifs"
    ],
    "image": "/images/interior/steampunk-industrial-1.jpg",
    "images": [
      {
        "src": "/images/interior/steampunk-industrial-1.jpg",
        "caption": "Steampunk Living Room Phone Wallpaper | Steampunk copper design ..."
      },
      {
        "src": "/images/interior/steampunk-industrial-2.jpg",
        "caption": "Steampunk Interior Design Ideas"
      },
      {
        "src": "/images/interior/steampunk-industrial-3.jpg",
        "caption": "A Home with a Steampunk-Style Accent and Interiors | Interieur ..."
      },
      {
        "src": "/images/interior/steampunk-industrial-4.jpg",
        "caption": "Steampunk Living Room Ideas | Steam punk interior design, Steampunk ..."
      },
      {
        "src": "/images/interior/steampunk-industrial-5.jpg",
        "caption": "Steampunk Clock and Gears Style Room | Steampunk interior design ..."
      },
      {
        "src": "/images/interior/steampunk-industrial-6.jpg",
        "caption": "STEAMPUNK : bientôt la déco de mon salon ^^ | Steampunk interior ..."
      },
      {
        "src": "/images/interior/steampunk-industrial-7.jpg",
        "caption": "Download Victorian Steampunk Interior Image - Steampunk, Victorian ..."
      },
      {
        "src": "/images/interior/steampunk-industrial-8.jpg",
        "caption": "Steampunk Office Phone Wallpaper | Steampunk decor, Steampunk office ..."
      }
    ]
  },
  {
    "id": "moroccan-riad",
    "name": "Marocain & Riad",
    "englishName": "Moroccan Riad Interior",
    "tagline": "Zelliges géométriques, tadelakt satiné, arcs outrepassés, lanternes ajourées et patios frais",
    "era": "Médiéval–Aujourd’hui · Art Mauresque",
    "origin": "Maroc · Marrakech & Fès",
    "category": "global-craft",
    "categoryLabel": "Monde & Savoir-Faire",
    "aspect": "portrait",
    "accentColor": "#c95b3c",
    "summary": "Construit autour d’un patio intérieur frais et lumineux, le riad marocain est un sommet d’artisanat sensoriel. Les murs lissés au tadelakt imperméable dialoguent avec les mosaïques de zelliges taillés main, les plafonds en bois de cèdre peint (zouak) et les jeux d’ombres dentelés des lanternes en laiton.",
    "principles": [
      "Architecture introvertie organisée autour d’un patio végétalisé et d’un bassin",
      "Excellence artisanale : zelliges, stuc ciselé (gebs) et tadelakt à la chaux",
      "Arcs outrepassés ou polylobés encadrant les perspectives",
      "Salons bas conviviaux (sedari) riches en coussins, tapis berbères et couleurs épicées"
    ],
    "materials": [
      "Zellige émaillé taillé main",
      "Tadelakt satiné",
      "Bois de cèdre sculpté",
      "Laiton ajouré",
      "Laine & soie végétale sabra"
    ],
    "iconicFurniture": [
      "Banquette basse marocaine garnie de coussins brodés",
      "Lanternes suspendues en laiton ciselé",
      "Table plateau en cuivre martelé sur piètement en cèdre",
      "Tapis berbères Beni Ouarain, Azilal ou Boucherouite"
    ],
    "lightingMood": "Dentelles d’ombres et de lumières projetées par les moucharabiehs et lanternes en laiton.",
    "keywords": [
      "Riad",
      "Zellige",
      "Tadelakt",
      "Marrakech",
      "Artisanat"
    ],
    "palette": [
      {
        "name": "Terracotta Marrakech",
        "hex": "#c45a3b"
      },
      {
        "name": "Bleu Majorelle",
        "hex": "#2546a8"
      },
      {
        "name": "Vert Zellige",
        "hex": "#2a6b54"
      },
      {
        "name": "Ocre Safran",
        "hex": "#d99b2e"
      }
    ],
    "references": [
      {
        "label": "Jardin Majorelle & Musée YSL",
        "url": "https://www.jardinmajorelle.com",
        "kind": "museum",
        "note": "Couleurs, artisanat et architecture emblématiques de Marrakech"
      },
      {
        "label": "El Fenn — Marrakech",
        "url": "https://el-fenn.com",
        "kind": "studio",
        "note": "Riad iconique mêlant tadelakt, art contemporain et couleurs vibrantes"
      },
      {
        "label": "Architectural Digest — Moroccan Riads",
        "url": "https://www.architecturaldigest.com",
        "kind": "magazine",
        "note": "Sélection de riads restaurés entre tradition et modernité"
      }
    ],
    "useCases": [
      "Maisons avec patio",
      "Salles de bain en tadelakt",
      "Spas & hammams",
      "Hôtels-boutiques"
    ],
    "image": "/images/interior/moroccan-riad-1.jpg",
    "images": [
      {
        "src": "/images/interior/moroccan-riad-1.jpg",
        "caption": "Elegant Traditional Moroccan Decor – Authentic Riad Interior with ..."
      },
      {
        "src": "/images/interior/moroccan-riad-2.jpg",
        "caption": "Classic Moroccan Riad Living Room With Arches & Zellige Tiles ..."
      },
      {
        "src": "/images/interior/moroccan-riad-3.jpg",
        "caption": "🌿 Moroccan Decor Living Room Ideas: Transform Your Space with Jewel ..."
      },
      {
        "src": "/images/interior/moroccan-riad-4.jpg",
        "caption": "Moroccan Riad White Interior Decor | Moroccan interiors, Moroccan home ..."
      },
      {
        "src": "/images/interior/moroccan-riad-5.jpg",
        "caption": "Salon zellige | Moroccan home decor, Living room designs, Restaurant ..."
      },
      {
        "src": "/images/interior/moroccan-riad-6.jpg",
        "caption": "#riad #beautifulriad #salon #kilim #rugs #lanterns #moroccanstyle # ..."
      },
      {
        "src": "/images/interior/moroccan-riad-7.jpg",
        "caption": "MOROCCAN STYLE COURTYARD | Home interior design, Moroccan houses,…"
      },
      {
        "src": "/images/interior/moroccan-riad-8.jpg",
        "caption": "Pin by N. Pleites on architecture & design | Moroccan interiors ..."
      }
    ]
  },
  {
    "id": "tropical-balinese",
    "name": "Tropical & Balinais",
    "englishName": "Balinese Tropical Modern",
    "tagline": "Teck sculpté, bambou, pierre volcanique, ventilation naturelle et continuité dedans-dehors",
    "era": "Vernaculaire → Resort Contemporain",
    "origin": "Indonésie · Bali",
    "category": "global-craft",
    "categoryLabel": "Monde & Savoir-Faire",
    "aspect": "landscape",
    "accentColor": "#5c8c5e",
    "summary": "Dans les villas balinaises contemporaines, les murs s’effacent pour laisser entrer la brise tropicale, le chant de l’eau et la jungle luxuriante. Charpentes en teck ou bambou, pierre volcanique sombre, bassins miroirs et voilages blancs composent un art de vivre sensoriel et apaisant.",
    "principles": [
      "Espaces de vie semi-ouverts effaçant la frontière entre intérieur et jardin tropical",
      "Toitures hautes en bois ou bambou favorisant la ventilation naturelle",
      "Harmonie entre bois exotiques chauds, pierre volcanique et végétation dense",
      "Intégration de bassins, douches extérieures et matériaux locaux artisanaux"
    ],
    "materials": [
      "Bois de teck & suar",
      "Bambou structurel",
      "Pierre volcanique & terrazzo",
      "Rotin & jacinthe d’eau",
      "Coton & lin blanc"
    ],
    "iconicFurniture": [
      "Lit à baldaquin en teck drapé de mousseline blanche",
      "Daybed généreux face au jardin ou à la piscine",
      "Baignoire sculptée dans un bloc de pierre de rivière",
      "Tables et bancs en bois massif de suar"
    ],
    "lightingMood": "Lumière tropicale filtrée par les palmes et reflets scintillants des bassins.",
    "keywords": [
      "Bali",
      "Teck",
      "Dedans-Dehors",
      "Tropical",
      "Bambou"
    ],
    "palette": [
      {
        "name": "Vert Jungle",
        "hex": "#36613e"
      },
      {
        "name": "Teck Chaud",
        "hex": "#96633c"
      },
      {
        "name": "Pierre Volcanique",
        "hex": "#454648"
      },
      {
        "name": "Sable Corail",
        "hex": "#ece4d6"
      }
    ],
    "references": [
      {
        "label": "Ibuku — Bamboo Architecture",
        "url": "https://ibuku.com",
        "kind": "studio",
        "note": "Architecture intérieure organique en bambou à Bali"
      },
      {
        "label": "ArchDaily — Bali Villas",
        "url": "https://www.archdaily.com",
        "kind": "magazine",
        "note": "Villas tropicales contemporaines ouvertes sur la nature"
      },
      {
        "label": "Aman Resorts — Amankila & Amandari",
        "url": "https://www.aman.com",
        "kind": "studio",
        "note": "Référence mondiale de l’architecture hôtelière balinaise"
      }
    ],
    "useCases": [
      "Villas tropicales",
      "Hôtels resorts",
      "Spas de plein air",
      "Maisons de vacances"
    ],
    "image": "/images/interior/tropical-balinese-1.jpg",
    "images": [
      {
        "src": "/images/interior/tropical-balinese-1.jpg",
        "caption": "Modern Tropical Interior Design"
      },
      {
        "src": "/images/interior/tropical-balinese-2.jpg",
        "caption": "Bali living room | Open living area in the middle, Natural material ..."
      },
      {
        "src": "/images/interior/tropical-balinese-3.jpg",
        "caption": "Lamori House - Bali Interiors | Bali style home, Dream house exterior ..."
      },
      {
        "src": "/images/interior/tropical-balinese-4.jpg",
        "caption": "Pin by David Vielmetter on Wohnen | Home interior design, Bali style ..."
      },
      {
        "src": "/images/interior/tropical-balinese-5.jpg",
        "caption": "Bring Bali Home: 17 Interior Design Tips for Peaceful Living! | Bali ..."
      },
      {
        "src": "/images/interior/tropical-balinese-6.jpg",
        "caption": "The Main Living Room - Tropical - Living Room - Other - by Amandara ..."
      },
      {
        "src": "/images/interior/tropical-balinese-7.jpg",
        "caption": "Balinese Style Living Room Decor"
      },
      {
        "src": "/images/interior/tropical-balinese-8.jpg",
        "caption": "Tropical Living Room Design | Tropical style interior, Living area ..."
      }
    ]
  },
  {
    "id": "mexican-hacienda",
    "name": "Mexicain & Hacienda Moderne",
    "englishName": "Modern Mexican Hacienda",
    "tagline": "Murs ocre et terracotta façon Barragán, adobe texturé, artisanat textile et ombres solaires",
    "era": "1950–Aujourd’hui · Héritage Barragán",
    "origin": "Mexique · Mexico & Oaxaca",
    "category": "global-craft",
    "categoryLabel": "Monde & Savoir-Faire",
    "aspect": "portrait",
    "accentColor": "#d46542",
    "summary": "Inspiré par les haciendas coloniales et le génie chromatique de Luis Barragán, l’intérieur mexicain moderne sculpte la lumière crue par des murs épais enduits à la chaux ou au chukum, teintés de terracotta, rose bougainvillier ou ocre, réchauffés par le bois tropical et les céramiques d’Oaxaca.",
    "principles": [
      "Volumes géométriques massifs découpant des ombres solaires nettes",
      "Enduits naturels texturés (chukum, adobe, chaux pigmentée)",
      "Palette vibrante inspirée de la terre et des fleurs mexicaines",
      "Célébration de l’artisanat local : terre noire, tapis tissés et bois parota"
    ],
    "materials": [
      "Enduit chukum & stuc pigmenté",
      "Bois parota & cèdre",
      "Terre cuite & carreaux artisanaux",
      "Pierre volcanique recinto",
      "Laine tissée main"
    ],
    "iconicFurniture": [
      "Fauteuil Equipale en cuir et lamelles de cèdre",
      "Grande table monolithique en bois parota",
      "Céramiques en barro negro d’Oaxaca",
      "Banquettes maçonnées en chukum avec coussins tissés"
    ],
    "lightingMood": "Rayons de soleil nets découpant des pans de murs pigmentés en géométries pures.",
    "keywords": [
      "Barragán",
      "Chukum",
      "Terracotta",
      "Oaxaca",
      "Hacienda"
    ],
    "palette": [
      {
        "name": "Terracotta Mexique",
        "hex": "#cc5a38"
      },
      {
        "name": "Rose Barragán",
        "hex": "#d95b82"
      },
      {
        "name": "Chukum Sable",
        "hex": "#decbb5"
      },
      {
        "name": "Bois Parota",
        "hex": "#6b4228"
      }
    ],
    "references": [
      {
        "label": "Casa Luis Barragán",
        "url": "https://www.casaluisbarragan.org",
        "kind": "museum",
        "note": "Chef-d’œuvre absolu de l’architecture intérieure mexicaine moderne"
      },
      {
        "label": "AD México",
        "url": "https://www.admagazine.com",
        "kind": "magazine",
        "note": "Haciendas restaurées et maisons contemporaines de Tulum à Oaxaca"
      },
      {
        "label": "ArchDaily — Mexican Houses",
        "url": "https://www.archdaily.com",
        "kind": "magazine",
        "note": "Architecture résidentielle mexicaine contemporaine en terre et béton"
      }
    ],
    "useCases": [
      "Maisons solaires",
      "Hôtels-boutiques",
      "Patios & terrasses",
      "Restaurants chaleureux"
    ],
    "image": "/images/interior/mexican-hacienda-1.jpg",
    "images": [
      {
        "src": "/images/interior/mexican-hacienda-1.jpg",
        "caption": "20 Modern Hacienda Interior Design Ideas | Hacienda style interior ..."
      },
      {
        "src": "/images/interior/mexican-hacienda-2.jpg",
        "caption": "27 Mexican Hacienda Living Room ideas in 2025 | hacienda living room ..."
      },
      {
        "src": "/images/interior/mexican-hacienda-3.jpg",
        "caption": "35 Mexican Hacienda Living Room ideas in 2025 | hacienda living room ..."
      },
      {
        "src": "/images/interior/mexican-hacienda-4.jpg",
        "caption": "17 Beautiful Hacienda Living Rooms With Arches, Beams, and Cozy Fireplaces"
      },
      {
        "src": "/images/interior/mexican-hacienda-5.jpg",
        "caption": "20 Modern Hacienda Interior Design 2024 You Need to Know 1 | Spanish ..."
      },
      {
        "src": "/images/interior/mexican-hacienda-6.jpg",
        "caption": "35 Mexican Hacienda Living Room ideas in 2025 | hacienda living room ..."
      },
      {
        "src": "/images/interior/mexican-hacienda-7.jpg",
        "caption": "💚🤍 ️ BOLD, ELEGANT INTERIOR DESIGN, MÉXICO | Mexican inspired homes ..."
      },
      {
        "src": "/images/interior/mexican-hacienda-8.jpg",
        "caption": "Hacienda Style Home | Spanish Style Homes, Home Interior Design, Home ..."
      }
    ]
  },
  {
    "id": "santa-fe-desert",
    "name": "Désert & Santa Fe",
    "englishName": "Desert Modern / Southwestern",
    "tagline": "Plâtre terre, poutres vigas, céramiques brutes, tapis kilim et palette canyon",
    "era": "Vernaculaire Pueblo → Desert Modern",
    "origin": "États-Unis · Nouveau-Mexique & Arizona",
    "category": "global-craft",
    "categoryLabel": "Monde & Savoir-Faire",
    "aspect": "landscape",
    "accentColor": "#c97a4b",
    "summary": "Inspiré par les paysages arides du Sud-Ouest américain et l’architecture Pueblo, le style Désert & Santa Fe marie murs d’adobe aux angles adoucis, cheminées kiva sculptées, plafonds à poutres rondes (vigas), textiles navajos et teintes minérales de canyon, sable et sauge du désert.",
    "principles": [
      "Murs épais aux courbes organiques en adobe ou plâtre teinté terre",
      "Cheminées d’angle kiva et niches murales creusées dans la masse",
      "Mélange de textures sèches : cuir sellier, bois blanchi par le soleil et laine",
      "Palette directement prélevée du désert : ocre, rouille, sauge et turquoise"
    ],
    "materials": [
      "Adobe & plâtre argile",
      "Poutres rondes vigas",
      "Cuir brut",
      "Laine tissée géométrique",
      "Terre cuite & pierre grès"
    ],
    "iconicFurniture": [
      "Cheminée kiva arrondie en plâtre blanc ou sable",
      "Canapé en cuir cognac couvert de tissages géométriques",
      "Tables en bois blanchi et cactus sculpturaux en pot",
      "Céramiques mates et paniers tressés du Sud-Ouest"
    ],
    "lightingMood": "Lumière sèche et dorée du désert illuminant des murs terre aux ombres douces.",
    "keywords": [
      "Adobe",
      "Kiva",
      "Canyon",
      "Désert",
      "Southwestern"
    ],
    "palette": [
      {
        "name": "Grès Canyon",
        "hex": "#c97848"
      },
      {
        "name": "Sable Adobe",
        "hex": "#e2ccb4"
      },
      {
        "name": "Sauge Désert",
        "hex": "#85967e"
      },
      {
        "name": "Turquoise Doux",
        "hex": "#4f9499"
      }
    ],
    "references": [
      {
        "label": "Georgia O’Keeffe Museum — Abiquiu",
        "url": "https://www.okeeffemuseum.org",
        "kind": "museum",
        "note": "La maison d’adobe emblématique de Georgia O’Keeffe au Nouveau-Mexique"
      },
      {
        "label": "Dwell — Desert Modern",
        "url": "https://www.dwell.com",
        "kind": "magazine",
        "note": "Maisons contemporaines de Joshua Tree, Palm Springs et Santa Fe"
      },
      {
        "label": "Architectural Digest — Southwestern",
        "url": "https://www.architecturaldigest.com",
        "kind": "magazine",
        "note": "Interprétations modernes de l’esthétique Santa Fe"
      }
    ],
    "useCases": [
      "Maisons de désert",
      "Salons chaleureux",
      "Hôtels de charme",
      "Espaces bien-être"
    ],
    "image": "/images/interior/santa-fe-desert-1.jpg",
    "images": [
      {
        "src": "/images/interior/santa-fe-desert-1.jpg",
        "caption": "Santa Fe Living Room with a Southwest Color Palette"
      },
      {
        "src": "/images/interior/santa-fe-desert-2.jpg",
        "caption": "15 Modern Santa Fe Style Living Room Design Ideas for a Stylish Adobe ..."
      },
      {
        "src": "/images/interior/santa-fe-desert-3.jpg",
        "caption": "Santa Fe Living Room | Santa fe home design ideas, Modern home design ..."
      },
      {
        "src": "/images/interior/santa-fe-desert-4.jpg",
        "caption": "Dramatic Southwestern Style Home - Southwestern - Living Room ..."
      },
      {
        "src": "/images/interior/santa-fe-desert-5.jpg",
        "caption": "30 Stunning Southwestern Living Room Ideas to Transform Your Space ..."
      },
      {
        "src": "/images/interior/santa-fe-desert-6.jpg",
        "caption": "Organic Southwest - Southwestern - Living Room - Phoenix - by Urban ..."
      },
      {
        "src": "/images/interior/santa-fe-desert-7.jpg",
        "caption": "Santa fe living room | Southwest interior design, Home inspiration,…"
      },
      {
        "src": "/images/interior/santa-fe-desert-8.jpg",
        "caption": "Dramatic Southwestern Style Home - Southwestern - Living Room ..."
      }
    ]
  },
  {
    "id": "british-colonial",
    "name": "Colonial Tropical",
    "englishName": "British Colonial Interior",
    "tagline": "Bois exotiques foncés, cannage, ventilateurs de plafond, persiennes et mousselines blanches",
    "era": "XVIIIe–XIXe → Plantation Chic",
    "origin": "Caraïbes, Inde & Asie du Sud-Est",
    "category": "global-craft",
    "categoryLabel": "Monde & Savoir-Faire",
    "aspect": "portrait",
    "accentColor": "#4e7356",
    "summary": "Né de l’adaptation du mobilier classique britannique aux climats tropicaux, le style Colonial Tropical joue sur un contraste rafraîchissant : murs blancs lumineux, voilages flottants et persiennes ouvertes mettant en valeur des meubles en teck ou acajou sombre, du cannage ajouré et des palmiers en pot.",
    "principles": [
      "Contraste net entre murs blancs lumineux et boiseries exotiques sombres",
      "Assises aérées en cannage, rotin et cuir pour respirer sous la chaleur",
      "Vérandas ombragées, persiennes en bois et ventilateurs à larges pales",
      "Touches botaniques : gravures de palmiers, fougères et céramiques"
    ],
    "materials": [
      "Acajou & teck sombre",
      "Cannage & rotin",
      "Coton & mousseline blanche",
      "Sisal & jonc de mer",
      "Laiton patiné"
    ],
    "iconicFurniture": [
      "Lit à baldaquin en acajou foncé et voilage blanc",
      "Fauteuil de planteur en bois sombre et cannage",
      "Ventilateur de plafond à pales en bois ou palmier",
      "Malles de voyage en cuir et paravents à persiennes"
    ],
    "lightingMood": "Brise lumineuse filtrée par des volets à persiennes dessinant des rayures d’ombre.",
    "keywords": [
      "Colonial",
      "Cannage",
      "Persiennes",
      "Palmiers",
      "Acajou"
    ],
    "palette": [
      {
        "name": "Blanc Coton",
        "hex": "#f5f3ed"
      },
      {
        "name": "Acajou Foncé",
        "hex": "#47291c"
      },
      {
        "name": "Vert Palmier",
        "hex": "#3d6647"
      },
      {
        "name": "Jonc Naturel",
        "hex": "#ccb48c"
      }
    ],
    "references": [
      {
        "label": "Raffles Hotel — Singapour",
        "url": "https://www.raffles.com/singapore",
        "kind": "studio",
        "note": "Icône architecturale absolue du style colonial tropical"
      },
      {
        "label": "Veranda — British Colonial",
        "url": "https://www.veranda.com",
        "kind": "magazine",
        "note": "Maisons des Caraïbes et vérandas coloniales élégantes"
      },
      {
        "label": "House & Garden — Tropical Classic",
        "url": "https://www.houseandgarden.co.uk",
        "kind": "magazine",
        "note": "Intérieurs classiques réinterprétés sous les tropiques"
      }
    ],
    "useCases": [
      "Maisons tropicales",
      "Vérandas & salons d’été",
      "Hôtels patrimoniaux",
      "Chambres ventilées"
    ],
    "image": "/images/interior/british-colonial-1.jpg",
    "images": [
      {
        "src": "/images/interior/british-colonial-1.jpg",
        "caption": "Rattan Furniture in a British Colonial Style Living Room"
      },
      {
        "src": "/images/interior/british-colonial-2.jpg",
        "caption": "British Colonial Living Room with Rattan Chairs"
      },
      {
        "src": "/images/interior/british-colonial-3.jpg",
        "caption": "PHAN THIET VILAA - Nam Hee | French colonial living room, Colonial ..."
      },
      {
        "src": "/images/interior/british-colonial-4.jpg",
        "caption": "Modern Colonial Interior Design | British colonial house, British ..."
      },
      {
        "src": "/images/interior/british-colonial-5.jpg",
        "caption": "Pin by Misbhasherin on Furniture | Colonial house interior, Home ..."
      },
      {
        "src": "/images/interior/british-colonial-6.jpg",
        "caption": "Modern colonial interior design | British colonial interiors, Colonial ..."
      },
      {
        "src": "/images/interior/british-colonial-7.jpg",
        "caption": "British Colonial Furniture: Dark Wood, Big Character!"
      },
      {
        "src": "/images/interior/british-colonial-8.jpg",
        "caption": "Colonial Chic Interior Design Ideas | Colonial living, French colonial ..."
      }
    ]
  },
  {
    "id": "chinoiserie",
    "name": "Chinoiserie & Soieries",
    "englishName": "Chinoiserie Interior",
    "tagline": "Papiers peints panoramiques peints à la main, laques rouges et noires, paravents et porcelaines",
    "era": "XVIIe–XVIIIe → Haute Décoration",
    "origin": "Europe × Imaginaire d’Extrême-Orient",
    "category": "global-craft",
    "categoryLabel": "Monde & Savoir-Faire",
    "aspect": "portrait",
    "accentColor": "#b83b3b",
    "summary": "Fantaisie artistique née dans l’Europe du XVIIe siècle fascinée par la Chine, la Chinoiserie transforme les salles à manger et salons en jardins merveilleux. Papiers peints sur soie peints à la main (de Gournay), laques de Coromandel, meubles en bambou doré et porcelaines créent un décor d’une poésie précieuse.",
    "principles": [
      "Papiers peints panoramiques sur soie figurant oiseaux, pivoines et pagodes",
      "Meubles en laque brillante (rouge cinabre, noir, or) ou en faux bambou",
      "Collections de porcelaines bleu-blanc ou famille rose en symétrie",
      "Raffinement théâtral associant courbes européennes et motifs asiatiques"
    ],
    "materials": [
      "Soie peinte à la main",
      "Laque brillante",
      "Porcelaine fine",
      "Bambou sculpté & doré",
      "Bronze & nacre"
    ],
    "iconicFurniture": [
      "Paravent en laque de Coromandel gravée et dorée",
      "Chaises Chippendale à motifs géométriques fretwork",
      "Console laquée rouge ou noire à bronzes dorés",
      "Vases pagodes et pots à gingembre en porcelaine"
    ],
    "lightingMood": "Éclat précieux des lustres et appliques sur les reflets irisés de la soie peinte.",
    "keywords": [
      "Soie Peinte",
      "Laque",
      "Paravent",
      "Porcelaine",
      "De Gournay"
    ],
    "palette": [
      {
        "name": "Rouge Cinabre",
        "hex": "#b0322c"
      },
      {
        "name": "Vert Céladon",
        "hex": "#8fb5a3"
      },
      {
        "name": "Bleu Porcelaine",
        "hex": "#2c538a"
      },
      {
        "name": "Or Soie",
        "hex": "#d4af66"
      }
    ],
    "references": [
      {
        "label": "de Gournay — Hand-Painted Wallpapers",
        "url": "https://degournay.com",
        "kind": "studio",
        "note": "La maison mondiale de référence des papiers peints sur soie chinoiserie"
      },
      {
        "label": "Royal Pavilion — Brighton",
        "url": "https://brightonmuseums.org.uk",
        "kind": "museum",
        "note": "Extravagance chinoiserie royale du début du XIXe siècle"
      },
      {
        "label": "The Met — Chinoiserie",
        "url": "https://www.metmuseum.org/toah/hd/chin/hd_chin.htm",
        "kind": "museum",
        "note": "Histoire de la chinoiserie dans les arts décoratifs européens"
      }
    ],
    "useCases": [
      "Salles à manger d’apparat",
      "Salons précieux",
      "Hôtels palaces",
      "Entrées spectaculaires"
    ],
    "image": "/images/interior/chinoiserie-1.jpg",
    "images": [
      {
        "src": "/images/interior/chinoiserie-1.jpg",
        "caption": "Chinoiserie Wall Covering and Silk Sofa | Chinoiserie interior design ..."
      },
      {
        "src": "/images/interior/chinoiserie-2.jpg",
        "caption": "Fresh Modern Chinoiserie Wallpaper | Aesthetic Interior Murals |…"
      },
      {
        "src": "/images/interior/chinoiserie-3.jpg",
        "caption": "Silk Green Chinoiserie Wallpaper for Elegant Dining Rooms | Green ..."
      },
      {
        "src": "/images/interior/chinoiserie-4.jpg",
        "caption": "dining room interior design in contemporary style Yellow Dining Room ..."
      },
      {
        "src": "/images/interior/chinoiserie-5.jpg",
        "caption": "Elegant Dining Room with Chinoiserie Wallpaper"
      },
      {
        "src": "/images/interior/chinoiserie-6.jpg",
        "caption": "Hanging Chinoiserie Wallpaper in Our Dining Room | Formal dining room ..."
      },
      {
        "src": "/images/interior/chinoiserie-7.jpg",
        "caption": "Traditional intimate dining room | Chinoiserie wallpaper dining room ..."
      },
      {
        "src": "/images/interior/chinoiserie-8.jpg",
        "caption": "Elegant French Dining Room with Blue Chinoiserie Wallpaper | Formal ..."
      }
    ]
  },
  {
    "id": "space-age-60s",
    "name": "Space Age & Rétro-Futurisme",
    "englishName": "1960s Space Age Interior",
    "tagline": "Coques en fibre de verre, fauteuils bulles, formes ovoïdes, blanc brillant et utopie spatiale",
    "era": "1960–1975 · Conquête Spatiale",
    "origin": "Europe & États-Unis · Panton, Aarnio, Colombo",
    "category": "retro-coastal",
    "categoryLabel": "Rétro, Futurisme & Art de Vivre",
    "aspect": "square",
    "accentColor": "#f05a28",
    "summary": "Porté par la course à la Lune et les nouveaux plastiques moulés, le Space Age imagine la maison du futur comme une capsule organique et optimiste. Verner Panton, Eero Aarnio et Joe Colombo inventent des fauteuils sphériques, des tunnels colorés, des courbes continues et des luminaires galactiques.",
    "principles": [
      "Formes sphériques, ovoïdes, tunnels et coques moulées sans angle vif",
      "Utilisation expressive des plastiques brillants, fibre de verre et plexiglas",
      "Blanc spatial futuriste électrisé par l’orange, le rouge ou le chrome",
      "Mobilier monobloc futuriste semblant flotter dans l’espace"
    ],
    "materials": [
      "Fibre de verre & ABS moulé",
      "Plexiglas transparent",
      "Chrome miroir",
      "Vinyle & laine stretch",
      "Résine blanche brillante"
    ],
    "iconicFurniture": [
      "Ball Chair et Bubble Chair suspendue d’Eero Aarnio",
      "Chaise Panton monobloc en S de Verner Panton",
      "Fauteuil Tulip et table Saarinen",
      "Lampe Mushroom ou Eclipse (Eclisse de Magistretti)"
    ],
    "lightingMood": "Halos futuristes en globe opalin et reflets brillants sur coques blanches et chrome.",
    "keywords": [
      "Space Age",
      "Fibre de Verre",
      "Panton",
      "Bulle",
      "Rétro-Futurisme"
    ],
    "palette": [
      {
        "name": "Blanc Capsule",
        "hex": "#f5f5f7"
      },
      {
        "name": "Orange Spatial",
        "hex": "#f05a28"
      },
      {
        "name": "Chrome Miroir",
        "hex": "#c4c8ce"
      },
      {
        "name": "Rouge Panton",
        "hex": "#d92b3a"
      }
    ],
    "references": [
      {
        "label": "Verner Panton — Official Archive",
        "url": "https://www.verner-panton.com",
        "kind": "archive",
        "note": "Archives complètes des environnements immersifs et meubles de Panton"
      },
      {
        "label": "Eero Aarnio Originals",
        "url": "https://www.aarniooriginals.com",
        "kind": "studio",
        "note": "Les célèbres Ball Chair, Bubble Chair et Pastil Chair"
      },
      {
        "label": "Vitra — 1960s Design",
        "url": "https://www.vitra.com",
        "kind": "studio",
        "note": "Édition officielle des icônes Space Age du XXe siècle"
      }
    ],
    "useCases": [
      "Lofts futuristes",
      "Studios musique & créa",
      "Showrooms tech",
      "Bars rétro-futuristes"
    ],
    "image": "/images/interior/space-age-60s-1.jpg",
    "images": [
      {
        "src": "/images/interior/space-age-60s-1.jpg",
        "caption": "Space Age 60’s living room 💚 | Retro interior design, Futuristic ..."
      },
      {
        "src": "/images/interior/space-age-60s-2.jpg",
        "caption": "Space age 60's living room | Retro interior design, Futuristic…"
      },
      {
        "src": "/images/interior/space-age-60s-3.jpg",
        "caption": "Discover 30 1960s space age and retro interior design ideas in 2025 ..."
      },
      {
        "src": "/images/interior/space-age-60s-4.jpg",
        "caption": "Pin by Lillie on Home decor | Retro interior design, Retro futurism ..."
      },
      {
        "src": "/images/interior/space-age-60s-5.jpg",
        "caption": "60s Retro Futurism Interior Design: Bold Space Age Vibes"
      },
      {
        "src": "/images/interior/space-age-60s-6.jpg",
        "caption": "17+ Retro Futurism Interior Design Ideas for a Timeless Home | Retro ..."
      },
      {
        "src": "/images/interior/space-age-60s-7.jpg",
        "caption": "Sixties living room. | 60s mod interior design, 50s futurism interior ..."
      },
      {
        "src": "/images/interior/space-age-60s-8.jpg",
        "caption": "60s Retro Futurism Interior Design: Bold Space Age Vibes"
      }
    ]
  },
  {
    "id": "seventies-groovy",
    "name": "Années 70 & Conversation Pit",
    "englishName": "1970s Conversation Pit",
    "tagline": "Salons encastrés, velours côtelé moutarde et rouille, travertin, chrome et chaleur rétro",
    "era": "1970–1979 → Revival Seventies",
    "origin": "États-Unis & Italie · Bellini, Paulin, Ducaroy",
    "category": "retro-coastal",
    "categoryLabel": "Rétro, Futurisme & Art de Vivre",
    "aspect": "landscape",
    "accentColor": "#d48a29",
    "summary": "Incarnant la convivialité décomplexée des années 1970, cet intérieur privilégie le confort bas et enveloppant : salons encastrés (conversation pits), canapés modulaires en mousse (Togo, Camaleonda), moquettes épaisses, murs lambrissés, travertin et palette chaude moutarde, rouille, chocolat et avocat.",
    "principles": [
      "Assises basses modulaires invitant à la détente et à la conversation",
      "Palette chaude et terrienne : moutarde, orange brûlé, tabac et vert avocat",
      "Mélange sensuel de velours côtelé, travertin, chrome et bois foncé",
      "Luminaires sculpturaux italiens en verre opalin et métal chromé"
    ],
    "materials": [
      "Velours côtelé & bouclé",
      "Travertin & marbre veiné",
      "Acier chromé",
      "Noyer & lambris bois",
      "Verre fumé ambre"
    ],
    "iconicFurniture": [
      "Canapé Togo de Michel Ducaroy (Ligne Roset)",
      "Canapé modulaire Camaleonda de Mario Bellini",
      "Salon encastré (Conversation Pit) garni de coussins",
      "Lampe Pipistrello ou Mushroom en verre Murano"
    ],
    "lightingMood": "Lumière ambrée et chaleureuse filtrée par des globes opalescents et du verre fumé.",
    "keywords": [
      "Seventies",
      "Conversation Pit",
      "Togo",
      "Velours Côtelé",
      "Travertin"
    ],
    "palette": [
      {
        "name": "Moutarde 70s",
        "hex": "#d4942a"
      },
      {
        "name": "Rouille Brûlée",
        "hex": "#b84e28"
      },
      {
        "name": "Chocolat Chaud",
        "hex": "#4f2e1f"
      },
      {
        "name": "Vert Avocat",
        "hex": "#6a7a42"
      }
    ],
    "references": [
      {
        "label": "Ligne Roset — Togo Icon",
        "url": "https://www.ligne-roset.com",
        "kind": "studio",
        "note": "L’icône absolue du confort bas des années 1970"
      },
      {
        "label": "B&B Italia — Camaleonda",
        "url": "https://www.bebitalia.com",
        "kind": "studio",
        "note": "Le canapé modulaire mythique de Mario Bellini"
      },
      {
        "label": "Architectural Digest — Conversation Pits",
        "url": "https://www.architecturaldigest.com",
        "kind": "magazine",
        "note": "L’histoire et le grand retour des salons encastrés seventies"
      }
    ],
    "useCases": [
      "Salons conviviaux",
      "Maisons d’architecte",
      "Lounges & bars",
      "Appartements rétro-chic"
    ],
    "image": "/images/interior/seventies-groovy-1.jpg",
    "images": [
      {
        "src": "/images/interior/seventies-groovy-1.jpg",
        "caption": "Sunken Couch Living Room 70S"
      },
      {
        "src": "/images/interior/seventies-groovy-2.jpg",
        "caption": "Sunken Living Room 70s Name: Retro Home Design’s Iconic Concept"
      },
      {
        "src": "/images/interior/seventies-groovy-3.jpg",
        "caption": "Sunken Living Room Ideas - 70s House Decor | Sunken couch, Living room ..."
      },
      {
        "src": "/images/interior/seventies-groovy-4.jpg",
        "caption": "Unlock The Secrets To Creating The Ultimate 70s Inspired Living Room ..."
      },
      {
        "src": "/images/interior/seventies-groovy-5.jpg",
        "caption": "70s Conversation Pits | Retro interior design, 70s interior design ..."
      },
      {
        "src": "/images/interior/seventies-groovy-6.jpg",
        "caption": "70s Living Room Inspiration: 38 Outta Sight Design Plans | Retro ..."
      },
      {
        "src": "/images/interior/seventies-groovy-7.jpg",
        "caption": "30 70s-Inspired Conversation Pits for a Retro Living Room Vibe | Retro ..."
      },
      {
        "src": "/images/interior/seventies-groovy-8.jpg",
        "caption": "Conversation Pit | Vintage Interiors | 70s style conversation pit ..."
      }
    ]
  },
  {
    "id": "coastal-hamptons",
    "name": "Coastal & Bord de Mer",
    "englishName": "Coastal Hamptons Interior",
    "tagline": "Blanc lumineux, bleu océan, lambris shiplap, rotin tressé et brise marine élégante",
    "era": "Intemporel · Hamptons & Atlantique",
    "origin": "États-Unis & Côte Atlantique",
    "category": "retro-coastal",
    "categoryLabel": "Rétro, Futurisme & Art de Vivre",
    "aspect": "landscape",
    "accentColor": "#5c92b8",
    "summary": "Loin des clichés nautiques, le Coastal contemporain (et son élégante variante Hamptons) capture la fraîcheur de l’océan par une luminosité immaculée, des lambris en bois blanc (shiplap), des canapés profonds houssés de lin, du rotin tressé et des nuances de sable, d’écume et de bleu marin.",
    "principles": [
      "Enveloppe blanche ultra-lumineuse avec lambris horizontaux ou plafonds cathédrale",
      "Textiles faciles à vivre : lin lavé, coton rayé et housses amovibles blanches",
      "Matières côtières naturelles : bois flotté, sisal, jonc de mer et rotin",
      "Touches mesurées de bleu océan, bleu marine et sable doré"
    ],
    "materials": [
      "Bois peint blanc (shiplap)",
      "Chêne blanchi",
      "Lin & coton rayé",
      "Jonc de mer & sisal",
      "Rotin & osier naturel"
    ],
    "iconicFurniture": [
      "Grand canapé profond houssé de lin blanc",
      "Table en chêne blanchi et chaises en rotin tressé",
      "Tapis en jute ou sisal bordé de coton",
      "Lanternes en verre clair et nickel poli"
    ],
    "lightingMood": "Clarté marine éclatante et aérienne adoucie par des voilages blancs flottant au vent.",
    "keywords": [
      "Hamptons",
      "Bord de Mer",
      "Shiplap",
      "Lin Blanc",
      "Océan"
    ],
    "palette": [
      {
        "name": "Blanc Écume",
        "hex": "#f7f8f7"
      },
      {
        "name": "Bleu Océan",
        "hex": "#4a7fa6"
      },
      {
        "name": "Sable Fin",
        "hex": "#dccbb3"
      },
      {
        "name": "Marine Classique",
        "hex": "#213a56"
      }
    ],
    "references": [
      {
        "label": "Coastal Living",
        "url": "https://www.southernliving.com/coastal-living",
        "kind": "magazine",
        "note": "Maisons de plage et intérieurs bord de mer lumineux"
      },
      {
        "label": "Serena & Lily",
        "url": "https://www.serenaandlily.com",
        "kind": "studio",
        "note": "Esthétique côtière californienne et Hamptons en rotin et lin"
      },
      {
        "label": "AD — Beach Houses",
        "url": "https://www.architecturaldigest.com",
        "kind": "magazine",
        "note": "Villas côtières des Hamptons à la côte atlantique"
      }
    ],
    "useCases": [
      "Maisons de bord de mer",
      "Salons lumineux",
      "Cuisines familiales",
      "Hôtels côtiers"
    ],
    "image": "/images/interior/coastal-hamptons-1.jpg",
    "images": [
      {
        "src": "/images/interior/coastal-hamptons-1.jpg",
        "caption": "8+ Key Elements of a Coastal Hamptons Style Interior • 333+ Art Images ..."
      },
      {
        "src": "/images/interior/coastal-hamptons-2.jpg",
        "caption": "Hamptons Interior Design: How to Achieve Coastal Elegance"
      },
      {
        "src": "/images/interior/coastal-hamptons-3.jpg",
        "caption": "Discover 20 Hampton style and house interior ideas | house design,…"
      },
      {
        "src": "/images/interior/coastal-hamptons-4.jpg",
        "caption": "Coastal Interior Design: Everything You Need to Know"
      },
      {
        "src": "/images/interior/coastal-hamptons-5.jpg",
        "caption": "Coastal Living Room Design | Hamptons living room ideas, Luxury…"
      },
      {
        "src": "/images/interior/coastal-hamptons-6.jpg",
        "caption": "15 Hamptons Style Living Room Ideas | Hamptons style home decor ..."
      },
      {
        "src": "/images/interior/coastal-hamptons-7.jpg",
        "caption": "Pin by Alicia Salvadores on Casa hampton | Coastal chic living room ..."
      },
      {
        "src": "/images/interior/coastal-hamptons-8.jpg",
        "caption": "Coastal Hamptons Style Living Room at Angelina Moss blog"
      }
    ]
  }
];

export const INTERIOR_STYLES: InteriorStyle[] = RAW_INTERIOR_STYLES.map((item, idx) => ({
  ...item,
  index: idx + 1,
}));
