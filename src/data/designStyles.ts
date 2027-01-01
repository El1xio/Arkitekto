export type DesignCategory =
  | 'retro-print'
  | 'brutalist-tech'
  | 'spatial-3d'
  | 'editorial-minimal'
  | 'experimental-motion'
  | 'pop-nostalgia'
  | 'art-movements';

export interface DesignReferenceLink {
  label: string;
  url: string;
  kind: 'site' | 'tool' | 'archive' | 'article';
  note: string;
}

export interface DesignGalleryImage {
  src: string;
  caption: string;
}

export interface DesignPaletteSwatch {
  name: string;
  hex: string;
}

export interface DesignStyle {
  id: string;
  index: number;
  name: string;
  englishName: string;
  tagline: string;
  era: string;
  category: DesignCategory;
  categoryLabel: string;
  aspect: 'portrait' | 'square' | 'landscape';
  accentColor: string;
  image: string;
  images: DesignGalleryImage[];
  summary: string;
  principles: string[];
  typography: string;
  cssSignature: string;
  keywords: string[];
  palette: DesignPaletteSwatch[];
  references: DesignReferenceLink[];
  useCases: string[];
}

export interface CuratedHub {
  name: string;
  url: string;
  tagline: string;
  category: string;
}

export const DESIGN_CATEGORIES: { id: 'all' | DesignCategory; label: string }[] = [
  { id: 'all', label: 'Tous' },
  { id: 'retro-print', label: 'Tramage & Print' },
  { id: 'brutalist-tech', label: 'Brutalisme & Tech' },
  { id: 'spatial-3d', label: 'Spatial, Verre & 3D' },
  { id: 'editorial-minimal', label: 'Éditorial & Grilles' },
  { id: 'experimental-motion', label: 'Expérimental & Motion' },
  { id: 'pop-nostalgia', label: 'Pop & Nostalgie' },
  { id: 'art-movements', label: 'Mouvements Graphiques' },
];

export const GLOBAL_INSPIRATION_HUBS: CuratedHub[] = [
  {
    name: 'Godly',
    url: 'https://godly.website',
    tagline: 'Curation de sites web ultra-contemporains avec aperçus vidéo d’animations',
    category: 'Web & Motion',
  },
  {
    name: 'Awwwards',
    url: 'https://www.awwwards.com',
    tagline: 'La référence mondiale du design interactif, WebGL et direction artistique',
    category: 'Direction Artistique',
  },
  {
    name: 'Cosmos',
    url: 'https://www.cosmos.so',
    tagline: 'Alternative design à Pinterest plébiscitée par les directeurs artistiques',
    category: 'Moodboards',
  },
  {
    name: 'Are.na',
    url: 'https://www.are.na',
    tagline: 'Bibliothèque collaborative de recherches visuelles, typographie et culture web',
    category: 'Recherche',
  },
  {
    name: 'CARI Institute',
    url: 'https://cari.institute',
    tagline: 'Archive encyclopédique des esthétiques graphiques (Y2K, Frutiger Aero, Metro...)',
    category: 'Archives',
  },
  {
    name: 'SiteInspire',
    url: 'https://www.siteinspire.com',
    tagline: 'Galerie pointue de sites éditoriaux, typographiques et minimalistes',
    category: 'Éditorial',
  },
  {
    name: 'Brutalist Websites',
    url: 'https://brutalistwebsites.com',
    tagline: 'L’anthologie culte du web brut, anti-design et expérimental',
    category: 'Brutalisme',
  },
  {
    name: 'BentoGrids',
    url: 'https://bentogrids.com',
    tagline: 'Répertoire dédié aux grilles modulaires façon Bento et dashboards modernes',
    category: 'UI Systems',
  },
];

const RAW_DESIGN_STYLES: Omit<DesignStyle, 'index'>[] = [
  {
    id: 'dithering-1bit',
    name: 'Dithering 1-Bit',
    englishName: 'Ordered Bayer & Error Diffusion',
    tagline: 'Tramage binaire noir/blanc par matrices de Bayer et Floyd-Steinberg',
    era: '1984 → Macintosh & Game Boy',
    category: 'retro-print',
    categoryLabel: 'Tramage & Print',
    aspect: 'portrait',
    accentColor: '#d4d4d8',
    image: '/images/design/real/dithering-1bit-1.jpg',
    images: [
          {
                "src": "/images/design/real/dithering-1bit-1.jpg",
                "caption": "144 Dithering Bitmap Vector Shapes by Pixelbuddha"
          },
          {
                "src": "/images/design/real/dithering-1bit-2.jpg",
                "caption": "Download Dithering Bitmap Vector Shapes Collection"
          },
          {
                "src": "/images/design/real/dithering-1bit-3.jpg",
                "caption": "144 Dithering Bitmap Vector Shapes Graphics - YouWorkForThem"
          },
          {
                "src": "/images/design/real/dithering-1bit-4.jpg",
                "caption": "Abstract bitmap dithering layered, a Graphic by winwin.art"
          },
          {
                "src": "/images/design/real/dithering-1bit-5.webp",
                "caption": "Abstract Dithering Bitmap Shapes Graphics - YouWorkForThem in 2024 ..."
          },
          {
                "src": "/images/design/real/dithering-1bit-6.jpg",
                "caption": "Dithering Bitmap Creator | Pixelated poster graphic design, Dithering ..."
          },
          {
                "src": "/images/design/real/dithering-1bit-7.jpg",
                "caption": "Download Abstract Dithering Bitmap Shapes | Bitmap, Graphic design ..."
          },
          {
                "src": "/images/design/real/dithering-1bit-8.jpg",
                "caption": "144 Dithering Bitmap Vector Shapes Graphics - YouWorkForThem | Vector ..."
          }
    ],
    summary:
      'Technique mathématique convertissant des niveaux de gris en motifs de pixels strictement noirs ou blancs (algorithmes de Bayer, Atkinson, Floyd-Steinberg). Elle confère une texture graphique saisissante sans aucun dégradé lissé.',
    principles: [
      'Quantification stricte en 1-bit : chaque pixel est soit allumé, soit éteint',
      'Rendu net sans interpolation grâce à image-rendering: pixelated',
      'Jeu optique de densité de points pour sculpter ombres et volumes',
      'Contrastes radicaux inspirés des premiers écrans HyperCard et Playdate',
    ],
    typography: 'Chicago / Geneva / Departure Mono / JetBrains Mono',
    cssSignature: `img.dither-1bit {
  image-rendering: pixelated;
  filter: grayscale(1) contrast(1.4);
}`,
    keywords: ['1-Bit', 'Bayer', 'Floyd-Steinberg', 'Atkinson', 'Bitmap'],
    palette: [
      { name: 'Pixel Noir', hex: '#0e0e0e' },
      { name: 'Papier 1-Bit', hex: '#f3f0e8' },
      { name: 'Trame 50%', hex: '#78756e' },
      { name: 'Accent Craie', hex: '#ffffff' },
    ],
    references: [
      {
        label: 'Ditherpunk — Guide de Surma',
        url: 'https://surma.dev/things/ditherpunk/',
        kind: 'article',
        note: 'Explication visuelle complète des matrices de Bayer et de la diffusion d’erreur',
      },
      {
        label: 'Dither it!',
        url: 'https://ditherit.com',
        kind: 'tool',
        note: 'Outil web gratuit pour tramer instantanément vos images en 1-bit',
      },
      {
        label: 'Playdate (Panic)',
        url: 'https://play.date',
        kind: 'site',
        note: 'Direction artistique contemporaine dédiée à un écran 1-bit sans rétroéclairage',
      },
    ],
    useCases: ['Portfolios graphiques', 'Jeux indés 1-bit', 'Fanzines numériques', 'Illustrations techniques'],
  },
  {
    id: 'ditherpunk',
    name: 'Ditherpunk',
    englishName: 'Low-Tech Solar Web Aesthetic',
    tagline: 'Éco-conception web radicale, photos tramées teintées et sobriété énergétique',
    era: '2018 → Mouvement Low-Tech',
    category: 'retro-print',
    categoryLabel: 'Tramage & Print',
    aspect: 'portrait',
    accentColor: '#f59e0b',
    image: '/images/design/real/ditherpunk-1.webp',
    images: [
          {
                "src": "/images/design/real/ditherpunk-1.webp",
                "caption": "\"CYBERNETICS\" Vintage Dither Poster by bonkistudio on Dribbble"
          },
          {
                "src": "/images/design/real/ditherpunk-2.webp",
                "caption": "Cyberpunk poster design Full artwork on insta @ahmedmoustafa.320 : r ..."
          },
          {
                "src": "/images/design/real/ditherpunk-3.webp",
                "caption": "Cyberpunk Poster :: Behance"
          },
          {
                "src": "/images/design/real/ditherpunk-4.jpg",
                "caption": "Posters Cyberpunk 2077 | Aesthetic Posters"
          },
          {
                "src": "/images/design/real/ditherpunk-5.webp",
                "caption": "Cyberpunk Poster Design by Gennady Inkedx on Dribbble"
          },
          {
                "src": "/images/design/real/ditherpunk-6.jpg",
                "caption": "CYBERPUNK 2077 Posters (Reg and Variant) + T-Shirt by PHANTOM CITY CRE ..."
          },
          {
                "src": "/images/design/real/ditherpunk-7.png",
                "caption": "Cypherpunk Poster | Poster Template"
          },
          {
                "src": "/images/design/real/ditherpunk-8.jpg",
                "caption": "Jual Poster Dinding Cyber Punk Aesthetic 1 Pack Isi 24 Pcs Ukuran A5 ..."
          }
    ],
    summary:
      'Popularisé par le serveur solaire de Low-Tech Magazine, le Ditherpunk marie le tramage bitmap à une philosophie politique et écologique : pages ultra-légères, polices système et photos tramées recolorisées en CSS.',
    principles: [
      'Poids de page divisé par 10 grâce aux images tramées 2 couleurs',
      'Teintage dynamique via mix-blend-mode: multiply sur fonds chauds',
      'Suppression totale des trackers, vidéos lourdes et frameworks superflus',
      'Esthétique assumée de la contrainte technique comme signature de marque',
    ],
    typography: 'System UI / Times New Roman / Courier / Space Mono',
    cssSignature: `.ditherpunk-media {
  background: #f59e0b;
}
.ditherpunk-media img {
  mix-blend-mode: multiply;
  filter: grayscale(1) contrast(1.3);
}`,
    keywords: ['Low-Tech', 'Web Solaire', 'Duotone Tramé', 'Sobriété'],
    palette: [
      { name: 'Ambre Solaire', hex: '#f59e0b' },
      { name: 'Encre Brute', hex: '#0d0d0d' },
      { name: 'Papier Recyclé', hex: '#f2efe9' },
      { name: 'Gris Trame', hex: '#6b6861' },
    ],
    references: [
      {
        label: 'Low-Tech Magazine (Solar)',
        url: 'https://solar.lowtechmagazine.com',
        kind: 'site',
        note: 'Le site manifeste hébergé sur panneaux solaires à Barcelone',
      },
      {
        label: 'Didder (CLI Dithering)',
        url: 'https://github.com/makeworld-the-better-one/didder',
        kind: 'tool',
        note: 'Outil en ligne de commande pour automatiser le tramage dans un build web',
      },
    ],
    useCases: ['Médias éco-conçus', 'Sites associatifs', 'Manifestes climat', 'Blogs indépendants'],
  },
  {
    id: 'swiss-style',
    name: 'Style Suisse',
    englishName: 'International Typographic Style',
    tagline: 'Grilles mathématiques rigoureuses, asymétrie et clarté typographique',
    era: '1950s → Intemporel',
    category: 'editorial-minimal',
    categoryLabel: 'Éditorial & Grilles',
    aspect: 'portrait',
    accentColor: '#e63946',
    image: '/images/design/real/swiss-style-1.jpg',
    images: [
          {
                "src": "/images/design/real/swiss-style-1.jpg",
                "caption": "Swiss/International Style | Poster design, Typographic, International style"
          },
          {
                "src": "/images/design/real/swiss-style-2.jpg",
                "caption": "Swiss Typography Poster"
          },
          {
                "src": "/images/design/real/swiss-style-3.png",
                "caption": "Stephen Kelman - Swiss Style Poster Grid System for InDesign ..."
          },
          {
                "src": "/images/design/real/swiss-style-4.png",
                "caption": "Swiss Style A0 Poster Grid System for InDesign - Stephen Kelman ..."
          },
          {
                "src": "/images/design/real/swiss-style-5.jpg",
                "caption": "Swiss design examples | Swissted poster inspiration, Swissted poster ..."
          },
          {
                "src": "/images/design/real/swiss-style-6.jpg",
                "caption": "10 Swiss Style Poster ideas | swiss style, graphic design inspiration ..."
          },
          {
                "src": "/images/design/real/swiss-style-7.png",
                "caption": "Swiss Design Style Poster Projects :: Photos, videos, logos ..."
          },
          {
                "src": "/images/design/real/swiss-style-8.jpg",
                "caption": "Swiss Style A0 Poster Grid System for InDesign on Behance | Typographic ..."
          }
    ],
    summary:
      'Héritier de Josef Müller-Brockmann et d’Armin Hofmann, le Style Suisse impose une discipline de grille modulaire implacable, un alignement au cordeau et une hiérarchie fondée sur l’échelle typographique.',
    principles: [
      'Grille modulaire visible ou implicite (12 colonnes) dictant chaque alignement',
      'Asymétrie dynamique plutôt que symétrie décorative',
      'Sans-serif néo-grotesque alignée à gauche avec forts contrastes d’échelle',
      'Zéro ornement superflu : structure et photographie documentaire avant tout',
    ],
    typography: 'Helvetica Neue / Neue Haas Grotesk / Akzidenz-Grotesk / Univers',
    cssSignature: `.swiss-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 1px;
  background: #111;
}`,
    keywords: ['Grille 12 col', 'Asymétrie', 'Néo-Grotesque', 'Modernisme'],
    palette: [
      { name: 'Rouge Suisse', hex: '#e63946' },
      { name: 'Noir Encre', hex: '#111111' },
      { name: 'Papier Brut', hex: '#f4f1ea' },
      { name: 'Gris Grille', hex: '#c8c4bc' },
    ],
    references: [
      {
        label: 'Swissted Archive',
        url: 'https://www.swissted.com',
        kind: 'archive',
        note: 'Collection culte d’affiches modernistes inspirées du style suisse',
      },
      {
        label: 'Are.na — Swiss Style',
        url: 'https://www.are.na/search/swiss%20style',
        kind: 'archive',
        note: 'Canaux visuels dédiés aux grilles suisses et à Müller-Brockmann',
      },
    ],
    useCases: ['Studios d’architecture', 'Musées', 'Agences de design', 'Systèmes éditoriaux'],
  },
  {
    id: 'neo-brutalism',
    name: 'Néo-Brutalisme',
    englishName: 'Neo-Brutalism / Neubrutalism',
    tagline: 'Contours noirs francs, ombres dures sans flou et couleurs pop saturées',
    era: '2021 → Présent',
    category: 'brutalist-tech',
    categoryLabel: 'Brutalisme & Tech',
    aspect: 'landscape',
    accentColor: '#facc15',
    image: '/images/design/real/neo-brutalism-1.webp',
    images: [
          {
                "src": "/images/design/real/neo-brutalism-1.webp",
                "caption": "Bruddle - Neo Brutalism UI kit by Design Laboratory on Dribbble"
          },
          {
                "src": "/images/design/real/neo-brutalism-2.webp",
                "caption": "Neobrutalism design mobile app by Aleksey Kostiuk on Dribbble"
          },
          {
                "src": "/images/design/real/neo-brutalism-3.webp",
                "caption": "NEOBRUTALISM UI | FINTECH by Oyeniyi Adedoyin on Dribbble"
          },
          {
                "src": "/images/design/real/neo-brutalism-4.webp",
                "caption": "Neobrutalism Concept by Giovana Schnorr on Dribbble"
          },
          {
                "src": "/images/design/real/neo-brutalism-5.webp",
                "caption": "NEOBRUTALISM CONCEPT - AFFILIATE by Rizal Maidan on Dribbble"
          },
          {
                "src": "/images/design/real/neo-brutalism-6.webp",
                "caption": "Mariox - Neo Brutalism Agency Landing Page UI Design by Arman Hossain ..."
          },
          {
                "src": "/images/design/real/neo-brutalism-7.png",
                "caption": "Neo Brutalism UX/UI Design :: Behance"
          },
          {
                "src": "/images/design/real/neo-brutalism-8.jpg",
                "caption": "Riddle UI - Neo Brutalism UI Kit (v1.0) in 2025 | Design system, Web ..."
          }
    ],
    summary:
      'Version pop, ludique et parfaitement ergonomique du brutalisme web. Popularisé par Gumroad et Figma Config, il associe des bordures noires épaisses à des ombres nettes décalées et des couleurs vitaminées.',
    principles: [
      'Bordures noires uniformes de 2px à 4px solid #000',
      'Ombres portées dures sans flou (box-shadow: 6px 6px 0 #000)',
      'Couleurs franches et primaires sans dégradés mous',
      'Micro-interactions mécaniques où le bouton s’enfonce dans son ombre',
    ],
    typography: 'Space Grotesk / Syne / Archivo Black / Lexend Mega',
    cssSignature: `.neobrutal-card {
  border: 3px solid #000;
  background: #fde047;
  box-shadow: 6px 6px 0 #000;
}`,
    keywords: ['Bordures 3px', 'Ombre dure', 'Pop-Art UI', 'Gumroad'],
    palette: [
      { name: 'Jaune Acide', hex: '#fde047' },
      { name: 'Lavande Pop', hex: '#c084fc' },
      { name: 'Corail Vif', hex: '#fb7185' },
      { name: 'Noir Contour', hex: '#09090b' },
    ],
    references: [
      {
        label: 'Gumroad',
        url: 'https://gumroad.com',
        kind: 'site',
        note: 'Ambassadeur mondial du Néo-Brutalisme appliqué au SaaS créateur',
      },
      {
        label: 'NeoBrutalism Components',
        url: 'https://www.neobrutalism.dev',
        kind: 'tool',
        note: 'Composants Tailwind/React prêts à l’emploi en style néo-brutaliste',
      },
    ],
    useCases: ['SaaS indés', 'Conférences tech', 'E-commerce D2C', 'Outils créateurs'],
  },
  {
    id: 'bento-grid',
    name: 'Grille Bento',
    englishName: 'Bento Grid UI',
    tagline: 'Compartiments arrondis asymétriques inspirés des boîtes bento japonaises',
    era: '2022 → Présent',
    category: 'editorial-minimal',
    categoryLabel: 'Éditorial & Grilles',
    aspect: 'landscape',
    accentColor: '#38bdf8',
    image: '/images/design/real/bento-grid-1.webp',
    images: [
          {
                "src": "/images/design/real/bento-grid-1.webp",
                "caption": "Bento Grid for Task Management - Concept UI by Dhruv Dikshit on Dribbble"
          },
          {
                "src": "/images/design/real/bento-grid-2.webp",
                "caption": "Bento Grid Design by Luca Da Corte on Dribbble"
          },
          {
                "src": "/images/design/real/bento-grid-3.webp",
                "caption": "Bento Grid UI by Aminur Rahman on Dribbble"
          },
          {
                "src": "/images/design/real/bento-grid-4.webp",
                "caption": "Bento Grid Concept website ui design by Shyket Ahammed on Dribbble"
          },
          {
                "src": "/images/design/real/bento-grid-5.webp",
                "caption": "Bento Grid Style Portfolio by vinayak k kumar on Dribbble"
          },
          {
                "src": "/images/design/real/bento-grid-6.webp",
                "caption": "Bento grid for widgets by George Svanidze 🇺🇦 on Dribbble"
          },
          {
                "src": "/images/design/real/bento-grid-7.webp",
                "caption": "Daily Habits on Foldable — Bento UI Concept by Jean Rei Studio on Dribbble"
          },
          {
                "src": "/images/design/real/bento-grid-8.webp",
                "caption": "Bento Grids designs, themes, templates and downloadable graphic ..."
          }
    ],
    summary:
      'Popularisée par les pages produits Apple et Linear, la grille Bento découpe un produit complexe en tuiles autonomes de surfaces variées, chacune dédiée à une seule preuve visuelle.',
    principles: [
      'CSS Grid asymétrique (col-span / row-span) créant une hiérarchie immédiate',
      'Coins arrondis généreux (20px–28px) et gouttières constantes',
      'Une idée ou micro-démo unique par compartiment',
      'Surfaces élevées à bordure fine 1px et visuels bord à bord',
    ],
    typography: 'SF Pro Display / Inter / Geist / Satoshi',
    cssSignature: `.bento {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}
.bento-hero { grid-column: span 2; grid-row: span 2; }`,
    keywords: ['Modulaire', 'Apple Keynote', 'CSS Grid', 'Cartes'],
    palette: [
      { name: 'Surface Sombre', hex: '#14161f' },
      { name: 'Bleu Ciel UI', hex: '#38bdf8' },
      { name: 'Indigo Doux', hex: '#818cf8' },
      { name: 'Bordure Verre', hex: '#2a2e3f' },
    ],
    references: [
      {
        label: 'BentoGrids',
        url: 'https://bentogrids.com',
        kind: 'archive',
        note: 'Galerie entièrement dédiée aux meilleures grilles Bento du web',
      },
      {
        label: 'Bento.me',
        url: 'https://bento.me',
        kind: 'tool',
        note: 'Créateur de pages personnelles modulaires en tuiles Bento',
      },
    ],
    useCases: ['Landing pages produits', 'Dashboards', 'Portfolios', 'Fiches techniques'],
  },
  {
    id: 'glassmorphism',
    name: 'Glassmorphism',
    englishName: 'Frosted Glass UI',
    tagline: 'Panneaux de verre dépoli translucide flottant sur des fonds colorés',
    era: '2020 → macOS & Windows 11',
    category: 'spatial-3d',
    categoryLabel: 'Spatial, Verre & 3D',
    aspect: 'square',
    accentColor: '#60a5fa',
    image: '/images/design/real/glassmorphism-1.jpg',
    images: [
          {
                "src": "/images/design/real/glassmorphism-1.jpg",
                "caption": "Glassmorphism translucent UI elements frosted glass subtle gradients ..."
          },
          {
                "src": "/images/design/real/glassmorphism-2.jpg",
                "caption": "Premium Photo | Glassmorphism translucent UI elements frosted glass ..."
          },
          {
                "src": "/images/design/real/glassmorphism-3.webp",
                "caption": "Browse thousands of Glassmorphism Tab images for design inspiration ..."
          },
          {
                "src": "/images/design/real/glassmorphism-4.jpg",
                "caption": "Glassmorphism translucent UI elements frosted glass subtle gradients ..."
          },
          {
                "src": "/images/design/real/glassmorphism-5.jpg",
                "caption": "Glassmorphism translucent UI elements frosted glass subtle gradients ..."
          },
          {
                "src": "/images/design/real/glassmorphism-6.webp",
                "caption": "Glassmorphism AI Chatbot App – Mobile UI/UX Design by Helal Hossain on ..."
          },
          {
                "src": "/images/design/real/glassmorphism-7.jpg",
                "caption": "Glass morphism ui background with frosted glass effect | Premium PSD"
          },
          {
                "src": "/images/design/real/glassmorphism-8.webp",
                "caption": "NEXA: Spatial Reality Headset Landing Page by Erick Souza on Dribbble"
          }
    ],
    summary:
      'Le Glassmorphism établit la hiérarchie par la translucidité et le flou d’arrière-plan plutôt que par l’opacité, superposant des cartes givrées au-dessus de formes vibrantes.',
    principles: [
      'Flou d’arrière-plan temps réel via backdrop-filter: blur(20px)',
      'Bordure blanche fine (rgba 0.2) simulant la tranche d’une plaque de verre',
      'Arrière-plans lumineux pour révéler le niveau de profondeur des cartes',
      'Contraste typographique renforcé pour préserver la lisibilité',
    ],
    typography: 'SF Pro / Plus Jakarta Sans / Outfit / Manrope',
    cssSignature: `.glass-card {
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(20px) saturate(160%);
  border: 1px solid rgba(255, 255, 255, 0.22);
}`,
    keywords: ['Backdrop Blur', 'Verre Dépoli', 'Translucide', 'Profondeur'],
    palette: [
      { name: 'Givre Blanc', hex: '#e2ecff' },
      { name: 'Cobalt Fluide', hex: '#3b82f6' },
      { name: 'Aurore Magenta', hex: '#c026d3' },
      { name: 'Cyan Optique', hex: '#22d3ee' },
    ],
    references: [
      {
        label: 'CSS Glass Generator',
        url: 'https://css.glass',
        kind: 'tool',
        note: 'Générateur interactif de cartes glassmorphism',
      },
      {
        label: 'Apple Materials HIG',
        url: 'https://developer.apple.com/design/human-interface-guidelines/materials',
        kind: 'article',
        note: 'Principes officiels de translucidité et de contraste',
      },
    ],
    useCases: ['Overlays & modales', 'Lecteurs médias', 'Fintech', 'Barres de navigation'],
  },
  {
    id: 'liquid-glass',
    name: 'Liquid Glass',
    englishName: 'Optical Refraction & Spatial Glass',
    tagline: 'Lentilles fluides réfractives et reflets spéculaires dynamiques (visionOS / iOS 26)',
    era: '2024 → Ère Spatiale',
    category: 'spatial-3d',
    categoryLabel: 'Spatial, Verre & 3D',
    aspect: 'square',
    accentColor: '#38bdf8',
    image: '/images/design/real/liquid-glass-1.png',
    images: [
          {
                "src": "/images/design/real/liquid-glass-1.png",
                "caption": "WWDC 2025: Apple’s Liquid Glass, AI & iOS Updates"
          },
          {
                "src": "/images/design/real/liquid-glass-2.webp",
                "caption": "Cloud Computing"
          },
          {
                "src": "/images/design/real/liquid-glass-3.jpg",
                "caption": "Apple IOS 26 Liquid Glass By Junii Designs | Figma"
          },
          {
                "src": "/images/design/real/liquid-glass-4.png",
                "caption": "Apple IOS 26 Liquid Glass | Figma"
          },
          {
                "src": "/images/design/real/liquid-glass-5.jpg",
                "caption": "Apple introduces Liquid Glass, a new design language for its ecosystem ..."
          },
          {
                "src": "/images/design/real/liquid-glass-6.png",
                "caption": "Apple iOS 26 - Liquid Glass Effect | Figma"
          },
          {
                "src": "/images/design/real/liquid-glass-7.png",
                "caption": "A glimpse of the new Apple Liquid Glass UI in iOS 26 | Figma"
          },
          {
                "src": "/images/design/real/liquid-glass-8.webp",
                "caption": "Reason Behind Apple's New UI Design Liquid Glass"
          }
    ],
    summary:
      'Évolution optique du Glassmorphism, le Liquid Glass simule une véritable réfraction de lentille courbe : les bords déforment la lumière ambiante, les reflets suivent le mouvement et les contrôles fusionnent comme des gouttes.',
    principles: [
      'Reflets spéculaires directionnels sur les bordures arrondies',
      'Réfraction optique simulant l’épaisseur d’une lentille de cristal',
      'Morphing fluide entre pilules de navigation et menus contextuels',
      'Adaptation automatique de la teinte selon la luminosité du contenu sous-jacent',
    ],
    typography: 'SF Pro Rounded / SF Pro Display / Inter',
    cssSignature: `.liquid-glass {
  background: rgba(255, 255, 255, 0.14);
  backdrop-filter: blur(28px) saturate(190%);
  border: 1.5px solid rgba(255, 255, 255, 0.45);
  box-shadow: inset 0 2px 2px rgba(255,255,255,0.6), 0 20px 50px rgba(0,0,0,0.3);
}`,
    keywords: ['visionOS', 'Réfraction', 'Lentille', 'Spéculaire', 'Fluide'],
    palette: [
      { name: 'Cristal Pur', hex: '#ffffff' },
      { name: 'Bleu Optique', hex: '#38bdf8' },
      { name: 'Indigo Profond', hex: '#4f46e5' },
      { name: 'Reflet Rose', hex: '#f472b6' },
    ],
    references: [
      {
        label: 'Apple visionOS Design',
        url: 'https://developer.apple.com/visionos/',
        kind: 'article',
        note: 'Langage spatial fondateur des surfaces en verre réfractif',
      },
      {
        label: 'SVG Displacement Filters (MDN)',
        url: 'https://developer.mozilla.org/en-US/docs/Web/SVG/Element/feDisplacementMap',
        kind: 'article',
        note: 'Comment simuler une véritable réfraction de lentille en SVG/CSS',
      },
    ],
    useCases: ['Interfaces XR / spatiales', 'Apps mobiles premium', 'Lecteurs audio/vidéo', 'Widgets flottants'],
  },
  {
    id: 'hud-fui',
    name: 'HUD / FUI',
    englishName: 'Fantasy User Interface',
    tagline: 'Réticules cinématographiques, scanners wireframe et consoles de science-fiction',
    era: '1980s Cinéma → UI Moderne',
    category: 'brutalist-tech',
    categoryLabel: 'Brutalisme & Tech',
    aspect: 'landscape',
    accentColor: '#ff5722',
    image: '/images/design/real/hud-fui-1.jpg',
    images: [
          {
                "src": "/images/design/real/hud-fui-1.jpg",
                "caption": "Futuristic Interface, Hud, Sci-Fi. Free Stock Video - Pixabay"
          },
          {
                "src": "/images/design/real/hud-fui-2.jpg",
                "caption": "Futuristic Sci Fi HUD Interface with Radar and Warning Alert System ..."
          },
          {
                "src": "/images/design/real/hud-fui-3.png",
                "caption": "Neoncore | Sci-Fi HUD Kit by Orbit assets"
          },
          {
                "src": "/images/design/real/hud-fui-4.png",
                "caption": "Neoncore | Sci-Fi HUD Kit by Orbit assets"
          },
          {
                "src": "/images/design/real/hud-fui-5.jpg",
                "caption": "HUD Ui Interface Projects :: Photos, videos, logos, illustrations and ..."
          },
          {
                "src": "/images/design/real/hud-fui-6.png",
                "caption": "Neoncore | Sci-Fi HUD Kit by Orbit assets"
          },
          {
                "src": "/images/design/real/hud-fui-7.png",
                "caption": "Hud Sound Futuristic Projects :: Photos, videos, logos, illustrations ..."
          },
          {
                "src": "/images/design/real/hud-fui-8.webp",
                "caption": "Aurora Expedition UI — Sci-Fi HUD & Godot Kit | Getly"
          }
    ],
    summary:
      'Né dans les studios VFX (Iron Man, Blade Runner, Oblivion), le FUI (Fantasy User Interface) met en scène une densité spectaculaire de réticules, cadrans radiaux et scans topographiques filaires.',
    principles: [
      'Crochets d’angles, mires circulaires et graduations de boussole',
      'Superposition de couches vectorielles fines (stroke 0.75px à 1px)',
      'Contraste nocturne obsidienne + un seul accent thermique (orange ou cyan)',
      'Micro-animations cycliques donnant l’impression d’un système vivant',
    ],
    typography: 'Eurostile / JetBrains Mono / Space Mono / Microgramma',
    cssSignature: `.hud-reticle {
  border: 1px solid rgba(255, 87, 34, 0.45);
  background: radial-gradient(circle, rgba(255,87,34,0.1), #050608);
}`,
    keywords: ['Réticules', 'VFX', 'Sci-Fi', 'Wireframe', 'Radar'],
    palette: [
      { name: 'Vide Tactical', hex: '#050608' },
      { name: 'Orange Signal', hex: '#ff5722' },
      { name: 'Blanc Mire', hex: '#e5e7eb' },
      { name: 'Grille Sombre', hex: '#262b36' },
    ],
    references: [
      {
        label: 'HUD+GUIS',
        url: 'https://www.hudsandguis.com',
        kind: 'archive',
        note: 'La plus grande archive mondiale de FUI/HUD pour le cinéma et les jeux',
      },
      {
        label: 'Territory Studio',
        url: 'https://territorystudio.com',
        kind: 'site',
        note: 'Studio légendaire derrière les FUI de Blade Runner 2049 et The Martian',
      },
    ],
    useCases: ['Jeux sci-fi', 'Studios VFX', 'Expériences immersives', 'Interfaces créatives'],
  },
  {
    id: 'aerospace-telemetry',
    name: 'Télémétrie Aérospatiale',
    englishName: 'Mission Control & Flight UI',
    tagline: 'Consoles SpaceX, chiffres tabulaires et courbes de trajectoire temps réel',
    era: '2015 → NewSpace & Défense',
    category: 'brutalist-tech',
    categoryLabel: 'Brutalisme & Tech',
    aspect: 'landscape',
    accentColor: '#38bdf8',
    image: '/images/design/real/aerospace-telemetry-1.png',
    images: [
          {
                "src": "/images/design/real/aerospace-telemetry-1.png",
                "caption": "SpaceX Crew Dragon Flight Control UI | Figma"
          },
          {
                "src": "/images/design/real/aerospace-telemetry-2.jpg",
                "caption": "SpaceX’s Dashboard Design UI using Tailwind CSS - YouTube"
          },
          {
                "src": "/images/design/real/aerospace-telemetry-3.jpg",
                "caption": "SpaceX Crew Dragon Flight Control UI | Rocket dashboard, Space ..."
          },
          {
                "src": "/images/design/real/aerospace-telemetry-4.png",
                "caption": "How I recreated the SpaceX dashboard UI | by Ulises Siriczman | UX ..."
          },
          {
                "src": "/images/design/real/aerospace-telemetry-5.png",
                "caption": "Recreating the SpaceX Crew Dragon UI in 60 Days · DillonBaird.io"
          },
          {
                "src": "/images/design/real/aerospace-telemetry-6.png",
                "caption": "Design Innovations in SpaceX Mission | The Hard Copy"
          },
          {
                "src": "/images/design/real/aerospace-telemetry-7.jpg",
                "caption": "Dragon V2 UI by SpaceX"
          },
          {
                "src": "/images/design/real/aerospace-telemetry-8.jpg",
                "caption": "SpaceX Concept || UX/UI Design :: Behance"
          }
    ],
    summary:
      'Contrairement au FUI purement cinématographique, la Télémétrie Aérospatiale vise la lisibilité vitale immédiate : zéros alignés, statuts nominaux clairs, courbes d’orbite épurées et zéro décoration inutile.',
    principles: [
      'Chiffres tabulaires stricts (font-variant-numeric: tabular-nums) pour éviter tout saut',
      'Code couleur fonctionnel rigoureux (vert nominal, ambre alerte, rouge critique)',
      'Grilles de panneaux séparés par des filets 1px nets',
      'Hiérarchie numérique massive : la métrique prime sur le libellé',
    ],
    typography: 'IBM Plex Mono / JetBrains Mono / DIN Pro / Inter',
    cssSignature: `.telemetry-readout {
  font-family: 'JetBrains Mono', monospace;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.04em;
}`,
    keywords: ['SpaceX', 'Mission Control', 'Tabular Nums', 'Temps Réel'],
    palette: [
      { name: 'Noir Cockpit', hex: '#06080d' },
      { name: 'Cyan Orbite', hex: '#38bdf8' },
      { name: 'Vert Nominal', hex: '#22c55e' },
      { name: 'Orange LOX', hex: '#f97316' },
    ],
    references: [
      {
        label: 'Anduril Industries',
        url: 'https://www.anduril.com',
        kind: 'site',
        note: 'Direction artistique dark-tactical ultra-maîtrisée pour systèmes autonomes',
      },
      {
        label: 'SpaceX',
        url: 'https://www.spacex.com',
        kind: 'site',
        note: 'Sobriété aérospatiale, contrastes noirs et télémétrie en direct',
      },
    ],
    useCases: ['DeepTech & robotique', 'Monitoring infra', 'Tableaux de bord IoT', 'Aéronautique'],
  },
  {
    id: 'editorial-magazine',
    name: 'Éditorial Magazine',
    englishName: 'Print-Inspired Luxury Editorial',
    tagline: 'Sérifes sculpturales, rythme presse d’art et espaces blancs luxueux',
    era: '2016 → Présent',
    category: 'editorial-minimal',
    categoryLabel: 'Éditorial & Grilles',
    aspect: 'portrait',
    accentColor: '#d4a36a',
    image: '/images/design/real/editorial-magazine-1.webp',
    images: [
          {
                "src": "/images/design/real/editorial-magazine-1.webp",
                "caption": "Opale Luxury Magazine :: Behance"
          },
          {
                "src": "/images/design/real/editorial-magazine-2.webp",
                "caption": "Afterdark Magazine | Editorial Design Concept by Cindy Rochlen on Dribbble"
          },
          {
                "src": "/images/design/real/editorial-magazine-3.webp",
                "caption": "Pure Luxe Magazine Nº 02 :: Behance"
          },
          {
                "src": "/images/design/real/editorial-magazine-4.png",
                "caption": "Editorial Design for Luxury Brands Guide in 2026 | Rethink Publishing"
          },
          {
                "src": "/images/design/real/editorial-magazine-5.png",
                "caption": "Typography Magazine Covers on Behance"
          },
          {
                "src": "/images/design/real/editorial-magazine-6.webp",
                "caption": "Fashion Editorials & Luxury Campaign Design :: Behance"
          },
          {
                "src": "/images/design/real/editorial-magazine-7.webp",
                "caption": "LUXE | Fashion Editorial Cover Design :: Behance"
          },
          {
                "src": "/images/design/real/editorial-magazine-8.jpg",
                "caption": "Editorial Typography-Magazine Design on Behance"
          }
    ],
    summary:
      'Inspiré des revues papier indépendantes (Kinfolk, Cereal, Apartamento), ce style transpose la noblesse de la mise en page imprimée sur le web : grandes sérifes à fort contraste, lettrines et cadrages photographiques calmes.',
    principles: [
      'Sérifes display raffinées associées à des corps de texte très lisibles',
      'Marges généreuses et colonnes asymétriques rappelant la double-page magazine',
      'Palettes papier chaud (ivoire, sable, encre sépia, laiton)',
      'Photographie éditoriale plein cadre à lumière naturelle',
    ],
    typography: 'Cormorant Garamond / Editorial New / Canela / Instrument Serif',
    cssSignature: `.editorial-headline {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(3rem, 7vw, 6.5rem);
  line-height: 0.96;
}`,
    keywords: ['Magazine', 'Sérife Display', 'Kinfolk', 'Luxe Calme'],
    palette: [
      { name: 'Ivoire Édition', hex: '#f4efe6' },
      { name: 'Encre Sépia', hex: '#181614' },
      { name: 'Laiton Mat', hex: '#d4a36a' },
      { name: 'Pierre Chaude', hex: '#8f877d' },
    ],
    references: [
      {
        label: 'Pangram Pangram Foundry',
        url: 'https://pangrampangram.com',
        kind: 'tool',
        note: 'Fonderie incontournable des polices éditoriales contemporaines',
      },
      {
        label: 'Awwwards — Editorial',
        url: 'https://www.awwwards.com/websites/editorial/',
        kind: 'archive',
        note: 'Sélection des meilleures directions artistiques éditoriales',
      },
    ],
    useCases: ['Maisons de mode', 'Magazines culturels', 'Portfolios photo', 'Hôtellerie'],
  },
  {
    id: 'kinetic-typography',
    name: 'Typographie Cinétique',
    englishName: 'Kinetic & Variable Type Motion',
    tagline: 'Lettres animées au scroll, polices variables et texte comme spectacle',
    era: '2019 → Avant-Garde Web',
    category: 'experimental-motion',
    categoryLabel: 'Expérimental & Motion',
    aspect: 'portrait',
    accentColor: '#f59e0b',
    image: '/images/design/real/kinetic-typography-1.png',
    images: [
          {
                "src": "/images/design/real/kinetic-typography-1.png",
                "caption": "Kinetic Typography Titles is a modern-looking and dynamically animated ..."
          },
          {
                "src": "/images/design/real/kinetic-typography-2.jpg",
                "caption": "Kinetic typography posters VOL.02 :: Behance"
          },
          {
                "src": "/images/design/real/kinetic-typography-3.jpg",
                "caption": "3D KINETIC TYPOGRAPHY POSTER DESIGN on Behance"
          },
          {
                "src": "/images/design/real/kinetic-typography-4.png",
                "caption": "Kinetic Typography: Dynamic Motion Design Experiments"
          },
          {
                "src": "/images/design/real/kinetic-typography-5.png",
                "caption": "Typography And Motion Projects :: Photos, videos, logos, illustrations ..."
          },
          {
                "src": "/images/design/real/kinetic-typography-6.jpg",
                "caption": "Creative Kinetic Typography: Motion Design Explained"
          },
          {
                "src": "/images/design/real/kinetic-typography-7.jpg",
                "caption": "Kinetic Typography Poster : Kinetic Typography Poster Animation in ..."
          },
          {
                "src": "/images/design/real/kinetic-typography-8.jpg",
                "caption": "3D KINETIC TYPOGRAPHY POSTER DESIGN on Behance"
          }
    ],
    summary:
      'Ici la typographie n’est plus statique : elle se dilate, tourne, change de graisse en temps réel grâce aux Variable Fonts et chorégraphie le rythme de lecture au fil du défilement ou du curseur.',
    principles: [
      'Animation d’axes de polices variables (wght, wdth, slnt) au scroll ou au survol',
      'Titres géants débordant du viewport en bandeaux continus (marquee)',
      'Masques de révélation ligne par ligne (overflow: hidden + translateY)',
      'Chorégraphie fluide portée par GSAP ScrollTrigger ou CSS Scroll-Driven Animations',
    ],
    typography: 'Syne / Clash Display / Roboto Flex / Druk / Neue Machina',
    cssSignature: `.kinetic-word {
  font-variation-settings: 'wght' 800, 'wdth' 125;
  transition: font-variation-settings 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}`,
    keywords: ['Variable Fonts', 'Marquee', 'GSAP', 'Scroll Motion'],
    palette: [
      { name: 'Noir Scène', hex: '#0d0e11' },
      { name: 'Craie Display', hex: '#f5f2eb' },
      { name: 'Ambre Cinétique', hex: '#f59e0b' },
      { name: 'Gris Rythme', hex: '#475569' },
    ],
    references: [
      {
        label: 'v-fonts (Variable Fonts)',
        url: 'https://v-fonts.com',
        kind: 'archive',
        note: 'Catalogue interactif pour tester les axes de centaines de polices variables',
      },
      {
        label: 'GSAP Showcase',
        url: 'https://gsap.com/showcase/',
        kind: 'site',
        note: 'Exemples de sites pilotés par des animations typographiques au scroll',
      },
    ],
    useCases: ['Agences créatives', 'Lancements de marque', 'Festivals', 'Portfolios motion'],
  },
  {
    id: 'dark-precision',
    name: 'Dark Precision',
    englishName: 'Linear Aesthetic & Developer Craft',
    tagline: 'Obsidienne profonde, filets 1px lumineux et micro-interactions ciselées',
    era: '2020 → Standard SaaS',
    category: 'brutalist-tech',
    categoryLabel: 'Brutalisme & Tech',
    aspect: 'landscape',
    accentColor: '#818cf8',
    image: '/images/design/real/dark-precision-1.png',
    images: [
          {
                "src": "/images/design/real/dark-precision-1.png",
                "caption": "Linear Dark Mode - How to enable it in 3 easy steps?"
          },
          {
                "src": "/images/design/real/dark-precision-2.png",
                "caption": "Linear UI - Free UI Kit (Recreated) | Figma"
          },
          {
                "src": "/images/design/real/dark-precision-3.jpg",
                "caption": "How we redesigned the Linear UI (part Ⅱ) - Linear Blog"
          },
          {
                "src": "/images/design/real/dark-precision-4.jpg",
                "caption": "Linear design: The SaaS design trend that's boring and bettering UI ..."
          },
          {
                "src": "/images/design/real/dark-precision-5.webp",
                "caption": "Modern Dark Mode Dashboard UI – Elegant & User-Centric Design by Sohail ..."
          },
          {
                "src": "/images/design/real/dark-precision-6.jpg",
                "caption": "Web Builder: Dark Mode UI Components & Elements | Dark ui, Dark theme ..."
          },
          {
                "src": "/images/design/real/dark-precision-7.webp",
                "caption": "Dashboard Dark Mode UI Elements by Aleksandra Wojnarowicz on Dribbble"
          },
          {
                "src": "/images/design/real/dark-precision-8.webp",
                "caption": "APP UI-Dark Mode Conceptual Design ANTWORK by yu_Tian on Dribbble"
          }
    ],
    summary:
      'Codifié par Linear, Raycast et Vercel, le Dark Precision marie des noirs nuancés à des halos radiaux diffus, des bordures 1px semi-transparentes et une obsession absolue pour la rapidité.',
    principles: [
      'Hiérarchie de surfaces sombres (#08090c → #141722) plutôt que du noir pur',
      'Bordures cheveux 1px en rgba(255,255,255,0.09) et reflets supérieurs subtils',
      'Projecteurs radiaux diffus éclairant des titres dégradés argentés',
      'Command palette (⌘K) et transitions rapides sans lourdeur',
    ],
    typography: 'Inter / Geist Sans / Geist Mono / SF Pro',
    cssSignature: `.linear-surface {
  background: linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.01));
  border: 1px solid rgba(255, 255, 255, 0.09);
}`,
    keywords: ['Linear', 'Obsidienne', 'Hairline 1px', '⌘K'],
    palette: [
      { name: 'Obsidienne', hex: '#08090c' },
      { name: 'Indigo Halo', hex: '#818cf8' },
      { name: 'Surface Élevée', hex: '#141722' },
      { name: 'Argent Texte', hex: '#e2e8f0' },
    ],
    references: [
      {
        label: 'Linear',
        url: 'https://linear.app',
        kind: 'site',
        note: 'Le modèle fondateur du Dark Precision et de l’artisanat SaaS',
      },
      {
        label: 'Vercel Geist Design System',
        url: 'https://vercel.com/geist/introduction',
        kind: 'article',
        note: 'Système de design sombre ultra-précis documenté par Vercel',
      },
    ],
    useCases: ['Outils développeurs', 'SaaS B2B', 'Produits IA', 'Apps desktop'],
  },
  {
    id: 'frutiger-aero',
    name: 'Frutiger Aero',
    englishName: 'Glossy Eco-Futurism (2004–2012)',
    tagline: 'Verre aqueux, bulles lumineuses, bokeh et optimisme technologique',
    era: '2004 — 2012 · Revival',
    category: 'pop-nostalgia',
    categoryLabel: 'Pop & Nostalgie',
    aspect: 'square',
    accentColor: '#06b6d4',
    image: '/images/design/real/frutiger-aero-1.jpg',
    images: [
          {
                "src": "/images/design/real/frutiger-aero-1.jpg",
                "caption": "Frutiger Aero in Graphic Design - Zeka Design"
          },
          {
                "src": "/images/design/real/frutiger-aero-2.jpg",
                "caption": "Frutiger Aero Aesthetic: Air, Water and Glass - YouTube"
          },
          {
                "src": "/images/design/real/frutiger-aero-3.jpg",
                "caption": "10 frutiger aero ideas to save today | aero, windows aero, retro ..."
          },
          {
                "src": "/images/design/real/frutiger-aero-4.webp",
                "caption": "Frutiger Aero (water Droplets, Blue Lotus, Glossy Musk) - Eau De Parfum ..."
          },
          {
                "src": "/images/design/real/frutiger-aero-5.jpg",
                "caption": "frutiger aero | Retro futurism, Windows aero, Aero"
          },
          {
                "src": "/images/design/real/frutiger-aero-6.jpg",
                "caption": "Frutiger Aero in Graphic Design - Zeka Design"
          },
          {
                "src": "/images/design/real/frutiger-aero-7.jpg",
                "caption": "Frutiger Aero Iceberg Tissue Box – Aesthetics of Design"
          },
          {
                "src": "/images/design/real/frutiger-aero-8.webp",
                "caption": "Glassmorphic Frutiger Aero Icons | LaPrompt"
          }
    ],
    summary:
      'Nommé par le CARI Institute d’après la police Frutiger et Windows Aero, ce courant incarnait un futur radieux unissant technologie et nature cristalline : gouttes d’eau, sphères de verre et boutons laqués.',
    principles: [
      'Reflets spéculaires courbes donnant l’aspect de verre ou de plastique mouillé',
      'Palette fraîche : bleu ciel, turquoise aqueux, vert prairie et blanc pur',
      'Motifs de bulles, lentilles bokeh, collines vertes et ciel azur',
      'Icônes 3D brillantes immédiatement tactiles',
    ],
    typography: 'Frutiger / Segoe UI / Myriad Pro / Lucida Grande',
    cssSignature: `.aero-pill {
  background: linear-gradient(180deg, #7ee8fa 0%, #0ea5e9 50%, #0284c7 51%, #38bdf8 100%);
  box-shadow: inset 0 1px 1px #fff, 0 8px 20px rgba(2, 132, 199, 0.35);
}`,
    keywords: ['Glossy', 'Eco-Futurisme', 'Bulles', 'Windows Vista'],
    palette: [
      { name: 'Aqua Cristal', hex: '#06b6d4' },
      { name: 'Ciel Aero', hex: '#38bdf8' },
      { name: 'Émeraude Bliss', hex: '#22c55e' },
      { name: 'Reflet Pur', hex: '#f0f9ff' },
    ],
    references: [
      {
        label: 'CARI Institute — Frutiger Aero',
        url: 'https://cari.institute/aesthetics/frutiger-aero',
        kind: 'archive',
        note: 'Fiche encyclopédique officielle du CARI sur Frutiger Aero',
      },
      {
        label: 'Frutiger Aero Archive',
        url: 'https://frutigeraeroarchive.org',
        kind: 'archive',
        note: 'Archive communautaire de fonds d’écran, icônes et interfaces 2004-2012',
      },
    ],
    useCases: ['Culture pop & musique', 'Expériences nostalgiques', 'Boissons & bien-être', 'Microsites ludiques'],
  },
  {
    id: 'acid-graphics',
    name: 'Acid Graphics',
    englishName: 'Rave Chrome & Underground Graphic',
    tagline: 'Chrome fondu, vert acide, étoiles filaires et culture club 90s',
    era: '2019 → Scène Club & Indie',
    category: 'experimental-motion',
    categoryLabel: 'Expérimental & Motion',
    aspect: 'portrait',
    accentColor: '#a3e635',
    image: '/images/design/real/acid-graphics-1.jpg',
    images: [
          {
                "src": "/images/design/real/acid-graphics-1.jpg",
                "caption": "Acid Rave Graphics Cool Set Of Groovy Posters Collection Of Y2k ..."
          },
          {
                "src": "/images/design/real/acid-graphics-2.webp",
                "caption": "Acid rave poster graphic 3d futuristic grunge Vector Image"
          },
          {
                "src": "/images/design/real/acid-graphics-3.webp",
                "caption": "AI Acid Pixie & Acid Graphics Generator | PromeAI"
          },
          {
                "src": "/images/design/real/acid-graphics-4.jpg",
                "caption": "Set of Abstract Trendy Vector Graphic Collection of Acid Elements Cool ..."
          },
          {
                "src": "/images/design/real/acid-graphics-5.jpg",
                "caption": "ACID Graphic Design Posters with Typography and Illustration"
          },
          {
                "src": "/images/design/real/acid-graphics-6.webp",
                "caption": "Acid designs, themes, templates and downloadable graphic elements on ..."
          },
          {
                "src": "/images/design/real/acid-graphics-7.jpg",
                "caption": "8,000+ Acid Design Story Pictures"
          },
          {
                "src": "/images/design/real/acid-graphics-8.jpg",
                "caption": "Acid Rave Graphics Cool Set Of Groovy Posters Collection Of Y2k ..."
          }
    ],
    summary:
      'Héritier des flyers rave des années 90 et de la 3D primitive, l’Acid Graphics superpose sculptures de chrome liquide, textures grainées, glyphes techniques et vert toxique sur fonds noirs.',
    principles: [
      'Formes métalliques fondues et typographies étirées ou liquides',
      'Palette nocturne : noir grainé, vert acide (#a3e635), violet rave et chrome',
      'Accumulation de symboles vectoriels : étoiles pointues, grilles déformées, globes',
      'Énergie visuelle haute intensité héritée des affiches underground',
    ],
    typography: 'Syne / Pilowlava / Druk Wide / Monument Extended',
    cssSignature: `.acid-tag {
  background: #a3e635;
  color: #050505;
  filter: drop-shadow(0 0 18px rgba(163, 230, 53, 0.55));
}`,
    keywords: ['Vert Acide', 'Rave 90s', 'Chrome', 'Underground'],
    palette: [
      { name: 'Acide Lime', hex: '#a3e635' },
      { name: 'Noir Club', hex: '#09090b' },
      { name: 'Chrome Liquide', hex: '#d4d4d8' },
      { name: 'Violet Rave', hex: '#a855f7' },
    ],
    references: [
      {
        label: 'Velvetyne Type Foundry',
        url: 'https://velvetyne.fr',
        kind: 'tool',
        note: 'Fonderie libre française emblématique des fontes expérimentales',
      },
      {
        label: 'Are.na — Acid Graphics',
        url: 'https://www.are.na/search/acid%20graphics',
        kind: 'archive',
        note: 'Collections visuelles autour de la scène acid graphics',
      },
    ],
    useCases: ['Labels musicaux', 'Festivals', 'Streetwear', 'Portfolios DA'],
  },
  {
    id: 'anti-design',
    name: 'Anti-Design',
    englishName: 'Deliberate UX Subversion',
    tagline: 'Rupture assumée des conventions UX, collages dissonants et chaos calculé',
    era: '2020 → Contre-Culture Web',
    category: 'experimental-motion',
    categoryLabel: 'Expérimental & Motion',
    aspect: 'portrait',
    accentColor: '#ff2a85',
    image: '/images/design/real/anti-design-1.jpg',
    images: [
          {
                "src": "/images/design/real/anti-design-1.jpg",
                "caption": "Anti-Design: What Rebellion Against Design Rules Looks Like | Free Logo ..."
          },
          {
                "src": "/images/design/real/anti-design-2.jpg",
                "caption": "Bad Graphic Design Examples: Good vs Bad Graphic Design"
          },
          {
                "src": "/images/design/real/anti-design-3.webp",
                "caption": "Brutalist Websites - UI UX Showcase"
          },
          {
                "src": "/images/design/real/anti-design-4.jpg",
                "caption": "16 Neo Brutalist Website Examples That Refuse To Play It Safe"
          },
          {
                "src": "/images/design/real/anti-design-5.png",
                "caption": "Brutalism Web Design. Best Practices and Lifehacks | Gapsy"
          },
          {
                "src": "/images/design/real/anti-design-6.png",
                "caption": "Over's 2020 Trend #6 Anti Design | Graphic design inspiration ..."
          },
          {
                "src": "/images/design/real/anti-design-7.png",
                "caption": "The “Brutalist” website fad | Architecture Here and There"
          },
          {
                "src": "/images/design/real/anti-design-8.jpg",
                "caption": "Brutalist Web Design Projects :: Photos, videos, logos, illustrations ..."
          }
    ],
    summary:
      'En réaction à l’homogénéisation des templates SaaS, l’Anti-Design brise volontairement l’harmonie : collisions de polices, blocs inclinés, couleurs stridentes et navigation inattendue pour marquer durablement les esprits.',
    principles: [
      'Superpositions asymétriques qui transgressent délibérément la grille',
      'Chocs typographiques entre sérifes classiques, monospace et display',
      'Couleurs volontairement dissonantes (magenta fluo, jaune fluo, bleu pur)',
      'Ironie éditoriale et détournement de composants web classiques',
    ],
    typography: 'Times New Roman / Comic Neue / Impact / Space Grotesk',
    cssSignature: `.anti-block {
  transform: rotate(-4deg);
  border: 5px solid #000;
  background: #eaff00;
}`,
    keywords: ['Subversion', 'Chaos Maîtrisé', 'Punk Web', 'Dissonance'],
    palette: [
      { name: 'Magenta Choc', hex: '#ff2a85' },
      { name: 'Jaune Fluo', hex: '#eaff00' },
      { name: 'Menthe Cyber', hex: '#00ff9d' },
      { name: 'Noir Brut', hex: '#000000' },
    ],
    references: [
      {
        label: 'Brutalist Websites',
        url: 'https://brutalistwebsites.com',
        kind: 'archive',
        note: 'Vitrine historique des sites anti-design les plus radicaux',
      },
      {
        label: 'Hoverstat.es',
        url: 'https://www.hoverstat.es',
        kind: 'archive',
        note: 'Curation de sites web alternatifs et expérimentaux',
      },
    ],
    useCases: ['Collectifs artistiques', 'Mode avant-gardiste', 'Campagnes choc', 'Portfolios rebelles'],
  },
  {
    id: 'y2k-futurism',
    name: 'Y2K Futurism',
    englishName: 'Millennium Translucent Tech (1997–2003)',
    tagline: 'Plastiques translucides iMac G3, blobjects aérodynamiques et futur an 2000',
    era: '1997 — 2003 · Revival',
    category: 'pop-nostalgia',
    categoryLabel: 'Pop & Nostalgie',
    aspect: 'square',
    accentColor: '#38bdf8',
    image: '/images/design/real/y2k-futurism-1.webp',
    images: [
          {
                "src": "/images/design/real/y2k-futurism-1.webp",
                "caption": "Y2K Futurism Wallpapers - Top Free Y2K Futurism Backgrounds ..."
          },
          {
                "src": "/images/design/real/y2k-futurism-2.jpg",
                "caption": "Y2k Futurism"
          },
          {
                "src": "/images/design/real/y2k-futurism-3.jpg",
                "caption": "The Y2K Aesthetic: Why This Retro-Futuristic Look Is Back in Style"
          },
          {
                "src": "/images/design/real/y2k-futurism-4.webp",
                "caption": "Y2k Futurism Wallpapers - Wallpaper Cave"
          },
          {
                "src": "/images/design/real/y2k-futurism-5.jpg",
                "caption": "Digital y2k 🤍 | Early 2000s graphic design, Y2k graphic design posters ..."
          },
          {
                "src": "/images/design/real/y2k-futurism-6.jpg",
                "caption": "Futuristic 2000s aesthetic | Retro futurism y2k, Light purple aesthetic ..."
          },
          {
                "src": "/images/design/real/y2k-futurism-7.jpg",
                "caption": "#cybercore #nostalgia #2000s #y2k #aesthetic #futurism | Retrofuturismo ..."
          },
          {
                "src": "/images/design/real/y2k-futurism-8.jpg",
                "caption": "Y2k Futurism Aesthetic Wallpaper"
          }
    ],
    summary:
      'Symbole de l’euphorie du passage à l’an 2000, le Y2K Futurism célèbre les plastiques colorés translucides (iMac Bondi Blue, Game Boy transparente), les formes organiques « blobjects » et les orbites vectorielles.',
    principles: [
      'Formes arrondies aérodynamiques (blobjects) et anneaux orbitaux',
      'Plastiques translucides bleu Bondi, argent glacé et blanc laiteux',
      'Éclats lumineux et reflets de studio propres aux pubs tech 1999',
      'Typographies futuristes étendues (Eurostile, Planet Kosmos)',
    ],
    typography: 'Eurostile Extended / Planet Kosmos / OCR-A / Microgramma',
    cssSignature: `.y2k-candy {
  background: radial-gradient(circle at 30% 25%, #fff, #38bdf8 45%, #0284c7);
  border-radius: 999px;
  border: 2px solid rgba(255,255,255,0.8);
}`,
    keywords: ['An 2000', 'iMac G3', 'Blobjects', 'Translucide'],
    palette: [
      { name: 'Bleu Bondi', hex: '#38bdf8' },
      { name: 'Argent Glacé', hex: '#e0f2fe' },
      { name: 'Cobalt 2000', hex: '#1e3a8a' },
      { name: 'Blanc Reflet', hex: '#ffffff' },
    ],
    references: [
      {
        label: 'CARI Institute — Y2K',
        url: 'https://cari.institute/aesthetics/y2k-aesthetic',
        kind: 'archive',
        note: 'Documentation complète de l’esthétique Y2K (1997–2004)',
      },
      {
        label: 'Webamp',
        url: 'https://webamp.org',
        kind: 'site',
        note: 'Reconstitution interactive du lecteur Winamp de l’ère Y2K',
      },
    ],
    useCases: ['Mode & streetwear', 'Musique pop/électro', 'Campagnes rétro-futuristes', 'Audio'],
  },
  {
    id: 'cyber-chrome',
    name: 'Cyber-Chrome',
    englishName: 'Liquid Metal & Iridescent 3D',
    tagline: 'Mercure liquide, reflets métalliques miroir et dégradés holographiques',
    era: '2000 → Revival 3D 2020s',
    category: 'spatial-3d',
    categoryLabel: 'Spatial, Verre & 3D',
    aspect: 'square',
    accentColor: '#94a3b8',
    image: '/images/design/real/cyber-chrome-1.jpg',
    images: [
          {
                "src": "/images/design/real/cyber-chrome-1.jpg",
                "caption": "Pin by latté.amegs on Article @amegs | 3d typography design, Creative ..."
          },
          {
                "src": "/images/design/real/cyber-chrome-2.webp",
                "caption": "Liquid Chrome 3d Composition Typography Art | Poster"
          },
          {
                "src": "/images/design/real/cyber-chrome-3.jpg",
                "caption": "Futuristic 3D chrome font set with liquid metal effect, hologram bubble ..."
          },
          {
                "src": "/images/design/real/cyber-chrome-4.jpg",
                "caption": "Glass Chrome Text Images - Free Download on Freepik"
          },
          {
                "src": "/images/design/real/cyber-chrome-5.jpg",
                "caption": "Download Liquid Chrome Typography Image - Chrome, Metallic, Typography ..."
          },
          {
                "src": "/images/design/real/cyber-chrome-6.png",
                "caption": "Liquid Chrome 3d Composition Typography Art | Poster"
          },
          {
                "src": "/images/design/real/cyber-chrome-7.webp",
                "caption": "Create liquid chrome 3d logo visuals for your brand by Jokais23 | Fiverr"
          },
          {
                "src": "/images/design/real/cyber-chrome-8.webp",
                "caption": "Typography & Poster Wallpapers | Atmosphere"
          }
    ],
    summary:
      'Focalisé sur la matière métallique pure, le Cyber-Chrome sculpte des rubans de mercure liquide, des tores chromés et des reflets irisés qui évoquent autant la joaillerie futuriste que la 3D temps réel.',
    principles: [
      'Dégradés multi-stops simulant la réflexion d’un horizon sur du métal poli',
      'Accents holographiques cyan, rose et argent sur surfaces réfléchissantes',
      'Éclats en étoile à 4 branches (starbursts) soulignant les points spéculaires',
      'Association avec des fonds sombres ou bleu-argent minimalistes',
    ],
    typography: 'Monument Extended / Syncopate / Space Grotesk / Eurostile',
    cssSignature: `.chrome-text {
  background: linear-gradient(135deg, #fff 0%, #94a3b8 38%, #1e293b 52%, #e2e8f0 85%);
  -webkit-background-clip: text;
  color: transparent;
}`,
    keywords: ['Mercure', 'Métal Liquide', 'Hologramme', 'Spéculaire'],
    palette: [
      { name: 'Argent Miroir', hex: '#cbd5e1' },
      { name: 'Titane Sombre', hex: '#1e293b' },
      { name: 'Reflet Cyan', hex: '#38bdf8' },
      { name: 'Prisme Rose', hex: '#f472b6' },
    ],
    references: [
      {
        label: 'Cosmos — Chrome & Liquid Metal',
        url: 'https://www.cosmos.so',
        kind: 'archive',
        note: 'Moodboards contemporains de sculptures chrome et direction artistique 3D',
      },
      {
        label: 'Spline Materials',
        url: 'https://spline.design',
        kind: 'tool',
        note: 'Création rapide de shaders chrome et matcaps pour le web',
      },
    ],
    useCases: ['Joaillerie & mode', 'Direction artistique 3D', 'Couvertures d’albums', 'Web3 & tech'],
  },
  {
    id: 'risograph',
    name: 'Risographie',
    englishName: 'Risograph Overprint Zine',
    tagline: 'Encres végétales fluo en surimpression, grain papier et calage artisanal',
    era: '1980s Riso → Web Tactile',
    category: 'retro-print',
    categoryLabel: 'Tramage & Print',
    aspect: 'portrait',
    accentColor: '#ff48b0',
    image: '/images/design/real/risograph-1.jpg',
    images: [
          {
                "src": "/images/design/real/risograph-1.jpg",
                "caption": "Showcase of Colourful Designs Made With Overprint Effects | Risograph ..."
          },
          {
                "src": "/images/design/real/risograph-2.jpg",
                "caption": "RISO PRINT GUIDE #2 on Behance | Riso print, Risograph print, Risograph ..."
          },
          {
                "src": "/images/design/real/risograph-3.png",
                "caption": "2015 RISOGRAPH PRINTING CALENDAR on Behance | Risograph print ..."
          },
          {
                "src": "/images/design/real/risograph-4.jpg",
                "caption": "Overprint Effect for Posters | Book cover design inspiration, Risograph ..."
          },
          {
                "src": "/images/design/real/risograph-5.jpg",
                "caption": "1605 Risograph Printing Infographic Poster | Behance"
          },
          {
                "src": "/images/design/real/risograph-6.jpg",
                "caption": "1605 Risograph Printing Infographic Poster on Behance"
          },
          {
                "src": "/images/design/real/risograph-7.jpg",
                "caption": "Showcase of Colourful Designs Made With Overprint Effects | Overprint ..."
          },
          {
                "src": "/images/design/real/risograph-8.png",
                "caption": "25 Stunning Designs with Colourful Overprint Effects | Riso print ..."
          }
    ],
    summary:
      'Inspirée des duplicateurs japonais Riso, la Risographie superpose 2 ou 3 encres fluorescentes qui créent une troisième couleur par transparence (multiply), avec un léger décalage de calage plein de vie.',
    principles: [
      'Palette restreinte à 2–3 tons directs Riso (Fluorescent Pink, Blue, Yellow)',
      'Mélanges optiques en mix-blend-mode: multiply',
      'Léger décalage (2px) entre les calques pour rappeler l’impression mécanique',
      'Grain papier chaud et textures organiques',
    ],
    typography: 'Fraunces / Recoleta / Space Mono / Cooper Black',
    cssSignature: `.riso-ink {
  mix-blend-mode: multiply;
  transform: translate(1.5px, -1px);
}`,
    keywords: ['Surimpression', 'Encres Fluo', 'Zine', 'Papier Grainé'],
    palette: [
      { name: 'Rose Fluo Riso', hex: '#ff48b0' },
      { name: 'Bleu Cobalt', hex: '#1d4ed8' },
      { name: 'Jaune Soleil', hex: '#facc15' },
      { name: 'Papier Munken', hex: '#f5efe2' },
    ],
    references: [
      {
        label: 'Stencil.wiki — Risograph Colors',
        url: 'https://www.stencil.wiki/colors',
        kind: 'tool',
        note: 'Nuancier officiel des encres Risograph converties en HEX',
      },
      {
        label: 'Are.na — Risograph',
        url: 'https://www.are.na/search/risograph',
        kind: 'archive',
        note: 'Centaines d’exemples de surimpressions Riso et fanzines',
      },
    ],
    useCases: ['Éditeurs & librairies', 'Studios d’illustration', 'Projets culturels', 'Artisanat'],
  },
  {
    id: 'halftone',
    name: 'Halftone',
    englishName: 'CMYK Dot Screen Printing',
    tagline: 'Trames de points demi-teintes CMJN, angles d’imprimerie et relief optique',
    era: '1880s Offset → Web Graphique',
    category: 'retro-print',
    categoryLabel: 'Tramage & Print',
    aspect: 'portrait',
    accentColor: '#06b6d4',
    image: '/images/design/real/halftone-1.jpg',
    images: [
          {
                "src": "/images/design/real/halftone-1.jpg",
                "caption": "Design elements symbol editable color halftone frame dot circle pattern ..."
          },
          {
                "src": "/images/design/real/halftone-2.jpg",
                "caption": "Design elements symbol editable color halftone frame dot circle pattern ..."
          },
          {
                "src": "/images/design/real/halftone-3.jpg",
                "caption": "Cmyk halftone dot pattern Royalty Free Vector Image"
          },
          {
                "src": "/images/design/real/halftone-4.jpg",
                "caption": "Halftone Yellow Dots Projects :: Photos, videos, logos, illustrations ..."
          },
          {
                "src": "/images/design/real/halftone-5.jpg",
                "caption": "Retro pop art halftone grunge splatter background with comic style ..."
          },
          {
                "src": "/images/design/real/halftone-6.jpg",
                "caption": "Halftone title frame. Black halftone dotted banners with fading ..."
          },
          {
                "src": "/images/design/real/halftone-7.jpg",
                "caption": "Retro Pop Art Halftone Dots Royalty Free Vector Image"
          }
    ],
    summary:
      'Procédé d’imprimerie traduisant les nuances continues en grilles régulières de points de diamètres variables (trames à 45°), le Halftone apporte instantanément une esthétique presse, affiche ou bande dessinée.',
    principles: [
      'Points circulaires dont la taille varie selon la densité lumineuse',
      'Superposition décalée de trames Cyan, Magenta, Jaune et Noir (CMJN)',
      'Motifs CSS radial-gradient répétitifs ultra-légers pour habiller les fonds',
      'Contraste net entre trames denses et aplats typographiques noirs',
    ],
    typography: 'Archivo Black / Impact / Druk / Space Grotesk',
    cssSignature: `.halftone-pattern {
  background-image: radial-gradient(#06b6d4 2px, transparent 2px);
  background-size: 10px 10px;
}`,
    keywords: ['CMJN', 'Points', 'Offset', 'Trame 45°'],
    palette: [
      { name: 'Cyan Offset', hex: '#06b6d4' },
      { name: 'Magenta Offset', hex: '#ec4899' },
      { name: 'Jaune Offset', hex: '#facc15' },
      { name: 'Encre Noire', hex: '#111111' },
    ],
    references: [
      {
        label: 'Halftone CSS Patterns',
        url: 'https://www.magicpattern.design/tools/css-backgrounds',
        kind: 'tool',
        note: 'Générateur de motifs CSS en trames de points',
      },
      {
        label: 'Print & Halftone Archive (Cosmos)',
        url: 'https://www.cosmos.so',
        kind: 'archive',
        note: 'Références d’affiches et de trames demi-teintes',
      },
    ],
    useCases: ['Affiches événementielles', 'Médias culturels', 'E-commerce street', 'Bannières graphiques'],
  },
  {
    id: 'claymorphism',
    name: 'Claymorphism',
    englishName: 'Inflated Matte Clay UI',
    tagline: 'Volumes gonflés en argile mate, doubles ombres internes et pastels doux',
    era: '2021 → Présent',
    category: 'spatial-3d',
    categoryLabel: 'Spatial, Verre & 3D',
    aspect: 'square',
    accentColor: '#f472b6',
    image: '/images/design/real/claymorphism-1.webp',
    images: [
          {
                "src": "/images/design/real/claymorphism-1.webp",
                "caption": "Travel app - 3D Claymorphism style by Kim Phuong on Dribbble"
          },
          {
                "src": "/images/design/real/claymorphism-2.webp",
                "caption": "Claymorphism 3D by tiara widya kusuma | Dribbble"
          },
          {
                "src": "/images/design/real/claymorphism-3.jpg",
                "caption": "Claymorphism designs, themes, templates and downloadable graphic ..."
          },
          {
                "src": "/images/design/real/claymorphism-4.webp",
                "caption": "Claymorphism designs, themes, templates and downloadable graphic ..."
          },
          {
                "src": "/images/design/real/claymorphism-5.webp",
                "caption": "Claymorphism UI Trend Shaping Modern Web Design"
          },
          {
                "src": "/images/design/real/claymorphism-6.webp",
                "caption": "Claymorphism UI Design - Onboarding by Farhanma on Dribbble"
          },
          {
                "src": "/images/design/real/claymorphism-7.webp",
                "caption": "Claymorphism Design – Xu Hướng Thiết Kế Mềm Mại Đang Trở Lại Trong Kỷ ..."
          },
          {
                "src": "/images/design/real/claymorphism-8.webp",
                "caption": "Claymorphism designs, themes, templates and downloadable graphic ..."
          }
    ],
    summary:
      'Le Claymorphism donne aux boutons et cartes la rondeur accueillante de l’argile modelée à la main grâce à un jeu précis d’ombres internes claires et teintées.',
    principles: [
      'Rayons de bordure très généreux (28px à 40px) évoquant le moulage',
      'Double ombre interne (lumière en haut-gauche, teinte en bas-droite)',
      'Finitions mates et palettes pastel sans reflets agressifs',
      'Hiérarchie ludique idéale pour dédramatiser des parcours complexes',
    ],
    typography: 'Nunito / Fredoka / Plus Jakarta Sans / Bricolage Grotesque',
    cssSignature: `.clay-card {
  border-radius: 32px;
  box-shadow:
    16px 20px 36px rgba(244, 114, 182, 0.22),
    inset -8px -8px 16px rgba(244, 114, 182, 0.28),
    inset 8px 8px 16px rgba(255, 255, 255, 0.85);
}`,
    keywords: ['Argile Mate', 'Gonflé', 'Pastel', 'Double Ombre'],
    palette: [
      { name: 'Pêche Argile', hex: '#fda4af' },
      { name: 'Menthe Douce', hex: '#86efac' },
      { name: 'Lavande Poudre', hex: '#c4b5fd' },
      { name: 'Crème Mate', hex: '#fff7ed' },
    ],
    references: [
      {
        label: 'Hype4 Claymorphism Generator',
        url: 'https://hype4.academy/tools/claymorphism-generator',
        kind: 'tool',
        note: 'Générateur visuel d’ombres internes Claymorphism',
      },
    ],
    useCases: ['Apps éducatives', 'Onboarding ludique', 'Fintech grand public', 'Produits familiaux'],
  },
  {
    id: 'soft-3d',
    name: 'Soft 3D',
    englishName: 'Interactive Pastel 3D Scenes (Spline)',
    tagline: 'Objets 3D doux interactifs, éclairage studio diffus et rebonds physiques',
    era: '2021 → Spline & Rive',
    category: 'spatial-3d',
    categoryLabel: 'Spatial, Verre & 3D',
    aspect: 'square',
    accentColor: '#6366f1',
    image: '/images/design/real/soft-3d-1.jpg',
    images: [
          {
                "src": "/images/design/real/soft-3d-1.jpg",
                "caption": "Web Design: Spline 3D Shape Effect Brings Depth to Flat Design"
          },
          {
                "src": "/images/design/real/soft-3d-2.png",
                "caption": "Spline - Easily create beautiful 3d models from our example library"
          },
          {
                "src": "/images/design/real/soft-3d-3.png",
                "caption": "3D Site with Spline | Figma"
          },
          {
                "src": "/images/design/real/soft-3d-4.jpg",
                "caption": "SPLINE 3D web app - test on Behance"
          },
          {
                "src": "/images/design/real/soft-3d-5.jpg",
                "caption": "UI Kits That | 3d product design interface, Pastal gradient 3d, Ui ux ..."
          },
          {
                "src": "/images/design/real/soft-3d-6.webp",
                "caption": "3D Web Environment with Spline by Duy Vu on Dribbble"
          },
          {
                "src": "/images/design/real/soft-3d-7.png",
                "caption": "Spline - Design tool for 3D web experiences"
          },
          {
                "src": "/images/design/real/soft-3d-8.jpg",
                "caption": "Pastel 3D UI with buttons and sliders in a whimsical scene | Premium AI ..."
          }
    ],
    summary:
      'Popularisé par Spline, Pitch et les studios de motion design, le Soft 3D intègre de véritables objets 3D mats et arrondis qui flottent, pivotent au survol et rendent une landing page immédiatement mémorable.',
    principles: [
      'Éclairage global doux (ambient occlusion) sans ombres dures',
      'Formes primitives adoucies (biseaux larges, sphères, capsules)',
      'Micro-physique réactive au curseur ou au défilement',
      'Fonds dégradés pastel mettant en valeur le volume des objets',
    ],
    typography: 'Plus Jakarta Sans / Satoshi / Outfit / Inter',
    cssSignature: `.soft3d-stage {
  background: linear-gradient(135deg, #ede9fe, #dbeafe);
  filter: drop-shadow(0 24px 36px rgba(67, 56, 202, 0.2));
}`,
    keywords: ['Spline', '3D Pastel', 'Studio Light', 'Interactif'],
    palette: [
      { name: 'Indigo Doux', hex: '#6366f1' },
      { name: 'Rose Bonbon', hex: '#ec4899' },
      { name: 'Mandarine', hex: '#f97316' },
      { name: 'Lavande Clair', hex: '#ede9fe' },
    ],
    references: [
      {
        label: 'Spline 3D',
        url: 'https://spline.design',
        kind: 'tool',
        note: 'Outil web 3D de référence pour créer et exporter des scènes Soft 3D',
      },
      {
        label: 'Rive',
        url: 'https://rive.app',
        kind: 'tool',
        note: 'Moteur d’animations vectorielles et 2.5D interactives temps réel',
      },
    ],
    useCases: ['Startups créatives', 'Apps IA grand public', 'Pages d’accueil SaaS', 'Présentation de fonctionnalités'],
  },
  {
    id: 'ascii-art',
    name: 'ASCII Art',
    englishName: 'Character-Grid Generative Art',
    tagline: 'Dessins, reliefs et shaders temps réel convertis en glyphes de luminance',
    era: '1970s → Creative Coding 2025',
    category: 'brutalist-tech',
    categoryLabel: 'Brutalisme & Tech',
    aspect: 'landscape',
    accentColor: '#10b981',
    image: '/images/design/real/ascii-art-1.jpg',
    images: [
          {
                "src": "/images/design/real/ascii-art-1.jpg",
                "caption": "ASCII Typography and Grayscale Shader | After Effects Tutorial | After ..."
          },
          {
                "src": "/images/design/real/ascii-art-2.jpg",
                "caption": "Pin by sakanakids on font | Texture graphic design, Ascii art, Graphic ..."
          },
          {
                "src": "/images/design/real/ascii-art-3.jpg",
                "caption": "Pin van Chiara Valenti op ASCII ART | Typografie posters, Teksten ..."
          },
          {
                "src": "/images/design/real/ascii-art-4.jpg",
                "caption": "Easy ASCII Shader | Fab"
          },
          {
                "src": "/images/design/real/ascii-art-5.png",
                "caption": "Whatever Ascii Art , What’s the best way to type ¯\\_ _/¯ – UMRQGO"
          },
          {
                "src": "/images/design/real/ascii-art-6.jpg",
                "caption": "Ascii Art Repository by jermaine ware blog"
          },
          {
                "src": "/images/design/real/ascii-art-7.jpg",
                "caption": "Let's Dive into the Digital World: \"R\" in Ascii Shader Mode | Motion ..."
          },
          {
                "src": "/images/design/real/ascii-art-8.jpg",
                "caption": "ASCII Art Creator | Premium & Free PSD Mockup Store"
          }
    ],
    summary:
      'L’ASCII Art convertit des images, vidéos ou champs mathématiques en grilles de caractères ordonnés par densité optique ( .:-=+*#%@), créant des animations hypnotiques d’une légèreté extrême.',
    principles: [
      'Rampes de densité de caractères traduisant la lumière en texte',
      'Grille à chasse fixe rigoureuse (line-height ≈ 1.1)',
      'Effets phosphore subtils (text-shadow) sur fond noir CRT',
      'Animations 60fps calculées sur canvas ou directement en DOM texte',
    ],
    typography: 'JetBrains Mono / IBM Plex Mono / Departure Mono / VT323',
    cssSignature: `.ascii-canvas {
  font-family: 'JetBrains Mono', monospace;
  white-space: pre;
  line-height: 1.08;
  text-shadow: 0 0 10px rgba(16, 185, 129, 0.45);
}`,
    keywords: ['Glyphes', 'Luminance', 'Phosphore', 'Shader Texte'],
    palette: [
      { name: 'CRT Noir', hex: '#040806' },
      { name: 'Phosphore Vert', hex: '#10b981' },
      { name: 'Émeraude Clair', hex: '#34d399' },
      { name: 'Ambre Accent', hex: '#f59e0b' },
    ],
    references: [
      {
        label: 'Play.ertdfgcvb.xyz',
        url: 'https://play.ertdfgcvb.xyz',
        kind: 'site',
        note: 'Expériences spectaculaires de shaders temps réel en caractères ASCII',
      },
    ],
    useCases: ['Portfolios creative coding', 'Studios IA', 'Pages 404 cultes', 'Projets open-source'],
  },
  {
    id: 'terminal-tui',
    name: 'Terminal / TUI',
    englishName: 'Text User Interface',
    tagline: 'Interfaces clavier en cadres Unicode box-drawing et haute densité technique',
    era: '1980s Unix → Charm & DevTools',
    category: 'brutalist-tech',
    categoryLabel: 'Brutalisme & Tech',
    aspect: 'landscape',
    accentColor: '#22c55e',
    image: '/images/design/real/terminal-tui-1.jpg',
    images: [
          {
                "src": "/images/design/real/terminal-tui-1.jpg",
                "caption": "Free Retro Terminal Interface Image - Retro, Vintage, Terminal ..."
          },
          {
                "src": "/images/design/real/terminal-tui-2.png",
                "caption": "Terminal User Interface | Code Trip"
          },
          {
                "src": "/images/design/real/terminal-tui-3.webp",
                "caption": "Terminal-Inspired CSS Library for Retro Web UI - WebTUI | CSS Script"
          },
          {
                "src": "/images/design/real/terminal-tui-4.jpg",
                "caption": "Free Retro Terminal Interface Image - Retro, Vintage, Terminal ..."
          },
          {
                "src": "/images/design/real/terminal-tui-5.webp",
                "caption": "TUI Frameworks & Libraries | Awesome TUI"
          },
          {
                "src": "/images/design/real/terminal-tui-6.webp",
                "caption": "S-TUI: Beautifully Monitor CPU Utilization in Linux Terminal"
          },
          {
                "src": "/images/design/real/terminal-tui-7.png",
                "caption": "RetroTerminal — Component for Framer"
          },
          {
                "src": "/images/design/real/terminal-tui-8.jpg",
                "caption": "45 Terminal UI designs ideas | ui design, interface design, design"
          }
    ],
    summary:
      'Des utilitaires Unix classiques aux interfaces modernes de Charm.sh, le TUI (Text User Interface) structure des applications complètes à l’aide de cadres Unicode, raccourcis clavier et jauges en blocs.',
    principles: [
      'Cadres construits en box-drawing (┌─┐, ├─┤, └─┘) et séparateurs nets',
      'Navigation 100% clavier (Vim bindings, Tab, barre de statut inférieure)',
      'Barres de progression en caractères pleins/vides (███░░░)',
      'Zéro surcharge visuelle : l’information utile occupe 100% de l’écran',
    ],
    typography: 'Berkeley Mono / JetBrains Mono / Fira Code / Cascadia Mono',
    cssSignature: `.tui-window {
  font-family: 'JetBrains Mono', monospace;
  background: #090b10;
  border: 1px solid rgba(34, 197, 94, 0.55);
}`,
    keywords: ['CLI', 'Box-Drawing', 'Vim', 'Clavier', 'DevTools'],
    palette: [
      { name: 'Fond Console', hex: '#090b10' },
      { name: 'Vert Terminal', hex: '#22c55e' },
      { name: 'Cyan Commande', hex: '#38bdf8' },
      { name: 'Jaune Prompt', hex: '#facc15' },
    ],
    references: [
      {
        label: 'Charm.sh',
        url: 'https://charm.sh',
        kind: 'site',
        note: 'L’esthétique des interfaces terminal élevée au rang d’art',
      },
      {
        label: 'US Graphics (Berkeley Mono)',
        url: 'https://usgraphics.com',
        kind: 'site',
        note: 'Design industriel appliqué aux polices et interfaces techniques',
      },
    ],
    useCases: ['Outils développeurs', 'Dashboards serveur', 'Documentations CLI', 'Blogs tech'],
  },
  {
    id: 'bauhaus-digital',
    name: 'Bauhaus Digital',
    englishName: 'Weimar Primary Geometry',
    tagline: 'Cercles, triangles, triade primaire rouge-jaune-bleu et grille fonctionnelle',
    era: '1919 Weimar → Web Moderne',
    category: 'art-movements',
    categoryLabel: 'Mouvements Graphiques',
    aspect: 'portrait',
    accentColor: '#dc2626',
    image: '/images/design/real/bauhaus-digital-1.webp',
    images: [
          {
                "src": "/images/design/real/bauhaus-digital-1.webp",
                "caption": "Bauhaus Fourfold Circle Wall Art Print, Geometric Poster, Primary Color ..."
          },
          {
                "src": "/images/design/real/bauhaus-digital-2.webp",
                "caption": "Bauhaus Fourfold Circle Wall Art Print, Geometric Poster, Primary Color ..."
          },
          {
                "src": "/images/design/real/bauhaus-digital-3.webp",
                "caption": "Bauhaus Opposing Arcs Circle Wall Art Print, Geometric Poster, Primary ..."
          },
          {
                "src": "/images/design/real/bauhaus-digital-4.webp",
                "caption": "Bauhaus Split Circles Circle Wall Art Print, Geometric Poster, Primary ..."
          },
          {
                "src": "/images/design/real/bauhaus-digital-5.webp",
                "caption": "Bauhaus Fourfold Circle Wall Art Print, Geometric Poster, Primary Color ..."
          },
          {
                "src": "/images/design/real/bauhaus-digital-6.webp",
                "caption": "Bauhaus Opposing Arcs Circle Wall Art Print, Geometric Poster, Primary ..."
          },
          {
                "src": "/images/design/real/bauhaus-digital-7.webp",
                "caption": "Bauhaus Opposing Arcs Circle Wall Art Print, Geometric Poster, Primary ..."
          },
          {
                "src": "/images/design/real/bauhaus-digital-8.webp",
                "caption": "Bauhaus Primary Color Geometry 3 Piece Wall Art Abstract Print - Etsy"
          }
    ],
    summary:
      'Transposition numérique de l’école du Bauhaus (Kandinsky, Moholy-Nagy, Herbert Bayer) : formes élémentaires pures, triade primaire franche et union absolue entre art graphique et utilité.',
    principles: [
      'Formes géométriques élémentaires (cercle, carré, triangle) comme blocs de layout',
      'Palette primaire stricte : rouge vermillon, bleu cobalt, jaune ocre et noir',
      'Typographies géométriques sans-serif inspirées de Futura',
      'Grilles cloisonnées par des traits noirs nets sur papier crème',
    ],
    typography: 'Futura / Jost / Josefin Sans / Outfit',
    cssSignature: `.bauhaus-cell {
  border: 2px solid #141414;
  background: #f4efe4;
}`,
    keywords: ['Primaires', 'Weimar', 'Géométrie', 'Fonctionnalisme'],
    palette: [
      { name: 'Rouge Bauhaus', hex: '#dc2626' },
      { name: 'Bleu Cobalt', hex: '#1d4ed8' },
      { name: 'Jaune Ocre', hex: '#eab308' },
      { name: 'Papier Crème', hex: '#f4efe4' },
    ],
    references: [
      {
        label: 'Bauhaus-Archiv Berlin',
        url: 'https://www.bauhaus.de',
        kind: 'archive',
        note: 'Archives officielles et histoire visuelle du mouvement Bauhaus',
      },
      {
        label: 'Bauhaus Everywhere (Google Arts)',
        url: 'https://artsandculture.google.com/project/bauhaus-everywhere',
        kind: 'archive',
        note: 'Exploration interactive des affiches et typographies du Bauhaus',
      },
    ],
    useCases: ['Écoles de design', 'Musées', 'Architecture', 'Outils créatifs'],
  },
  {
    id: 'skeuomorphism',
    name: 'Skeuomorphisme',
    englishName: 'Realistic Material & Tactile UI',
    tagline: 'Cuir surpiqué, papier ligné, métal brossé et métaphores d’objets réels',
    era: '2007 — 2013 · Retour Tactile',
    category: 'pop-nostalgia',
    categoryLabel: 'Pop & Nostalgie',
    aspect: 'landscape',
    accentColor: '#b45309',
    image: '/images/design/real/skeuomorphism-1.jpg',
    images: [
          {
                "src": "/images/design/real/skeuomorphism-1.jpg",
                "caption": "The Future of UI/UX Design - Stefan StefSki Stojanovski"
          },
          {
                "src": "/images/design/real/skeuomorphism-2.webp",
                "caption": "A complete guide to skeuomorphic design · Sketch Blog"
          },
          {
                "src": "/images/design/real/skeuomorphism-3.jpg",
                "caption": "What Apple learned from skeuomorphism and why it still matters ..."
          },
          {
                "src": "/images/design/real/skeuomorphism-4.png",
                "caption": "Skeuomorphic Design: A Complete Guide & 20 Best Examples"
          },
          {
                "src": "/images/design/real/skeuomorphism-5.webp",
                "caption": "Skeuomorph Ui Kit (Sketch & Figma) by Harpen Design on Dribbble"
          },
          {
                "src": "/images/design/real/skeuomorphism-6.jpg",
                "caption": "It's time for Skeuomorphism to return to iOS | TechRadar"
          },
          {
                "src": "/images/design/real/skeuomorphism-7.jpg",
                "caption": "The end of skeuomorphism: how iOS 7 changed UI design"
          },
          {
                "src": "/images/design/real/skeuomorphism-8.webp",
                "caption": "Design skeuomorphism ui skeuomorphic ui realistic ui design app ui ..."
          }
    ],
    summary:
      'Immense marqueur des débuts de l’iPhone et de macOS classique, le Skeuomorphisme reproduit fidèlement les matières physiques (cuir, bois, verre, acier brossé) pour rendre chaque interaction immédiatement intuitive.',
    principles: [
      'Textures riches imitant des matériaux tangibles (cuir, papier, feutrine, métal)',
      'Ombres portées réalistes, biseaux lumineux et surpiqûres',
      'Métaphores directes du monde physique (carnets, cadrans, interrupteurs)',
      'Sensation chaleureuse de savoir-faire artisanal face au tout-plat',
    ],
    typography: 'Helvetica Neue / Georgia / Marker Felt / Baskerville',
    cssSignature: `.skeuo-metal {
  background: linear-gradient(145deg, #f8fafc, #94a3b8 50%, #475569);
  box-shadow: 0 8px 18px rgba(0,0,0,0.4), inset 0 1px 1px #fff;
}`,
    keywords: ['Cuir & Métal', 'iOS Classique', 'Textures', 'Physique'],
    palette: [
      { name: 'Cuir Patiné', hex: '#5c3a21' },
      { name: 'Papier Ivoire', hex: '#fdf8ec' },
      { name: 'Acier Brossé', hex: '#94a3b8' },
      { name: 'Laiton Aiguille', hex: '#f59e0b' },
    ],
    references: [
      {
        label: 'Skeuomorphism — Interaction Design Foundation',
        url: 'https://www.interaction-design.org/literature/topics/skeuomorphism',
        kind: 'article',
        note: 'Analyse historique et ergonomique du skeuomorphisme',
      },
    ],
    useCases: ['Plugins audio (VST)', 'Apps de prise de notes', 'Simulateurs', 'Jeux de plateau'],
  },
  {
    id: 'industrial-braun',
    name: 'Design Industriel (Braun)',
    englishName: 'Dieter Rams & Teenage Engineering UI',
    tagline: 'Aluminium anodisé, potentiomètres colorés et fonctionnalisme honnête',
    era: '1960s Braun → Teenage Engineering',
    category: 'spatial-3d',
    categoryLabel: 'Spatial, Verre & 3D',
    aspect: 'landscape',
    accentColor: '#f97316',
    image: '/images/design/real/industrial-braun-1.jpg',
    images: [
          {
                "src": "/images/design/real/industrial-braun-1.jpg",
                "caption": "Dieter Rams | Дизайнер мебели, Промисловий дизайн, Электронные гаджеты"
          },
          {
                "src": "/images/design/real/industrial-braun-2.webp",
                "caption": "Braun x Dieter Rams - Product illustrations :: Behance"
          },
          {
                "src": "/images/design/real/industrial-braun-3.jpg",
                "caption": "Celebrating classic Braun designs and the man behind them, Dieter Rams ..."
          },
          {
                "src": "/images/design/real/industrial-braun-4.png",
                "caption": "Braun Braun Dieter Rams, Dieter Rams Design, Vintage Objects, Ui ..."
          },
          {
                "src": "/images/design/real/industrial-braun-5.jpg",
                "caption": "Modern Industrial Design Trends for Your Home | Braun design, Dieter ..."
          },
          {
                "src": "/images/design/real/industrial-braun-6.jpg",
                "caption": "Braun – Dieter Rams | Braun design, Dieter rams design, Dieter rams"
          },
          {
                "src": "/images/design/real/industrial-braun-7.webp",
                "caption": "Dieter Rams UI UX Design Poster Braun Graphic Design Thinking - Etsy ..."
          },
          {
                "src": "/images/design/real/industrial-braun-8.jpg",
                "caption": "Braun UI Design: Instruments and Tools Collection"
          }
    ],
    summary:
      'Héritier des 10 principes de Dieter Rams et réinventé par Teenage Engineering, ce style transpose la précision des synthétiseurs et radios Braun sur le web : grilles de haut-parleurs, boutons mécaniques et LED orange.',
    principles: [
      'Surfaces mates aluminium microbillé ou plastique ABS gris clair',
      'Code couleur fonctionnel ultra-sobre (orange signal, bleu, vert, noir)',
      'Contrôles rotatifs et touches en relief à course courte',
      'Sérigraphie typographique millimétrée et écrans OLED encastrés',
    ],
    typography: 'Univers / Helvetica Neue / IBM Plex Sans / JetBrains Mono',
    cssSignature: `.braun-key {
  background: linear-gradient(180deg, #f2f1ec, #d4d4d0);
  border: 1px solid #b5b5b0;
  box-shadow: 0 3px 0 #9a9a94, inset 0 1px 0 #fff;
}`,
    keywords: ['Dieter Rams', 'Teenage Engineering', 'OP-1', 'Aluminium'],
    palette: [
      { name: 'Aluminium Mat', hex: '#d6d6d2' },
      { name: 'Orange Braun', hex: '#f97316' },
      { name: 'Graphite Boîtier', hex: '#1f2124' },
      { name: 'OLED Menthe', hex: '#34d399' },
    ],
    references: [
      {
        label: 'Teenage Engineering',
        url: 'https://teenage.engineering',
        kind: 'site',
        note: 'Sommet mondial du design industriel transposé en web et hardware',
      },
      {
        label: 'Vitsoe — 10 Principles of Good Design',
        url: 'https://www.vitsoe.com/gb/about/good-design',
        kind: 'article',
        note: 'Les 10 principes intemporels de Dieter Rams',
      },
    ],
    useCases: ['Apps audio & synthés', 'Produits hardware', 'IoT', 'Outils créatifs'],
  },
  {
    id: 'retro-os',
    name: 'Retro OS',
    englishName: 'Classic Desktop Metaphor (System 7 / Win95)',
    tagline: 'Fenêtres biseautées 1px, barres de titre rayées et bureaux interactifs',
    era: '1984 — 1998 · Revival Web',
    category: 'pop-nostalgia',
    categoryLabel: 'Pop & Nostalgie',
    aspect: 'square',
    accentColor: '#ec4899',
    image: '/images/design/real/retro-os-1.jpg',
    images: [
          {
                "src": "/images/design/real/retro-os-1.jpg",
                "caption": "Poolsuite ☼ | Windows 95 ui design, Vhs player interface screen, Retro ..."
          },
          {
                "src": "/images/design/real/retro-os-2.jpg",
                "caption": "I didn’t expect a retro radio app to be this cool (or this addictive)"
          },
          {
                "src": "/images/design/real/retro-os-3.jpg",
                "caption": "Poolsuite FM Plays Summery Jams in a Retro-Style Music App - OS X Daily"
          },
          {
                "src": "/images/design/real/retro-os-4.png",
                "caption": "How to make your E-Commerce Website stand out | SQLI"
          },
          {
                "src": "/images/design/real/retro-os-5.png",
                "caption": "Poolsuite : La nostalgie des années 80 🌞"
          },
          {
                "src": "/images/design/real/retro-os-6.png",
                "caption": "Play With These Retro Mac OS Versions in Your Browser | Lifehacker"
          },
          {
                "src": "/images/design/real/retro-os-7.png",
                "caption": "Windows 95 Retro UI Kit (Bootstrap 4) | Bypeople"
          },
          {
                "src": "/images/design/real/retro-os-8.jpg",
                "caption": "Mac OS 9 XServer | Computer history, Graphic design layouts, Computer diy"
          }
    ],
    summary:
      'Popularisé par Poolsuite FM et Windows93, le Retro OS transforme un site en système d’exploitation miniature avec fenêtres draggables, menus déroulants rétro et biseaux 3D 1px.',
    principles: [
      'Fenêtres superposables avec barres de titre rayées ou bleu marine',
      'Biseaux 3D classiques par bordures claires/foncées sans flou',
      'Barre de menu fixe en haut ou barre des tâches en bas',
      'Détournement ludique des boîtes de dialogue système',
    ],
    typography: 'Chicago / MS Sans Serif / VT323 / Silkscreen',
    cssSignature: `.win95-panel {
  background: #c0c0c0;
  border-top: 2px solid #fff;
  border-left: 2px solid #fff;
  border-right: 2px solid #404040;
  border-bottom: 2px solid #404040;
}`,
    keywords: ['System 7', 'Win95', 'Poolsuite', 'Fenêtres'],
    palette: [
      { name: 'Gris Bureau', hex: '#c0c0c0' },
      { name: 'Bleu Barre', hex: '#000080' },
      { name: 'Rose Poolsuite', hex: '#ec4899' },
      { name: 'Teal 95', hex: '#008080' },
    ],
    references: [
      {
        label: 'Poolsuite FM',
        url: 'https://poolsuite.net',
        kind: 'site',
        note: 'L’exemple culte d’un bureau rétro solaire et ultra-léché',
      },
      {
        label: '98.css',
        url: 'https://jdan.github.io/98.css/',
        kind: 'tool',
        note: 'Feuille CSS fidèle au pixel près pour bâtir des interfaces Windows 98',
      },
      {
        label: 'System.css',
        url: 'https://sakofchit.github.io/system.css/',
        kind: 'tool',
        note: 'Bibliothèque CSS dédiée au style Macintosh System 6/7',
      },
    ],
    useCases: ['Portfolios mémorables', 'Webradios', 'Campagnes virales', 'Jeux narratifs'],
  },
  {
    id: 'pixel-art',
    name: 'Pixel Art',
    englishName: '8-Bit & 16-Bit Sprite Aesthetic',
    tagline: 'Grilles de pixels strictes, palettes arcade et nostalgie consoles 8/16-bit',
    era: '1980s Arcade → Indie Web',
    category: 'pop-nostalgia',
    categoryLabel: 'Pop & Nostalgie',
    aspect: 'square',
    accentColor: '#4ade80',
    image: '/images/design/real/pixel-art-1.png',
    images: [
          {
                "src": "/images/design/real/pixel-art-1.png",
                "caption": "Retro Game Ui Pixel Design Projects :: Photos, videos, logos ..."
          },
          {
                "src": "/images/design/real/pixel-art-2.jpg",
                "caption": "Premium Photo | UI modern template set of 8 bit game frame arrow and ..."
          },
          {
                "src": "/images/design/real/pixel-art-3.png",
                "caption": "Retro Game Ui Pixel Design Projects :: Photos, videos, logos ..."
          },
          {
                "src": "/images/design/real/pixel-art-4.png",
                "caption": "Retro Game Ui Pixel Design Projects :: Photos, videos, logos ..."
          },
          {
                "src": "/images/design/real/pixel-art-5.jpg",
                "caption": "47,000+ 8 Bit Game Pictures"
          },
          {
                "src": "/images/design/real/pixel-art-6.jpg",
                "caption": "Retro Game Ui Pixel Design Projects :: Photos, videos, logos ..."
          },
          {
                "src": "/images/design/real/pixel-art-7.jpg",
                "caption": "Ilustración de Stock Retro Pixel Game UI Design Featuring 8-Bit ..."
          },
          {
                "src": "/images/design/real/pixel-art-8.jpg",
                "caption": "Pixel arcade game interface elements with icons. Pixel Art Planets, Ufo ..."
          }
    ],
    summary:
      'Hérité de la NES, de la SNES et des bornes d’arcade, le Pixel Art place chaque carré de couleur à la main sur une grille rigide, avec bordures crénelées, polices bitmap et palettes chaleureuses.',
    principles: [
      'Rendu net sans lissage (image-rendering: pixelated; shape-rendering: crispEdges)',
      'Bordures en escalier simulant les coins arrondis en 8-bit',
      'Palettes restreintes de 16 à 32 couleurs harmonisées (ex: PICO-8, Lospec)',
      'Sprites animés légers et micro-sons chiptune optionnels',
    ],
    typography: 'Press Start 2P / Silkscreen / Pixelify Sans / VT323',
    cssSignature: `.pixel-box {
  image-rendering: pixelated;
  box-shadow: 0 -4px 0 #fff, 0 4px 0 #fff, -4px 0 0 #fff, 4px 0 0 #fff;
}`,
    keywords: ['8-Bit', 'Sprites', 'Arcade', 'PICO-8', 'Bitmap'],
    palette: [
      { name: 'Nuit 8-Bit', hex: '#1e1b4b' },
      { name: 'Soleil Arcade', hex: '#fde047' },
      { name: 'Rose Pixel', hex: '#ec4899' },
      { name: 'Vert HUD', hex: '#4ade80' },
    ],
    references: [
      {
        label: 'NES.css',
        url: 'https://nostalgic-css.github.io/NES.css/',
        kind: 'tool',
        note: 'Framework CSS complet pour créer des interfaces 8-bit NES',
      },
      {
        label: 'Lospec Palette List',
        url: 'https://lospec.com/palette-list',
        kind: 'tool',
        note: 'La plus grande bibliothèque de palettes pixel-art au monde',
      },
    ],
    useCases: ['Jeux indépendants', 'Portfolios ludiques', 'Événements gaming', 'Projets créatifs'],
  },
  {
    id: 'webgl-interactive',
    name: 'WebGL Interactif',
    englishName: 'Real-Time 3D Browser Experiences',
    tagline: 'Scènes Three.js temps réel, caméras chorégraphiées et physique du curseur',
    era: '2016 → WebGPU',
    category: 'experimental-motion',
    categoryLabel: 'Expérimental & Motion',
    aspect: 'landscape',
    accentColor: '#6366f1',
    image: '/images/design/real/webgl-interactive-1.webp',
    images: [
          {
                "src": "/images/design/real/webgl-interactive-1.webp",
                "caption": "Interactive 3d website and configurator using three js and webgl | Upwork"
          },
          {
                "src": "/images/design/real/webgl-interactive-2.webp",
                "caption": "Créer un site web interactif 3d threejs webgl gsap configurateur 3d webflow"
          },
          {
                "src": "/images/design/real/webgl-interactive-3.jpg",
                "caption": "Interactive 3d website 3d product configurator with webgl, threejs ..."
          },
          {
                "src": "/images/design/real/webgl-interactive-4.webp",
                "caption": "Criar um site interativo 3d profissional usando threejs e webgl"
          },
          {
                "src": "/images/design/real/webgl-interactive-5.webp",
                "caption": "Construir site interativo 3d usando threejs webgl gsap e spline 3d"
          },
          {
                "src": "/images/design/real/webgl-interactive-6.webp",
                "caption": "Create an immersive and interactive 3d landing page with threejs and ..."
          },
          {
                "src": "/images/design/real/webgl-interactive-7.webp",
                "caption": "Crear sitio web interactivo en 3d usando threejs webgl y gsap scroll ..."
          },
          {
                "src": "/images/design/real/webgl-interactive-8.webp",
                "caption": "Make interactive 3d website with three js, webgl, r3f, gsap, react ..."
          }
    ],
    summary:
      'Le WebGL Interactif transforme le navigateur en scène 3D navigable à 60 images par seconde : produits manipulables à 360°, mondes explorables et transitions fluides pilotées par Three.js ou React Three Fiber.',
    principles: [
      'Canvas WebGL plein écran fusionné avec une surcouche HTML accessible',
      'Caméra synchronisée au défilement ou contrôlée par raycasting du curseur',
      'Optimisation rigoureuse des géométries (glTF / Draco) pour tenir 60fps',
      'Interaction directe avec des objets 3D physiques',
    ],
    typography: 'Space Grotesk / Aeonik / Syne / Inter',
    cssSignature: `canvas.three-stage {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
}`,
    keywords: ['Three.js', 'Raycasting', '3D Temps Réel', '60fps'],
    palette: [
      { name: 'Vide 3D', hex: '#05060b' },
      { name: 'Indigo Mesh', hex: '#6366f1' },
      { name: 'Cyan Rayon', hex: '#22d3ee' },
      { name: 'Blanc Fil', hex: '#e0e7ff' },
    ],
    references: [
      {
        label: 'Three.js Examples',
        url: 'https://threejs.org/examples/',
        kind: 'tool',
        note: 'Centaines de démonstrations officielles WebGL / WebGPU',
      },
      {
        label: 'Bruno Simon',
        url: 'https://bruno-simon.com',
        kind: 'site',
        note: 'Portfolio légendaire pilotable en 3D physique dans le navigateur',
      },
    ],
    useCases: ['Configurateurs produits', 'Lancements automobiles/tech', 'Studios créatifs', 'Musées 3D'],
  },
  {
    id: 'generative-shaders',
    name: 'Shaders Génératifs',
    englishName: 'GLSL Fragment & Fluid Art',
    tagline: 'Mathématiques GPU, fluides irisés, caustiques et surfaces organiques vivantes',
    era: '2018 → Avant-Garde GPU',
    category: 'experimental-motion',
    categoryLabel: 'Expérimental & Motion',
    aspect: 'portrait',
    accentColor: '#22d3ee',
    image: '/images/design/real/generative-shaders-1.jpg',
    images: [
          {
                "src": "/images/design/real/generative-shaders-1.jpg",
                "caption": "Premium Photo | Abstract iridescent fluid metallic liquid shine ..."
          },
          {
                "src": "/images/design/real/generative-shaders-2.jpg",
                "caption": "Premium Photo | Abstract iridescent fluid metallic liquid shine ..."
          },
          {
                "src": "/images/design/real/generative-shaders-3.jpg",
                "caption": "Premium Photo | Abstract iridescent fluid metallic liquid shine ..."
          },
          {
                "src": "/images/design/real/generative-shaders-4.jpg",
                "caption": "Premium Photo | Iridescent fluid metallic liquid shine background ..."
          },
          {
                "src": "/images/design/real/generative-shaders-5.jpg",
                "caption": "Iridescent GLSL MAT | Derivative"
          },
          {
                "src": "/images/design/real/generative-shaders-6.jpg",
                "caption": "Premium Photo | Abstract iridescent fluid metallic liquid shine ..."
          },
          {
                "src": "/images/design/real/generative-shaders-7.jpg",
                "caption": "Abstract liquid iridescent oil slick (Generative AI) Stock Illustration ..."
          },
          {
                "src": "/images/design/real/generative-shaders-8.jpg",
                "caption": "Premium Photo | Iridescent fluid metallic liquid shine background ..."
          }
    ],
    summary:
      'Écrits directement en GLSL ou WGSL sur la carte graphique, les Shaders Génératifs calculent chaque pixel en parallèle pour produire des fluides de mercure, des ondes chromatiques et des textures vivantes infinies.',
    principles: [
      'Fonctions de bruit (Perlin, Simplex, Voronoi) animées par le temps u_time',
      'Dispersion chromatique et caustiques calculées en fragment shader',
      'Réaction fluide aux vecteurs vitesse de la souris (fluid simulation)',
      'Esthétique organique impossible à reproduire en vidéo compressée',
    ],
    typography: 'PP Neue Machina / JetBrains Mono / Syne',
    cssSignature: `// Fragment Shader Uniforms
uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;`,
    keywords: ['GLSL', 'WGSL', 'Caustiques', 'Simplex Noise', 'Fluides'],
    palette: [
      { name: 'Vide Shader', hex: '#030307' },
      { name: 'Cyan Caustique', hex: '#22d3ee' },
      { name: 'Violet Prisme', hex: '#a855f7' },
      { name: 'Or Dispersion', hex: '#f59e0b' },
    ],
    references: [
      {
        label: 'Shadertoy',
        url: 'https://www.shadertoy.com',
        kind: 'tool',
        note: 'La plateforme mondiale de référence pour explorer et écrire du GLSL',
      },
      {
        label: 'The Book of Shaders',
        url: 'https://thebookofshaders.com',
        kind: 'article',
        note: 'Guide interactif culte pour maîtriser les fragment shaders',
      },
      {
        label: 'Lusion',
        url: 'https://lusion.co',
        kind: 'site',
        note: 'Studio maître des simulations fluides et shaders temps réel',
      },
    ],
    useCases: ['Fonds vivants haut de gamme', 'Expériences musicales', 'Art génératif', 'Studios VFX'],
  },
  {
    id: 'scrapbook-digital',
    name: 'Scrapbook Digital',
    englishName: 'Tactile Polaroid & Zine Journal',
    tagline: 'Polaroids inclinés, masking tape, papier kraft et notes manuscrites',
    era: '2022 → Réaction Humaine',
    category: 'retro-print',
    categoryLabel: 'Tramage & Print',
    aspect: 'portrait',
    accentColor: '#e11d48',
    image: '/images/design/real/scrapbook-digital-1.webp',
    images: [
          {
                "src": "/images/design/real/scrapbook-digital-1.webp",
                "caption": "Polaroid Photo Collage & Scrapbook Mockup Template - DesignerCandies"
          },
          {
                "src": "/images/design/real/scrapbook-digital-2.jpg",
                "caption": "Polaroid Photo Collage & Scrapbook Mockup Template, Scene Generators ft ..."
          },
          {
                "src": "/images/design/real/scrapbook-digital-3.jpg",
                "caption": "25+ Best Polaroid Templates (Frames, Film, Polaroid Effects & More ..."
          },
          {
                "src": "/images/design/real/scrapbook-digital-4.jpg",
                "caption": "Polaroid Photo Collage Template by BrandPacks | GraphicRiver"
          },
          {
                "src": "/images/design/real/scrapbook-digital-5.webp",
                "caption": "Scrapbook Photo Collage Template - DesignerCandies"
          },
          {
                "src": "/images/design/real/scrapbook-digital-6.webp",
                "caption": "Photo Collage Scrapbook Mockup Template - DesignerCandies"
          },
          {
                "src": "/images/design/real/scrapbook-digital-7.webp",
                "caption": "Scrapbook Photo Collage Mockup Template - DesignerCandies"
          },
          {
                "src": "/images/design/real/scrapbook-digital-8.webp",
                "caption": "Scrapbook Photo Collage Template Vol.3 - DesignerCandies"
          }
    ],
    summary:
      'En réaction aux interfaces froides et uniformes, le Scrapbook Digital remet le geste manuel au premier plan : photos scotchées au masking tape, rotations légères et carnets à petits carreaux.',
    principles: [
      'Rotations subtiles (-4deg à +5deg) brisant la géométrie rigide',
      'Éléments scannés : ruban adhésif translucide, timbres, polaroids',
      'Duo typographique manuscrit + sérife littéraire',
      'Fonds papier chaud (kraft, lin, cahier d’écolier)',
    ],
    typography: 'Caveat / Reenie Beanie / Instrument Serif / Courier Prime',
    cssSignature: `.polaroid {
  background: #fffdf8;
  padding: 12px 12px 34px;
  transform: rotate(-3.5deg);
  box-shadow: 0 12px 28px rgba(0,0,0,0.22);
}`,
    keywords: ['Polaroid', 'Masking Tape', 'Carnet', 'Manuscrit'],
    palette: [
      { name: 'Papier Kraft', hex: '#dfd0b5' },
      { name: 'Crème Cahier', hex: '#efe6d5' },
      { name: 'Feutre Carmin', hex: '#e11d48' },
      { name: 'Encre Stylo', hex: '#1c1917' },
    ],
    references: [
      {
        label: 'Cosmos — Scrapbook',
        url: 'https://www.cosmos.so',
        kind: 'archive',
        note: 'Moodboards riches en carnets, polaroids et direction artistique artisanale',
      },
    ],
    useCases: ['Portfolios personnels', 'Carnets de voyage', 'Marques lifestyle', 'Projets éditoriaux'],
  },
  {
    id: 'mixed-media-collage',
    name: 'Collage Mixed-Media',
    englishName: 'Editorial Cutout & Layered Media',
    tagline: 'Superposition de photos détourées, gravures, aplats vifs et formes découpées',
    era: 'Dada → Direction Artistique Web',
    category: 'art-movements',
    categoryLabel: 'Mouvements Graphiques',
    aspect: 'portrait',
    accentColor: '#f97316',
    image: '/images/design/real/mixed-media-collage-1.webp',
    images: [
          {
                "src": "/images/design/real/mixed-media-collage-1.webp",
                "caption": "Original Mixed Media Collage Art | Maximalist Surreal Eclectic Wall ..."
          },
          {
                "src": "/images/design/real/mixed-media-collage-2.jpg",
                "caption": "Trendy fashion design, Mixed Media Collages, Fashion Collage ..."
          },
          {
                "src": "/images/design/real/mixed-media-collage-3.jpg",
                "caption": "Beautiful Mixed Media Collages, Art Direction & Photography, Wallpaper ..."
          },
          {
                "src": "/images/design/real/mixed-media-collage-4.webp",
                "caption": "Poster Face Graphic Images | Free Photos, PNG Stickers, Wallpapers ..."
          },
          {
                "src": "/images/design/real/mixed-media-collage-5.png",
                "caption": "Dominic Fike Mixed Media, Collage Poster :: Behance"
          },
          {
                "src": "/images/design/real/mixed-media-collage-6.jpg",
                "caption": "Collage Mixed Media Poster at Willie Mirabal blog"
          },
          {
                "src": "/images/design/real/mixed-media-collage-7.jpg",
                "caption": "trendy fashion design, Mixed Media Collages #poster #background #design ..."
          },
          {
                "src": "/images/design/real/mixed-media-collage-8.webp",
                "caption": "Soft Modern Mixed Media Collages Midjourney Prompt | PromptBase"
          }
    ],
    summary:
      'Héritier du photomontage dadaïste et des magazines indépendants, le Mixed-Media croise photographie noir et blanc, découpages géométriques colorés et textures imprimées dans une même composition.',
    principles: [
      'Collision assumée de médiums : photo, gravure, vecteur brut et typographie',
      'Superpositions en profondeur créant un rythme cinématographique au scroll',
      'Palette contrastée mêlant monochrome documentaire et aplats primaires',
      'Narration visuelle dense et singulière',
    ],
    typography: 'Cormorant Garamond / Neue Haas Grotesk / Druk / Courier',
    cssSignature: `.collage-layer {
  clip-path: polygon(4% 0%, 100% 6%, 95% 100%, 0% 94%);
}`,
    keywords: ['Photomontage', 'Détourage', 'Dada', 'Éclectique'],
    palette: [
      { name: 'Charbon', hex: '#18181b' },
      { name: 'Orange Découpe', hex: '#f97316' },
      { name: 'Bleu Aplat', hex: '#1d4ed8' },
      { name: 'Ivoire Brut', hex: '#f5efe6' },
    ],
    references: [
      {
        label: 'It’s Nice That',
        url: 'https://www.itsnicethat.com',
        kind: 'site',
        note: 'Magazine de référence mettant à l’honneur le collage et le mixed-media',
      },
    ],
    useCases: ['Culture & médias', 'Mode éditoriale', 'Campagnes créatives', 'Studios graphiques'],
  },
  {
    id: 'japandi',
    name: 'Japandi',
    englishName: 'Japanese-Scandinavian Minimalism',
    tagline: 'Chaleur scandinave, sobriété japonaise, lin naturel et filets délicats',
    era: '2018 → Intemporel',
    category: 'editorial-minimal',
    categoryLabel: 'Éditorial & Grilles',
    aspect: 'landscape',
    accentColor: '#9c7e62',
    image: '/images/design/real/japandi-1.png',
    images: [
          {
                "src": "/images/design/real/japandi-1.png",
                "caption": "Japandi Design: Principles for Creating Harmonious Spaces - Quiet ..."
          },
          {
                "src": "/images/design/real/japandi-2.jpg",
                "caption": "Japandi Style Living Room: Blending Natural Elements | Japandi style ..."
          },
          {
                "src": "/images/design/real/japandi-3.png",
                "caption": "Japandi Interiors: Key Elements That Define This Unique Style - Quiet ..."
          },
          {
                "src": "/images/design/real/japandi-4.webp",
                "caption": "29 Japandi Interior Design Trends That Embrace Natural Simplicity ..."
          },
          {
                "src": "/images/design/real/japandi-5.jpg",
                "caption": "16 Japandi Interior Design Ideas: Embrace Minimalism, Sustainability ..."
          },
          {
                "src": "/images/design/real/japandi-6.jpg",
                "caption": "Japandi Interior Design: 10 Must-Know Styling Tips for Homes in ..."
          },
          {
                "src": "/images/design/real/japandi-7.jpg",
                "caption": "Japandi Design: Principles for Creating Harmonious Spaces - Quiet ..."
          },
          {
                "src": "/images/design/real/japandi-8.webp",
                "caption": "The quiet soul of Japandi design lives within these 3 handcrafted ..."
          }
    ],
    summary:
      'Alliance du confort fonctionnel nordique et de la retenue japonaise, le Japandi habille le web de teintes lin, pierre chaude et cèdre, portées par des grilles aérées et des transitions apaisées.',
    principles: [
      'Palettes minérales chaudes : lin, argile, chêne clair, encre douce',
      'Espaces négatifs généreux laissant chaque visuel respirer',
      'Filets horizontaux ultra-fins (1px) structurant la page sans lourdeur',
      'Transitions lentes et naturelles (cubic-bezier doux)',
    ],
    typography: 'Shippori Mincho / Satoshi / Cormorant / Inter',
    cssSignature: `.japandi-band {
  background: #f6f3ec;
  color: #1f1e1c;
  border-top: 1px solid rgba(31, 30, 28, 0.12);
}`,
    keywords: ['Lin & Pierre', 'Scandinave', 'Sérénité', 'Organique'],
    palette: [
      { name: 'Lin Naturel', hex: '#f6f3ec' },
      { name: 'Pierre Douce', hex: '#d6d0c4' },
      { name: 'Cèdre Chaud', hex: '#9c7e62' },
      { name: 'Encre Sumi', hex: '#1f1e1c' },
    ],
    references: [
      {
        label: 'Aesop',
        url: 'https://www.aesop.com',
        kind: 'site',
        note: 'Modèle mondial de calme typographique et de palettes minérales chaudes',
      },
      {
        label: 'Muji',
        url: 'https://www.muji.com',
        kind: 'site',
        note: 'Minimalisme fonctionnel japonais appliqué au commerce numérique',
      },
    ],
    useCases: ['Architecture d’intérieur', 'Hôtellerie', 'Bien-être', 'Mobilier & artisanat'],
  },
  {
    id: 'wabi-sabi',
    name: 'Wabi-Sabi (Ma)',
    englishName: 'Organic Imperfection & Negative Space',
    tagline: 'Beauté de l’imperfection, kintsugi doré et l’art du vide signifiant (Ma)',
    era: 'Philosophie Esthétique → Web',
    category: 'editorial-minimal',
    categoryLabel: 'Éditorial & Grilles',
    aspect: 'portrait',
    accentColor: '#d4a36a',
    image: '/images/design/real/wabi-sabi-1.jpg',
    images: [
          {
                "src": "/images/design/real/wabi-sabi-1.jpg",
                "caption": "Wabi - Sabi Landscape Editorial Magazine | Behance"
          },
          {
                "src": "/images/design/real/wabi-sabi-2.png",
                "caption": "Wabi Sabi Modern Ideas: Embracing Simplicity in Contemporary Design ..."
          },
          {
                "src": "/images/design/real/wabi-sabi-3.png",
                "caption": "Wabi Sabi Modern Ideas: Embracing Simplicity in Contemporary Design ..."
          },
          {
                "src": "/images/design/real/wabi-sabi-4.webp",
                "caption": "11 Ways to Master the Wabi-Sabi Aesthetic for a Soulful, Serene Home ..."
          },
          {
                "src": "/images/design/real/wabi-sabi-5.png",
                "caption": "Wabi Sabi Modern Ideas: Embracing Simplicity in Contemporary Design ..."
          },
          {
                "src": "/images/design/real/wabi-sabi-6.png",
                "caption": "Wabi Sabi Aesthetic – Inside Fashion Live!"
          },
          {
                "src": "/images/design/real/wabi-sabi-7.jpg",
                "caption": "D Abstract Wabi Sabi Art Modern Minimal Japandi Art Modern, Set 3 ..."
          },
          {
                "src": "/images/design/real/wabi-sabi-8.jpg",
                "caption": "29 Minimalist Wabi-Sabi Aesthetic Ideas for a Calm, Balanced Space 🕯️🌱 ..."
          }
    ],
    summary:
      'Plus poétique et organique que le minimalisme géométrique, le Wabi-Sabi célèbre les asymétries subtiles, les textures brutes de céramique ou de papier washi et les fêlures dorées façon kintsugi.',
    principles: [
      'Formes organiques asymétriques plutôt que cercles mathématiques parfaits',
      'Le vide (Ma) comme respiration active entre deux phrases ou deux images',
      'Textures subtiles de papier washi, pierre brute et encre diluée',
      'Accents d’or mat inspirés du kintsugi',
    ],
    typography: 'Shippori Mincho / Noto Serif JP / Cormorant Garamond',
    cssSignature: `.wabi-canvas {
  background: #ece6da;
  color: #292524;
  letter-spacing: 0.03em;
}`,
    keywords: ['Ma (Vide)', 'Kintsugi', 'Washi', 'Poétique'],
    palette: [
      { name: 'Washi Brut', hex: '#ece6da' },
      { name: 'Terre Sumi', hex: '#3a352f' },
      { name: 'Or Kintsugi', hex: '#d4a36a' },
      { name: 'Cendre', hex: '#78716c' },
    ],
    references: [
      {
        label: 'SiteInspire — Japanese Minimal',
        url: 'https://www.siteinspire.com',
        kind: 'archive',
        note: 'Exemples raffinés de direction artistique japonaise contemporaine',
      },
    ],
    useCases: ['Céramique & métiers d’art', 'Thé & gastronomie', 'Galeries', 'Architecture'],
  },
  {
    id: 'raw-brutalism',
    name: 'Brutalisme Brut',
    englishName: 'Raw HTML Web Brutalism',
    tagline: 'HTML nu, hyperliens bleus, bordures 1px noires et vitesse instantanée',
    era: '2014 → Mouvement Culte',
    category: 'brutalist-tech',
    categoryLabel: 'Brutalisme & Tech',
    aspect: 'square',
    accentColor: '#0000ee',
    image: '/images/design/real/raw-brutalism-1.webp',
    images: [
          {
                "src": "/images/design/real/raw-brutalism-1.webp",
                "caption": "Brutalist Websites - UI UX Showcase"
          },
          {
                "src": "/images/design/real/raw-brutalism-2.webp",
                "caption": "Brutalist Websites - Fountn"
          },
          {
                "src": "/images/design/real/raw-brutalism-3.jpg",
                "caption": "What is Brutalist Web Design? – Fresh New Idea"
          },
          {
                "src": "/images/design/real/raw-brutalism-4.jpg",
                "caption": "Brutalism: A New Trend in Web Design | Design Shack"
          },
          {
                "src": "/images/design/real/raw-brutalism-5.png",
                "caption": "A Developer's Guide to Brutalist Web Design"
          },
          {
                "src": "/images/design/real/raw-brutalism-6.png",
                "caption": "Brutalist Website Design: Raw UI Layout, Prompt and Examples | Superdesign"
          },
          {
                "src": "/images/design/real/raw-brutalism-7.jpg",
                "caption": "Fountn - Best design resources, curated carefully."
          },
          {
                "src": "/images/design/real/raw-brutalism-8.jpg",
                "caption": "BRUTAL - A Brutalist Website Template | HTML Template design"
          }
    ],
    summary:
      'Inspiré du béton brut architectural et du web de 1995, le Brutalisme Brut rejette tout habillage marketing pour exposer l’ossature HTML pure, ses tableaux noirs et sa vitesse fulgurante.',
    principles: [
      'Honnêteté absolue : liens bleus soulignés, bordures 1px noires, zéro ombre',
      'Polices système (Times New Roman, Courier, Arial) assumées',
      'Tableaux et grilles exposés sans marges décoratives',
      'Chargement en quelques millisecondes, zéro artifice',
    ],
    typography: 'Times New Roman / Courier New / Arial / System Monospace',
    cssSignature: `.raw-table td {
  border: 1px solid #000;
  padding: 6px 10px;
}
a { color: #0000ee; text-decoration: underline; }`,
    keywords: ['HTML Nu', 'Hyperlien Bleu', 'Zéro Framework', 'Radical'],
    palette: [
      { name: 'Blanc Brut', hex: '#ffffff' },
      { name: 'Noir 100%', hex: '#000000' },
      { name: 'Bleu Lien', hex: '#0000ee' },
      { name: 'Gris Système', hex: '#e5e5e5' },
    ],
    references: [
      {
        label: 'Brutalist Websites',
        url: 'https://brutalistwebsites.com',
        kind: 'archive',
        note: 'L’index historique qui a défini le brutalisme web',
      },
      {
        label: 'Hacker News',
        url: 'https://news.ycombinator.com',
        kind: 'site',
        note: 'Archétype utilitaire du web brut haute densité',
      },
    ],
    useCases: ['Essais & manifestes', 'Médias indés', 'Outils utilitaires', 'Collectifs'],
  },
  {
    id: 'vaporwave',
    name: 'Vaporwave',
    englishName: '90s Mallsoft & Pastel Irony',
    tagline: 'Statues antiques, damiers perspective, rose/turquoise et kanji nostalgiques',
    era: '2010s → Culture Internet',
    category: 'pop-nostalgia',
    categoryLabel: 'Pop & Nostalgie',
    aspect: 'square',
    accentColor: '#ff71ce',
    image: '/images/design/real/vaporwave-1.jpg',
    images: [
          {
                "src": "/images/design/real/vaporwave-1.jpg",
                "caption": "Premium Photo | Vaporwave pattern 80s and 90s style background illustration"
          },
          {
                "src": "/images/design/real/vaporwave-2.jpg",
                "caption": "Premium Photo | Vaporwave pattern 80s and 90s style background illustration"
          },
          {
                "src": "/images/design/real/vaporwave-3.jpg",
                "caption": "Premium Photo | Vaporwave pattern 80s and 90s style background illustration"
          },
          {
                "src": "/images/design/real/vaporwave-4.jpg",
                "caption": "Premium Photo | Vaporwave pattern 80s and 90s style background illustration"
          },
          {
                "src": "/images/design/real/vaporwave-5.jpg",
                "caption": "Premium Photo | Vaporwave pattern 80s and 90s style background illustration"
          },
          {
                "src": "/images/design/real/vaporwave-6.jpg",
                "caption": "Premium Photo | Vaporwave pattern 80s and 90s style background illustration"
          },
          {
                "src": "/images/design/real/vaporwave-7.jpg",
                "caption": "Premium Photo | Vaporwave pattern 80s and 90s style background illustration"
          },
          {
                "src": "/images/design/real/vaporwave-8.jpg",
                "caption": "Premium Photo | Vaporwave pattern 80s and 90s style background illustration"
          }
    ],
    summary:
      'Né d’une satire onirique du consumérisme des années 90, le Vaporwave mélange bustes gréco-romains, dégradés rose bonbon/cyan, damiers en perspective et typographies espacées (A E S T H E T I C).',
    principles: [
      'Dégradés pastel rêveurs rose (#ff71ce), lilas et turquoise (#01cdfe)',
      'Collages de bustes antiques, palmiers, fenêtres Windows 95 et kanji',
      'Interlettrage exagéré en capitales (letter-spacing: 0.4em)',
      'Ambiance VHS brumeuse et ironie post-moderne',
    ],
    typography: 'Times New Roman Italic / Space Grotesk / MS Gothic',
    cssSignature: `.vapor-title {
  letter-spacing: 0.45em;
  background: linear-gradient(90deg, #ff71ce, #b967ff, #01cdfe);
  -webkit-background-clip: text;
  color: transparent;
}`,
    keywords: ['Aesthetic', 'Statues', 'Pastel 90s', 'Damier'],
    palette: [
      { name: 'Rose Vapor', hex: '#ff71ce' },
      { name: 'Cyan Dream', hex: '#01cdfe' },
      { name: 'Lilas 95', hex: '#b967ff' },
      { name: 'Menthe Néon', hex: '#05ffa1' },
    ],
    references: [
      {
        label: 'Aesthetics Wiki — Vaporwave',
        url: 'https://aesthetics.fandom.com/wiki/Vaporwave',
        kind: 'archive',
        note: 'Encyclopédie visuelle des codes et sous-genres Vaporwave',
      },
    ],
    useCases: ['Projets musicaux', 'Culture internet', 'Merchandising', 'Expériences rétro'],
  },
  {
    id: 'synthwave-outrun',
    name: 'Synthwave (Outrun)',
    englishName: '80s Neon Horizon & Laser Grid',
    tagline: 'Grilles laser en perspective, soleil strié corail et nuit électrique 1984',
    era: '1980s Arcade → Revival',
    category: 'pop-nostalgia',
    categoryLabel: 'Pop & Nostalgie',
    aspect: 'landscape',
    accentColor: '#e879f9',
    image: '/images/design/real/synthwave-outrun-1.jpg',
    images: [
          {
                "src": "/images/design/real/synthwave-outrun-1.jpg",
                "caption": "80s Retro Palm Trees Gloss Neon Sunset Outrun Art Synthwave Vaporwave ..."
          },
          {
                "src": "/images/design/real/synthwave-outrun-2.webp",
                "caption": "Synthwave Sunset Canvas Print, 80s Retro Car Wall Art, Vaporwave ..."
          },
          {
                "src": "/images/design/real/synthwave-outrun-3.webp",
                "caption": "Synthwave Sunset Canvas Print, 80s Retro Car Wall Art, Vaporwave ..."
          },
          {
                "src": "/images/design/real/synthwave-outrun-4.webp",
                "caption": "Retro Synthwave Palm Sunset Canvas, Neon Pink and Teal 80s Wall Art - Etsy"
          },
          {
                "src": "/images/design/real/synthwave-outrun-5.jpg",
                "caption": "80s Retro Palm Trees Gloss Neon Sunset Outrun Art Synthwave Vaporwave ..."
          },
          {
                "src": "/images/design/real/synthwave-outrun-6.jpg",
                "caption": "Neon Paradise Skyline LED Wall Art, 80s Retro Miami Sunset Decor with ..."
          },
          {
                "src": "/images/design/real/synthwave-outrun-7.webp",
                "caption": "Synthwave Sunset Canvas Print, 80s Retro Car Wall Art, Vaporwave ..."
          },
          {
                "src": "/images/design/real/synthwave-outrun-8.jpg",
                "caption": "80s Retro Palm Trees Gloss Neon Sunset Outrun Art Synthwave Vaporwave ..."
          }
    ],
    summary:
      'Inspiré des films de John Carpenter, de Tron et des bornes OutRun, le Synthwave plonge l’écran dans une nuit violette parcourue de grilles laser cyan fuyant vers un soleil couchant strié.',
    principles: [
      'Grille perspective lumineuse fuyant vers un horizon montagneux',
      'Soleil dégradé jaune-corail-magenta découpé de bandes horizontales',
      'Lueurs néon intenses (text-shadow multicouche)',
      'Chromes 80s et typographies italiques rapides',
    ],
    typography: 'Orbitron / Audiowide / Outrun Future / Space Grotesk',
    cssSignature: `.outrun-neon {
  color: #f0abfc;
  text-shadow: 0 0 8px #e879f9, 0 0 28px #c026d3;
}`,
    keywords: ['Outrun', 'Grille Laser', 'Néon 80s', 'Soleil Strié'],
    palette: [
      { name: 'Nuit Outrun', hex: '#0d0221' },
      { name: 'Magenta Laser', hex: '#e879f9' },
      { name: 'Cyan Grille', hex: '#22d3ee' },
      { name: 'Soleil Corail', hex: '#fb7185' },
    ],
    references: [
      {
        label: 'Aesthetics Wiki — Synthwave',
        url: 'https://aesthetics.fandom.com/wiki/Synthwave',
        kind: 'archive',
        note: 'Codes visuels Outrun, grilles néon et cinéma des années 80',
      },
    ],
    useCases: ['Jeux arcade & indés', 'Synthé & concerts', 'Événements nocturnes', 'Démos WebGL'],
  },
  {
    id: 'data-ink',
    name: 'Data-Ink (Tufte)',
    englishName: 'Edward Tufte Information Design',
    tagline: 'Ratio encre/donnée maximal, sparklines chirurgicales et clarté scientifique',
    era: '1983 → Data Journalism',
    category: 'editorial-minimal',
    categoryLabel: 'Éditorial & Grilles',
    aspect: 'landscape',
    accentColor: '#dc2626',
    image: '/images/design/real/data-ink-1.jpg',
    images: [
          {
                "src": "/images/design/real/data-ink-1.jpg",
                "caption": "The Visual Display of Quantitative Information Blends, Edward R. Tufte ..."
          },
          {
                "src": "/images/design/real/data-ink-2.jpg",
                "caption": "The Visual Display of Quantitative Information Blends, Edward R. Tufte ..."
          },
          {
                "src": "/images/design/real/data-ink-3.png",
                "caption": "Minimalist data visualizations aren't necessarily ideal: The Story of ..."
          },
          {
                "src": "/images/design/real/data-ink-4.jpg",
                "caption": "PPT - Visualization PowerPoint Presentation, free download - ID:2695870"
          },
          {
                "src": "/images/design/real/data-ink-5.jpg",
                "caption": "31 Edward Tufte ideas | edward tufte, data visualization, visualisation"
          },
          {
                "src": "/images/design/real/data-ink-6.webp",
                "caption": "Chartjunk | Edward Tufte"
          },
          {
                "src": "/images/design/real/data-ink-7.jpg",
                "caption": "Ricci blog: edward tufte | Alluvial chart, Edward tufte quotes, Tufte ..."
          },
          {
                "src": "/images/design/real/data-ink-8.png",
                "caption": "Dive theme gallery | MotherDuck Docs"
          }
    ],
    summary:
      'Théorisé par Edward Tufte, le style Data-Ink élimine tout « chartjunk » (grilles lourdes, 3D inutile, bordures superflues) pour que chaque goutte d’encre porte une information vérifiable.',
    principles: [
      'Suppression impitoyable de tout élément graphique qui ne représente pas une donnée',
      'Sparklines intégrées dans le flux du texte et notes de marge (sidenotes)',
      'Papier ivoire doux (#fffff8), typographie serif classique et un seul accent rouge',
      'Légendes placées directement sur les courbes plutôt que dans un encart séparé',
    ],
    typography: 'ET Book / Bembo / Cormorant Garamond / JetBrains Mono',
    cssSignature: `.tufte-page {
  background: #fffff8;
  color: #111111;
  max-width: 55ch;
}`,
    keywords: ['Edward Tufte', 'Sparklines', 'Clarté', 'Data Viz'],
    palette: [
      { name: 'Papier Tufte', hex: '#fffff8' },
      { name: 'Encre Donnée', hex: '#111111' },
      { name: 'Rouge Repère', hex: '#dc2626' },
      { name: 'Gris Axe', hex: '#666666' },
    ],
    references: [
      {
        label: 'Tufte CSS',
        url: 'https://edwardtufte.github.io/tufte-css/',
        kind: 'tool',
        note: 'Feuille de style open-source fidèle aux livres d’Edward Tufte',
      },
      {
        label: 'The Pudding',
        url: 'https://pudding.cool',
        kind: 'site',
        note: 'Essais visuels de référence alliant rigueur data et design éditorial',
      },
    ],
    useCases: ['Data journalism', 'Rapports scientifiques', 'Documentation', 'Finance analytique'],
  },
  {
    id: 'blueprint-cyanotype',
    name: 'Blueprint Cyanotype',
    englishName: 'Architectural Drafting & CAD Grid',
    tagline: 'Bleu de Prusse millimétré, axonométries blanches et cartouches de plan',
    era: '1842 Cyanotype → Web Technique',
    category: 'retro-print',
    categoryLabel: 'Tramage & Print',
    aspect: 'landscape',
    accentColor: '#3b82f6',
    image: '/images/design/real/blueprint-cyanotype-1.jpg',
    images: [
          {
                "src": "/images/design/real/blueprint-cyanotype-1.jpg",
                "caption": "Free Blueprint Details Magnified Image - Blueprint, Architectural ..."
          },
          {
                "src": "/images/design/real/blueprint-cyanotype-2.jpg",
                "caption": "Free Vintage Blueprint Design Image - Blueprint, Cyanotype ..."
          },
          {
                "src": "/images/design/real/blueprint-cyanotype-3.jpg",
                "caption": "Free Blueprint Details Magnified Image - Blueprint, Architectural ..."
          },
          {
                "src": "/images/design/real/blueprint-cyanotype-4.jpg",
                "caption": "Free Architectural Blueprint Art Image - Architecture, Blueprint ..."
          },
          {
                "src": "/images/design/real/blueprint-cyanotype-5.jpg",
                "caption": "Free Blueprint Building Section Image | Download at StockCake"
          },
          {
                "src": "/images/design/real/blueprint-cyanotype-6.webp",
                "caption": "Free 3D to 4-View Engineering Blueprint Maker (PNG) | Mint"
          },
          {
                "src": "/images/design/real/blueprint-cyanotype-7.jpg",
                "caption": "Download Vintage Mountain Blueprint Image - Blueprint, Vintage ..."
          },
          {
                "src": "/images/design/real/blueprint-cyanotype-8.jpg",
                "caption": "Free Blueprint Dreams Materializing Image - Blueprint, Architecture ..."
          }
    ],
    summary:
      'Hérité des tirages cyanotypes d’architectes et d’ingénieurs, ce style habille l’interface d’un bleu de Prusse profond quadrillé, parcouru de schémas filaires blancs, de cotes et d’un cartouche technique.',
    principles: [
      'Double grille millimétrée (pas fin 20px + pas majeur 100px)',
      'Dessins SVG filaires blancs (stroke 1px–1.5px) et pointillés de coupe',
      'Flèches de cotation et cartouche d’identification en bas à droite',
      'Palette monochrome bleu de Prusse, cyan lumineux et craie blanche',
    ],
    typography: 'IBM Plex Mono / DIN Pro / JetBrains Mono',
    cssSignature: `.blueprint {
  background-color: #0b2545;
  background-image:
    linear-gradient(rgba(147,197,253,0.16) 1px, transparent 1px),
    linear-gradient(90deg, rgba(147,197,253,0.16) 1px, transparent 1px);
  background-size: 20px 20px;
}`,
    keywords: ['Cyanotype', 'Axonométrie', 'Cotations', 'CAD'],
    palette: [
      { name: 'Bleu de Prusse', hex: '#0b2545' },
      { name: 'Craie Plan', hex: '#f0f7ff' },
      { name: 'Cyan Cote', hex: '#60a5fa' },
      { name: 'Bleu Grille', hex: '#1d4ed8' },
    ],
    references: [
      {
        label: 'Bartosz Ciechanowski',
        url: 'https://ciechanow.ski',
        kind: 'site',
        note: 'Les plus beaux schémas mécaniques interactifs du web',
      },
    ],
    useCases: ['Architecture & BTP', 'Documentation API', 'Ingénierie', 'Essais techniques'],
  },
  {
    id: 'neumorphism',
    name: 'Neumorphism',
    englishName: 'Extruded Monochromatic Soft UI',
    tagline: 'Surfaces céramiques extrudées du fond par double ombre claire et sombre',
    era: '2019 — 2021 · Micro-UI',
    category: 'spatial-3d',
    categoryLabel: 'Spatial, Verre & 3D',
    aspect: 'square',
    accentColor: '#64748b',
    image: '/images/design/real/neumorphism-1.webp',
    images: [
          {
                "src": "/images/design/real/neumorphism-1.webp",
                "caption": "Neumorphism UI Trend App Screen by sahil bajaj for Master Creationz on ..."
          },
          {
                "src": "/images/design/real/neumorphism-2.webp",
                "caption": "Neumorphism/Soft UI by Jack Conev on Dribbble"
          },
          {
                "src": "/images/design/real/neumorphism-3.webp",
                "caption": "Neumorphism soft UI Design for AC App by Yasintha Perera on Dribbble"
          },
          {
                "src": "/images/design/real/neumorphism-4.webp",
                "caption": "Neumorphic UI Kit for Figma (free) by Pavel Tsikhanavets on Dribbble"
          },
          {
                "src": "/images/design/real/neumorphism-5.webp",
                "caption": "Soft AI Dashboard Neumorphism + Pastel UI by Valkyrie Studios on Dribbble"
          },
          {
                "src": "/images/design/real/neumorphism-6.webp",
                "caption": "Neumorphism Style / Soft UI design by Matsatso on Dribbble"
          },
          {
                "src": "/images/design/real/neumorphism-7.webp",
                "caption": "Soft UI Design - Neumorphism Music App by Ahmad Reza on Dribbble"
          },
          {
                "src": "/images/design/real/neumorphism-8.webp",
                "caption": "Neumorphism UI Kit by Ushina Rabab on Dribbble"
          }
    ],
    summary:
      'Le Neumorphism sculpte les boutons directement dans la matière du fond grâce à deux ombres douces opposées, créant un relief tactile monochrome particulièrement adapté aux commandes domotiques ou audio.',
    principles: [
      'Bouton et arrière-plan strictement de la même couleur mate',
      'Lumière douce en haut-gauche (#fff) et ombre froide en bas-droite',
      'État pressé en creux (inset) inversant la direction du relief',
      'Un micro-accent LED pour garantir la lisibilité de l’état actif',
    ],
    typography: 'Plus Jakarta Sans / DM Sans / SF Pro Rounded',
    cssSignature: `.neu-btn {
  background: #e2e8f0;
  border-radius: 20px;
  box-shadow: 10px 10px 22px #b8c1cf, -10px -10px 22px #ffffff;
}`,
    keywords: ['Soft UI', 'Extrudé', 'Double Ombre', 'Domotique'],
    palette: [
      { name: 'Céramique Perle', hex: '#e2e8f0' },
      { name: 'Ombre Douce', hex: '#b8c1cf' },
      { name: 'Lumière Pure', hex: '#ffffff' },
      { name: 'Accent LED', hex: '#3b82f6' },
    ],
    references: [
      {
        label: 'Neumorphism.io',
        url: 'https://neumorphism.io',
        kind: 'tool',
        note: 'Générateur interactif pour régler lumière, distance et courbure',
      },
    ],
    useCases: ['Domotique & thermostats', 'Lecteurs audio', 'Widgets tactiles', 'Calculatrices'],
  },
  {
    id: 'flat-design',
    name: 'Flat Design',
    englishName: 'Pure 2D Metro & Vector UI',
    tagline: 'Aplats 2D sans ombres ni textures, tuiles franches et lisibilité immédiate',
    era: '2010 — 2016 · Metro & iOS 7',
    category: 'editorial-minimal',
    categoryLabel: 'Éditorial & Grilles',
    aspect: 'landscape',
    accentColor: '#0ea5e9',
    image: '/images/design/real/flat-design-1.jpg',
    images: [
          {
                "src": "/images/design/real/flat-design-1.jpg",
                "caption": "Infographic dashboard. UI design with graphs, charts and diagrams. Web ..."
          },
          {
                "src": "/images/design/real/flat-design-2.jpg",
                "caption": "Minimalist UI Design with Soft Gradients and Flat Icons Website ..."
          },
          {
                "src": "/images/design/real/flat-design-3.jpg",
                "caption": "Flat design UI e ux landing page | Vetor Grátis"
          },
          {
                "src": "/images/design/real/flat-design-4.jpg",
                "caption": "Flat website elements ui kits vector illustration | Premium AI ..."
          },
          {
                "src": "/images/design/real/flat-design-5.png",
                "caption": "Best Flat Ui Design , What Is Flat Design? Pros, Cons, Uses, And ..."
          },
          {
                "src": "/images/design/real/flat-design-6.jpg",
                "caption": "Web Design Uiuxwireframe Concept Flat Design Layout Web Flat Vector ..."
          },
          {
                "src": "/images/design/real/flat-design-7.jpg",
                "caption": "The Top 50 Free Flat Design UI Kits & Templates"
          },
          {
                "src": "/images/design/real/flat-design-8.jpg",
                "caption": "Page 5 | Ui ux template Vectors - Download Free High-Quality Vectors ..."
          }
    ],
    summary:
      'Né en rupture radicale avec le skeuomorphisme (Windows Phone Metro, iOS 7), le Flat Design élimine toutes les ombres portées, biseaux et dégradés pour ne garder que des aplats géométriques et une typographie franche.',
    principles: [
      'Zéro ombre portée, zéro dégradé, zéro texture réaliste',
      'Hiérarchie assurée par la couleur franche, la taille et l’alignement',
      'Icônes vectorielles minimalistes à traits uniformes',
      'Grilles de tuiles nettes ultra-rapides à charger',
    ],
    typography: 'Segoe UI / Helvetica Neue / Roboto / Open Sans',
    cssSignature: `.flat-tile {
  background: #0ea5e9;
  border: none;
  box-shadow: none;
  border-radius: 0;
}`,
    keywords: ['2D Pur', 'Metro', 'Sans Ombre', 'Aplats'],
    palette: [
      { name: 'Bleu Metro', hex: '#0ea5e9' },
      { name: 'Corail Flat', hex: '#f43f5e' },
      { name: 'Ambre Tuile', hex: '#f59e0b' },
      { name: 'Ardoise', hex: '#1e293b' },
    ],
    references: [
      {
        label: 'Flat UI Colors 2',
        url: 'https://flatuicolors.com',
        kind: 'tool',
        note: 'Palettes emblématiques du mouvement Flat Design',
      },
    ],
    useCases: ['Interfaces publiques', 'Tableaux de bord simples', 'Apps mobiles légères', 'Infographies'],
  },
  {
    id: 'material-design',
    name: 'Material Design',
    englishName: 'Google Material 3 / Material You',
    tagline: 'Papier numérique, élévations codifiées, couleurs dynamiques et ripple tactile',
    era: '2014 → Material 3',
    category: 'spatial-3d',
    categoryLabel: 'Spatial, Verre & 3D',
    aspect: 'square',
    accentColor: '#6750a4',
    image: '/images/design/real/material-design-1.webp',
    images: [
          {
                "src": "/images/design/real/material-design-1.webp",
                "caption": "Here's a look at the new Material Design 3 UI components - 9to5Google"
          },
          {
                "src": "/images/design/real/material-design-2.png",
                "caption": "Material 3 Design Kit – Figma | Google material design, Material design ..."
          },
          {
                "src": "/images/design/real/material-design-3.png",
                "caption": "Official Material 3 Design Kit"
          },
          {
                "src": "/images/design/real/material-design-4.webp",
                "caption": "Material Design 3 designs, themes, templates and downloadable graphic ..."
          },
          {
                "src": "/images/design/real/material-design-5.webp",
                "caption": "A Complete Breakdown of Google Material Design 3 in 2025"
          },
          {
                "src": "/images/design/real/material-design-6.jpg",
                "caption": "How to download latest Google Play System Update: Biggest Update So Far ..."
          },
          {
                "src": "/images/design/real/material-design-7.webp",
                "caption": "Material Design 3 UI kit for Next.js and Figma by Roman Kamushken for ..."
          },
          {
                "src": "/images/design/real/material-design-8.jpg",
                "caption": "Design System: Explained, Explored, and Evaluated"
          }
    ],
    summary:
      'Créé par Google, Material Design concilie la clarté du Flat Design et les lois physiques du papier : chaque surface possède une élévation précise (z-axis), des coins organiques et une palette générée dynamiquement.',
    principles: [
      'Système strict d’élévation par niveaux d’ombres et teintes de surface',
      'Couleurs dynamiques (Material You) harmonisées autour d’une couleur source',
      'Bouton d’action flottant (FAB) et micro-ondes tactiles (ripple)',
      'Accessibilité WCAG et tokens de composants standardisés',
    ],
    typography: 'Roboto / Google Sans / Plus Jakarta Sans',
    cssSignature: `.m3-card {
  background: #f3edf7;
  border-radius: 24px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.12);
}`,
    keywords: ['Material 3', 'Élévation', 'FAB', 'Design System'],
    palette: [
      { name: 'Violet M3', hex: '#6750a4' },
      { name: 'Surface Lilas', hex: '#f3edf7' },
      { name: 'Conteneur', hex: '#eaddff' },
      { name: 'Accent Doux', hex: '#d0bcff' },
    ],
    references: [
      {
        label: 'Material Design 3 (Google)',
        url: 'https://m3.material.io',
        kind: 'article',
        note: 'Spécifications complètes, tokens et composants Material 3',
      },
    ],
    useCases: ['Apps Android & multiplateformes', 'Produits grand public', 'Design systems d’entreprise'],
  },
  {
    id: 'aurora-gradients',
    name: 'Aurora Gradients',
    englishName: 'Organic Luminous Aurora Blurs',
    tagline: 'Halos lumineux boréaux flottant sur fond nuit (Stripe / Vercel)',
    era: '2021 → Présent',
    category: 'experimental-motion',
    categoryLabel: 'Expérimental & Motion',
    aspect: 'landscape',
    accentColor: '#22d3ee',
    image: '/images/design/real/aurora-gradients-1.jpg',
    images: [
          {
                "src": "/images/design/real/aurora-gradients-1.jpg",
                "caption": "Abstract aurora gradient holographic background. Minimal color mesh ..."
          },
          {
                "src": "/images/design/real/aurora-gradients-2.jpg",
                "caption": "Premium Photo | Digital art of aurora borealis texture gradient background"
          },
          {
                "src": "/images/design/real/aurora-gradients-3.jpg",
                "caption": "Grainy Aurora Gradient Texture Background by graphicismestudio ..."
          },
          {
                "src": "/images/design/real/aurora-gradients-4.jpg",
                "caption": "Gradient Aurora Borealis Poster | Premium AI-generated image"
          },
          {
                "src": "/images/design/real/aurora-gradients-5.jpg",
                "caption": "Gradient Aurora Borealis Poster | Premium AI-generated image"
          },
          {
                "src": "/images/design/real/aurora-gradients-6.jpg",
                "caption": "Aurora waves gradient background for modern presentations | Premium PSD"
          },
          {
                "src": "/images/design/real/aurora-gradients-7.jpg",
                "caption": "Aurora Light Gradient Background #364328 - TemplateMonster"
          },
          {
                "src": "/images/design/real/aurora-gradients-8.webp",
                "caption": "Aurora Gradient Texture Background Gradients - YouWorkForThem"
          }
    ],
    summary:
      'Inspiré des aurores boréales, ce style superpose plusieurs ellipses floutées à grand rayon (blur 80px–140px) animées très lentement derrière des interfaces épurées pour créer une atmosphère vivante et premium.',
    principles: [
      'Superposition de 3 à 4 formes colorées fortement floutées (filter: blur(90px))',
      'Fonds sombres profonds révélant l’éclat cyan, violet et émeraude',
      'Mouvement lent et organique sans distraire la lecture',
      'Association parfaite avec des cartes translucides ou des titres blancs nets',
    ],
    typography: 'Inter / Geist / Cormorant Garamond / Satoshi',
    cssSignature: `.aurora-blob {
  filter: blur(96px);
  opacity: 0.6;
  animation: drift 16s ease-in-out infinite alternate;
}`,
    keywords: ['Aurore', 'Halo Flou', 'Atmosphère', 'Luminous'],
    palette: [
      { name: 'Nuit Polaire', hex: '#060814' },
      { name: 'Cyan Aurore', hex: '#22d3ee' },
      { name: 'Violet Boréal', hex: '#a855f7' },
      { name: 'Émeraude', hex: '#10b981' },
    ],
    references: [
      {
        label: 'Stripe',
        url: 'https://stripe.com',
        kind: 'site',
        note: 'Pionnier des arrière-plans lumineux organiques animés en WebGL/CSS',
      },
    ],
    useCases: ['Pages produits IA', 'Fintech', 'Landing pages SaaS', 'Bannières hero'],
  },
  {
    id: 'mesh-gradients',
    name: 'Mesh Gradients',
    englishName: 'Multi-Point Silk Gradients',
    tagline: 'Dégradés multipoints soyeux aux transitions organiques sans bandes',
    era: '2020 → Présent',
    category: 'art-movements',
    categoryLabel: 'Mouvements Graphiques',
    aspect: 'square',
    accentColor: '#fb7185',
    image: '/images/design/real/mesh-gradients-1.jpg',
    images: [
          {
                "src": "/images/design/real/mesh-gradients-1.jpg",
                "caption": "Mesh Design Abstract Background Projects :: Photos, videos, logos ..."
          },
          {
                "src": "/images/design/real/mesh-gradients-2.jpg",
                "caption": "Mesh Design Abstract Background Projects :: Photos, videos, logos ..."
          },
          {
                "src": "/images/design/real/mesh-gradients-3.jpg",
                "caption": "Gradient colorful abstract background | Free Vector"
          },
          {
                "src": "/images/design/real/mesh-gradients-4.webp",
                "caption": "Gradient Mesh Abstract Background by Kirek on Dribbble"
          },
          {
                "src": "/images/design/real/mesh-gradients-5.jpg",
                "caption": "Mesh Design Abstract Background Projects :: Photos, videos, logos ..."
          },
          {
                "src": "/images/design/real/mesh-gradients-6.jpg",
                "caption": "Mesh Design Abstract Background Projects :: Photos, videos, logos ..."
          },
          {
                "src": "/images/design/real/mesh-gradients-7.jpg",
                "caption": "Abstract blurred gradient mesh background in pastels colors | Premium ..."
          },
          {
                "src": "/images/design/real/mesh-gradients-8.jpg",
                "caption": "Abstract colorful gradient background for design as banner ads and ..."
          }
    ],
    summary:
      'À la différence des dégradés linéaires rigides, le Mesh Gradient mêle 4 à 6 points de couleur sur un maillage organique, produisant des nappes de soie colorées souvent relevées d’un très léger grain.',
    principles: [
      'Combinaison de plusieurs radial-gradient positionnés aux quatre coins',
      'Ajout d’un bruit de grain subtil (2–4% d’opacité) évitant l’effet de bandes',
      'Transitions chaudes-froides audacieuses (corail, or, indigo, azur)',
      'Idéal comme toile de fond pour cartes en verre ou typographie blanche',
    ],
    typography: 'Plus Jakarta Sans / Clash Display / Inter',
    cssSignature: `.mesh-bg {
  background:
    radial-gradient(at 15% 15%, #fb7185 0, transparent 55%),
    radial-gradient(at 85% 20%, #facc15 0, transparent 50%),
    radial-gradient(at 20% 85%, #6366f1 0, transparent 55%), #0f172a;
}`,
    keywords: ['Maillage', 'Multipoints', 'Grain Fin', 'Couleur'],
    palette: [
      { name: 'Corail Soie', hex: '#fb7185' },
      { name: 'Or Solaire', hex: '#facc15' },
      { name: 'Indigo Velours', hex: '#6366f1' },
      { name: 'Azur', hex: '#38bdf8' },
    ],
    references: [
      {
        label: 'MeshGradient.in',
        url: 'https://meshgradient.in',
        kind: 'tool',
        note: 'Générateur gratuit de dégradés mesh haute résolution',
      },
    ],
    useCases: ['Identités créatives', 'Cartes bancaires & fintech', 'Fonds d’apps', 'Affiches'],
  },
  {
    id: 'memphis-design',
    name: 'Memphis Design',
    englishName: '80s Post-Modern Geometric',
    tagline: 'Squiggles, confettis, motifs terrazzo et post-modernisme espiègle 80s',
    era: '1981 Milan → Web Pop',
    category: 'art-movements',
    categoryLabel: 'Mouvements Graphiques',
    aspect: 'portrait',
    accentColor: '#fb7185',
    image: '/images/design/real/memphis-design-1.jpg',
    images: [
          {
                "src": "/images/design/real/memphis-design-1.jpg",
                "caption": "Memphis Style Geometric Poster with Vibrant 80s Design Aesthetic | My ..."
          },
          {
                "src": "/images/design/real/memphis-design-2.webp",
                "caption": "Vintage Posters 1980s - Etsy Canada"
          },
          {
                "src": "/images/design/real/memphis-design-3.jpg",
                "caption": "\"80s and 90s vintage retro Memphis pattern and Abstract geometric ..."
          },
          {
                "src": "/images/design/real/memphis-design-4.jpg",
                "caption": "\"Geometric pattern in memphis 80s style\" Poster for Sale by IrinaShi ..."
          },
          {
                "src": "/images/design/real/memphis-design-5.jpg",
                "caption": "Memphis Pattern 101 - 80s / 90s Retro Art Poster"
          },
          {
                "src": "/images/design/real/memphis-design-6.jpg",
                "caption": "80s Memphis Pattern Set: Retro Geometric Designs (Digital Download ..."
          },
          {
                "src": "/images/design/real/memphis-design-7.jpg",
                "caption": "Memphis Pattern - 80s Retro Black Art Poster by Graphicwavedesign - 18 ..."
          },
          {
                "src": "/images/design/real/memphis-design-8.jpg",
                "caption": "Retro 80s Memphis Geometric Design Poster | Zazzle"
          }
    ],
    summary:
      'Fondé à Milan par Ettore Sottsass en 1981 en réaction au minimalisme austère, le style Memphis sème des vagues (squiggles), triangles, pois et contours noirs décalés dans une joie chromatique assumée.',
    principles: [
      'Motifs emblématiques : lignes ondulées (squiggles), damiers, grilles de pois',
      'Formes géométriques flottantes aux couleurs primaires et pastel mêlées',
      'Contours noirs décalés par rapport au remplissage coloré',
      'Esprit irrévérencieux, énergique et anti-conformiste',
    ],
    typography: 'Futura Bold / Avant Garde / Fredoka / Space Grotesk',
    cssSignature: `.memphis-accent {
  border: 4px solid #111;
  background: #fef08a;
  box-shadow: 8px 8px 0 #fb7185;
}`,
    keywords: ['Sottsass', 'Squiggles', 'Années 80', 'Post-Moderne'],
    palette: [
      { name: 'Jaune Memphis', hex: '#fef08a' },
      { name: 'Corail 80s', hex: '#fb7185' },
      { name: 'Cyan Pop', hex: '#38bdf8' },
      { name: 'Violet Milan', hex: '#a855f7' },
    ],
    references: [
      {
        label: 'Memphis Milano Official',
        url: 'https://www.memphis-milano.com',
        kind: 'archive',
        note: 'Archives historiques du collectif Memphis fondé à Milan',
      },
    ],
    useCases: ['Marques jeunesse & food', 'Événements festifs', 'Illustrations web', 'Studios créatifs'],
  },
  {
    id: 'art-deco-digital',
    name: 'Art Déco Digital',
    englishName: 'Geometric Gatsby Luxury',
    tagline: 'Symétrie géométrique, filets dorés sur obsidienne et rayons solaires',
    era: '1920s → Luxe Digital',
    category: 'art-movements',
    categoryLabel: 'Mouvements Graphiques',
    aspect: 'portrait',
    accentColor: '#d4af37',
    image: '/images/design/real/art-deco-digital-1.jpg',
    images: [
          {
                "src": "/images/design/real/art-deco-digital-1.jpg",
                "caption": "Art deco frame. Vintage linear border in gold color on a black ..."
          },
          {
                "src": "/images/design/real/art-deco-digital-2.jpg",
                "caption": "Premium Photo | A black and gold art deco poster"
          },
          {
                "src": "/images/design/real/art-deco-digital-3.jpg",
                "caption": "Golden Hour Cat Art Deco Black Graphic Bold Poster - Walmart.com"
          },
          {
                "src": "/images/design/real/art-deco-digital-4.jpg",
                "caption": "Art Deco Patterns Black And Gold"
          },
          {
                "src": "/images/design/real/art-deco-digital-5.jpg",
                "caption": "Premium Photo | An art deco style poster of a black and gold design"
          },
          {
                "src": "/images/design/real/art-deco-digital-6.jpg",
                "caption": "Download Golden Art Deco Raven Image - Raven, Bird, Deco | StockCake"
          },
          {
                "src": "/images/design/real/art-deco-digital-7.jpg",
                "caption": "Golden Hour Cat Art Deco Black Graphic Bold Poster - Walmart.com"
          },
          {
                "src": "/images/design/real/art-deco-digital-8.webp",
                "caption": "Black Gold Gala Invitations — Midnight Set by Vectoze on Dribbble"
          }
    ],
    summary:
      'Transposition web des années folles : cadres doubles en laiton doré, chevrons symétriques, rayons solaires (sunburst) et typographies géométriques condensées évoquant le glamour architectural des années 1920.',
    principles: [
      'Symétrie axiale rigoureuse et doubles cadres à coins coupés',
      'Motifs de rayons solaires, losanges et chevrons en traits fins dorés',
      'Contraste théâtral noir profond / or champagne / vert émeraude',
      'Typographies display géométriques à fort interlettrage',
    ],
    typography: 'Poiret One / Cinzel / Cormorant Garamond / Broadway',
    cssSignature: `.deco-frame {
  border: 1.5px solid #d4af37;
  outline: 1px solid #d4af37;
  outline-offset: 6px;
}`,
    keywords: ['Années 20', 'Or & Noir', 'Symétrie', 'Gatsby'],
    palette: [
      { name: 'Noir Onyx', hex: '#0b0d12' },
      { name: 'Or Art Déco', hex: '#d4af37' },
      { name: 'Champagne', hex: '#f3e5ab' },
      { name: 'Émeraude Nuit', hex: '#064e3b' },
    ],
    references: [
      {
        label: 'Google Fonts — Cinzel & Poiret',
        url: 'https://fonts.google.com/?query=poiret',
        kind: 'tool',
        note: 'Polices géométriques gratuites idéales pour une direction Art Déco',
      },
    ],
    useCases: ['Hôtels & palaces', 'Spiritueux & parfums', 'Cinéma & théâtre', 'Événements gala'],
  },
  {
    id: 'art-nouveau-web',
    name: 'Art Nouveau Web',
    englishName: 'Botanical Curves & Mucha Frames',
    tagline: 'Courbes végétales en coup de fouet, arches organiques et palettes botaniques',
    era: '1890s → Illustration Web',
    category: 'art-movements',
    categoryLabel: 'Mouvements Graphiques',
    aspect: 'portrait',
    accentColor: '#3f6212',
    image: '/images/design/real/art-nouveau-web-1.webp',
    images: [
          {
                "src": "/images/design/real/art-nouveau-web-1.webp",
                "caption": "Art Nouveau Botanical Garden Poster, Vintage Botanical Poster, Alphonse ..."
          },
          {
                "src": "/images/design/real/art-nouveau-web-2.webp",
                "caption": "Floral Art Nouveau Woman Poster or Canvas Print, Alphonse Mucha ..."
          },
          {
                "src": "/images/design/real/art-nouveau-web-3.webp",
                "caption": "Famous Alphonse Mucha Posters from the Art Nouveau Icon"
          },
          {
                "src": "/images/design/real/art-nouveau-web-4.webp",
                "caption": "Alphonse Mucha Art Nouveau the Flower Mucha Print Vintage Art Nouveau ..."
          },
          {
                "src": "/images/design/real/art-nouveau-web-5.jpg",
                "caption": "Art Nouveau Poster Alphonse Mucha Art Nouveau Print - Etsy | Art ..."
          },
          {
                "src": "/images/design/real/art-nouveau-web-6.webp",
                "caption": "Alphonse Mucha 'flower' Art Nouveau Vintage Poster Print - Etsy"
          },
          {
                "src": "/images/design/real/art-nouveau-web-7.jpg",
                "caption": "Alphonse Mucha Art Nouveau Floral Designs | Botanical floral art ..."
          },
          {
                "src": "/images/design/real/art-nouveau-web-8.jpg",
                "caption": "Mucha Fashion Lady Flowers Looking to the Right by Alphonse Mucha ..."
          }
    ],
    summary:
      'Inspiré d’Alphonse Mucha et d’Hector Guimard, l’Art Nouveau Web remplace les boîtes rectangulaires par des arches organiques, des filets sinueux végétaux et des teintes parchemin, olive et ocre.',
    principles: [
      'Cadres en arche et courbes asymétriques en « coup de fouet »',
      'Ornements SVG botaniques encadrant les titres et illustrations',
      'Palettes naturelles sourdes : sauge, olive, ocre doré, parchemin',
      'Typographies calligraphiques ou sérifes organiques',
    ],
    typography: 'Cormorant Garamond Italic / Playfair Display / Cinzel Decorative',
    cssSignature: `.nouveau-arch {
  border-radius: 999px 999px 0 0;
  border: 2px solid #3f6212;
  background: #f3ebd8;
}`,
    keywords: ['Mucha', 'Botanique', 'Arches', 'Organique'],
    palette: [
      { name: 'Parchemin', hex: '#f3ebd8' },
      { name: 'Vert Olive', hex: '#3f6212' },
      { name: 'Ocre Doré', hex: '#b45309' },
      { name: 'Miel Pâle', hex: '#fde68a' },
    ],
    references: [
      {
        label: 'Mucha Foundation',
        url: 'https://www.muchafoundation.org',
        kind: 'archive',
        note: 'Archives officielles des affiches et cadres décoratifs d’Alphonse Mucha',
      },
    ],
    useCases: ['Maisons de thé & cosmétiques', 'Édition fantastique', 'Artisanat floral', 'Musées'],
  },
  {
    id: 'constructivism',
    name: 'Constructivisme',
    englishName: 'Avant-Garde Diagonal Propaganda',
    tagline: 'Diagonales dynamiques, rouge et noir percutants et géométrie militante',
    era: '1920s Avant-Garde → Éditorial',
    category: 'art-movements',
    categoryLabel: 'Mouvements Graphiques',
    aspect: 'portrait',
    accentColor: '#dc2626',
    image: '/images/design/real/constructivism-1.png',
    images: [
          {
                "src": "/images/design/real/constructivism-1.png",
                "caption": "Alexander Rodchenko 'The Man with A Movie Camera', Russia, 1929 ..."
          },
          {
                "src": "/images/design/real/constructivism-2.jpg",
                "caption": "Mid 20th century art and design movements - 15 influential art and ..."
          },
          {
                "src": "/images/design/real/constructivism-3.webp",
                "caption": "Alexander Rodchenko | Books (Please)! In All Branches of Knowledge ..."
          },
          {
                "src": "/images/design/real/constructivism-4.jpg",
                "caption": "Alexandre rodtchenko | Constructivist movement, Russian constructivism ..."
          },
          {
                "src": "/images/design/real/constructivism-5.jpg",
                "caption": "Маяковский/Mayakovsky | Constructivism graphic design, Constructivist ..."
          },
          {
                "src": "/images/design/real/constructivism-6.jpg",
                "caption": "Aleksander Mikhailovich Rodchenko (1891-1956): Advertising poster for ..."
          },
          {
                "src": "/images/design/real/constructivism-7.jpg",
                "caption": "400 ideas de Aleksandr Rodchenko | constructivismo, constructivismo ..."
          },
          {
                "src": "/images/design/real/constructivism-8.jpg",
                "caption": "Russian Constructivism and Graphic Design"
          }
    ],
    summary:
      'Hérité d’Alexandre Rodtchenko et d’El Lissitzky, le Constructivisme injecte une tension cinétique grâce à des axes diagonaux, des coins rouges tranchants et des titres monumentaux en capitales.',
    principles: [
      'Compositions basculées sur des axes diagonaux (15° à 30°)',
      'Trilogie chromatique radicale : rouge vermillon, noir encre, papier brut',
      'Triangles, flèches et barres directionnelles guidant l’œil',
      'Typographie sans-serif grasse en capitales serrées',
    ],
    typography: 'Oswald / Archivo Black / Futura Condensed / Space Grotesk',
    cssSignature: `.construct-banner {
  background: #dc2626;
  color: #efe7d6;
  transform: rotate(-8deg);
}`,
    keywords: ['Rodtchenko', 'Diagonales', 'Rouge & Noir', 'Avant-Garde'],
    palette: [
      { name: 'Rouge Affiche', hex: '#dc2626' },
      { name: 'Noir Encre', hex: '#111111' },
      { name: 'Papier Journal', hex: '#efe7d6' },
      { name: 'Gris Acier', hex: '#525252' },
    ],
    references: [
      {
        label: 'MoMA — Constructivism',
        url: 'https://www.moma.org/collection/terms/constructivism',
        kind: 'archive',
        note: 'Collection du MoMA dédiée aux affiches et typographies constructivistes',
      },
    ],
    useCases: ['Expositions d’art', 'Médias engagés', 'Identités musicales rock/indie', 'Affiches'],
  },
  {
    id: 'pop-art',
    name: 'Pop Art',
    englishName: 'Comic Halftone & Bold Primary',
    tagline: 'Explosions de couleurs primaires, contours BD épais et points Ben-Day',
    era: '1960s Warhol & Lichtenstein → Web',
    category: 'art-movements',
    categoryLabel: 'Mouvements Graphiques',
    aspect: 'square',
    accentColor: '#ef4444',
    image: '/images/design/real/pop-art-1.jpg',
    images: [
          {
                "src": "/images/design/real/pop-art-1.jpg",
                "caption": "Retro pop art halftone grunge splatter background with comic style ..."
          },
          {
                "src": "/images/design/real/pop-art-2.jpg",
                "caption": "Comic book pop art background with halftone dots and radial speed lines ..."
          },
          {
                "src": "/images/design/real/pop-art-3.jpg",
                "caption": "Comic book pop art background with halftone dots and radial speed lines ..."
          },
          {
                "src": "/images/design/real/pop-art-4.jpg",
                "caption": "Comic book pop art background with halftone dots and radial speed lines ..."
          },
          {
                "src": "/images/design/real/pop-art-5.jpg",
                "caption": "Pop art dots halftone pattern vector curved border abstract background ..."
          },
          {
                "src": "/images/design/real/pop-art-6.jpg",
                "caption": "HALFTONE RE-IMAGINED - AWOL trends | Halftone, Halftone pattern, Pop ..."
          },
          {
                "src": "/images/design/real/pop-art-7.jpg",
                "caption": "Halftone Artistic Poster Templates PSD"
          },
          {
                "src": "/images/design/real/pop-art-8.jpg",
                "caption": "Comic book page template in pop-art style. Comic book halftone ..."
          }
    ],
    summary:
      'Inspiré de Roy Lichtenstein et d’Andy Warhol, le Pop Art web joue la carte de l’impact immédiat : bulles de bande dessinée, trames Ben-Day, contours noirs généreux et couleurs primaires électriques.',
    principles: [
      'Contours noirs épais (4px+) cernant chaque forme et illustration',
      'Trames de points Ben-Day en arrière-plan pour donner du relief',
      'Couleurs primaires saturées : jaune pur, rouge vif, bleu royal',
      'Onomatopées, badges étoiles et mise en page dynamique',
    ],
    typography: 'Bangers / Archivo Black / Space Grotesk Bold',
    cssSignature: `.pop-badge {
  background: #facc15;
  border: 4px solid #000;
  box-shadow: 6px 6px 0 #ef4444;
}`,
    keywords: ['Ben-Day', 'Lichtenstein', 'Comics', 'Primaires'],
    palette: [
      { name: 'Jaune Comic', hex: '#facc15' },
      { name: 'Rouge Pop', hex: '#ef4444' },
      { name: 'Bleu Royal', hex: '#3b82f6' },
      { name: 'Noir Trait', hex: '#000000' },
    ],
    references: [
      {
        label: 'Tate — Pop Art',
        url: 'https://www.tate.org.uk/art/art-terms/p/pop-art',
        kind: 'archive',
        note: 'Présentation complète des figures et procédés du Pop Art',
      },
    ],
    useCases: ['Campagnes publicitaires', 'Snacks & boissons', 'Culture pop', 'Événements'],
  },
  {
    id: 'psychedelic-60s',
    name: 'Psychedelic 60s',
    englishName: 'Liquid 1960s Poster & Swirl',
    tagline: 'Typographies fondantes, vagues kaléidoscopiques et vibrations chromatiques',
    era: '1965 — 1972 · Revival Indie',
    category: 'art-movements',
    categoryLabel: 'Mouvements Graphiques',
    aspect: 'portrait',
    accentColor: '#ec4899',
    image: '/images/design/real/psychedelic-60s-1.jpg',
    images: [
          {
                "src": "/images/design/real/psychedelic-60s-1.jpg",
                "caption": "Psychedelic Typography Poster"
          },
          {
                "src": "/images/design/real/psychedelic-60s-2.jpg",
                "caption": "ART & ARTISTS: Psychedelic Graphics of the 1960s – part 2"
          },
          {
                "src": "/images/design/real/psychedelic-60s-3.webp",
                "caption": "Psychedelic Graphic Design: A Guide to the Mind-Bending Art of the ..."
          },
          {
                "src": "/images/design/real/psychedelic-60s-4.jpg",
                "caption": "The Original Psychedelic Renaissance: Exploring 1960s Concert Posters ..."
          },
          {
                "src": "/images/design/real/psychedelic-60s-5.jpg",
                "caption": "Épinglé sur Typography & Lettering"
          },
          {
                "src": "/images/design/real/psychedelic-60s-6.jpg",
                "caption": "Psychedelic style in graphic design - Retroavangarda"
          },
          {
                "src": "/images/design/real/psychedelic-60s-7.webp",
                "caption": "Psychedelic Graphic Design: A Guide to the Mind-Bending Art of the ..."
          },
          {
                "src": "/images/design/real/psychedelic-60s-8.jpg",
                "caption": "60S Psychedelic Design _ Graphisme psychédélique – QXJHZ"
          }
    ],
    summary:
      'Héritier des affiches rock de San Francisco (Wes Wilson, Victor Moscoso), le style Psychédélique 60s fait onduler la couleur et les lettres dans des courbes liquides à haute vibration optique.',
    principles: [
      'Couleurs complémentaires de même luminosité créant une vibration visuelle',
      'Courbes sinueuses fluides et typographies bulles organiques',
      'Symétries kaléidoscopiques et déformations SVG (feTurbulence)',
      'Chaleur analogique inspirée des sérigraphies de concerts',
    ],
    typography: 'Cooper Black / Fraunces Soft / Shrikhand / Recoleta',
    cssSignature: `.psyche-wave {
  background: linear-gradient(135deg, #4c1d95, #ec4899, #f97316, #facc15);
}`,
    keywords: ['1968', 'Sérigraphie', 'Ondulations', 'Vibration'],
    palette: [
      { name: 'Prune 68', hex: '#4c1d95' },
      { name: 'Rose Psyché', hex: '#ec4899' },
      { name: 'Mandarine', hex: '#f97316' },
      { name: 'Jaune Soleil', hex: '#facc15' },
    ],
    references: [
      {
        label: 'SFMOMA — Psychedelic Posters',
        url: 'https://www.sfmoma.org',
        kind: 'archive',
        note: 'Archives d’affiches psychédéliques de San Francisco',
      },
    ],
    useCases: ['Festivals de musique', 'Vinyles & labels', 'Brasseries artisanales', 'Mode vintage'],
  },
  {
    id: 'op-art',
    name: 'Op Art',
    englishName: 'Optical Illusion Geometry',
    tagline: 'Illusions optiques noir et blanc, moirés cinétiques et vertige géométrique',
    era: '1960s Vasarely & Riley → Web',
    category: 'art-movements',
    categoryLabel: 'Mouvements Graphiques',
    aspect: 'square',
    accentColor: '#e5e5e5',
    image: '/images/design/real/op-art-1.jpg',
    images: [
          {
                "src": "/images/design/real/op-art-1.jpg",
                "caption": "Victor Vasarely at Städel Museum | Victor vasarely, Op art, Optical ..."
          },
          {
                "src": "/images/design/real/op-art-2.jpg",
                "caption": "Pop Artist Victor Vasarely Black and White Optical Prints For Sale at ..."
          },
          {
                "src": "/images/design/real/op-art-3.jpg",
                "caption": "Zebrák | Victor vasarely, Op art, Art optical"
          },
          {
                "src": "/images/design/real/op-art-4.jpg",
                "caption": "Victor Vasarély, Sir-Ris, ca. 1957 | Artist: Victor Vasarely ..."
          },
          {
                "src": "/images/design/real/op-art-5.jpg",
                "caption": "Victor Vasarely: The art that tricks the eyes - BBC Culture"
          },
          {
                "src": "/images/design/real/op-art-6.jpg",
                "caption": "Victor Vasarely | Victor vasarely, Optical illusions art, Op art"
          },
          {
                "src": "/images/design/real/op-art-7.jpg",
                "caption": "Optical illusion in black and white | Premium Vector"
          },
          {
                "src": "/images/design/real/op-art-8.jpg",
                "caption": "Modern Black and White Optical Pop Art Lithographs by Victor Vasarely ..."
          }
    ],
    summary:
      'Inspiré de Victor Vasarely et Bridget Riley, l’Op Art exploite la répétition mathématique de lignes, damiers et rotations progressives pour créer une illusion de mouvement et de relief sur un écran plat.',
    principles: [
      'Contraste binaire pur noir (#0a0a0a) et blanc (#ffffff)',
      'Progressions géométriques (rotations, échelles, ondes) générées en SVG/CSS',
      'Effets de moiré réagissant subtilement au défilement',
      'Précision mathématique hypnotique sans aucun effet 3D classique',
    ],
    typography: 'Helvetica / Univers / Space Grotesk / Inter',
    cssSignature: `.op-stripes {
  background: repeating-linear-gradient(45deg, #0a0a0a 0 12px, #fff 12px 24px);
}`,
    keywords: ['Vasarely', 'Bridget Riley', 'Moiré', 'Illusion'],
    palette: [
      { name: 'Noir Optique', hex: '#0a0a0a' },
      { name: 'Blanc Pur', hex: '#ffffff' },
      { name: 'Gris Moiré', hex: '#737373' },
      { name: 'Gris Clair', hex: '#d4d4d4' },
    ],
    references: [
      {
        label: 'Fondation Vasarely',
        url: 'https://www.fondationvasarely.org',
        kind: 'archive',
        note: 'Œuvres et principes cinétiques du maître de l’Op Art',
      },
    ],
    useCases: ['Expositions & galeries', 'Architecture', 'Mode monochrome', 'Studios génératifs'],
  },
  {
    id: 'ultra-minimalism',
    name: 'Minimalisme Extrême',
    englishName: 'Radical Negative Space',
    tagline: '90% d’espace blanc, un mot, un point, une épure silencieuse absolue',
    era: 'Intemporel → Portfolios Auteurs',
    category: 'editorial-minimal',
    categoryLabel: 'Éditorial & Grilles',
    aspect: 'landscape',
    accentColor: '#a3a3a3',
    image: '/images/design/real/ultra-minimalism-1.png',
    images: [
          {
                "src": "/images/design/real/ultra-minimalism-1.png",
                "caption": "8 minimalist website design examples | Webflow Blog"
          },
          {
                "src": "/images/design/real/ultra-minimalism-2.jpg",
                "caption": "Minimalist Website Layout , 26+ Best Minimalist Websites For ..."
          },
          {
                "src": "/images/design/real/ultra-minimalism-3.jpg",
                "caption": "Minimalist UX Design Principles | UITOP"
          },
          {
                "src": "/images/design/real/ultra-minimalism-4.jpg",
                "caption": "What Is White Space In Web Design? How To Use It And Examples | Hook Agency"
          },
          {
                "src": "/images/design/real/ultra-minimalism-5.webp",
                "caption": "Ultra Minimal (White) Template | NextNeural Site Builder"
          },
          {
                "src": "/images/design/real/ultra-minimalism-6.jpg",
                "caption": "30 Beautiful Examples of Minimal Web Design for Inspiration & Ideas ..."
          },
          {
                "src": "/images/design/real/ultra-minimalism-7.jpg",
                "caption": "Best White site Designs at Jim Pardo blog"
          },
          {
                "src": "/images/design/real/ultra-minimalism-8.jpg",
                "caption": "20 Beautiful Examples of Ultra-Minimalism in Web Design"
          }
    ],
    summary:
      'Poussant le « Less is more » à sa limite ultime, le Minimalisme Extrême supprime cartes, icônes, bordures et couleurs pour ne laisser subsister qu’une typographie souveraine dans un vaste champ vide.',
    principles: [
      'Jusqu’à 85–90% de surface vierge autour du contenu essentiel',
      'Une seule famille typographique et deux tailles maximum',
      'Absence totale d’éléments décoratifs ou de widgets secondaires',
      'Chaque pixel présent doit justifier son existence',
    ],
    typography: 'Neue Haas Grotesk / Inter / Garamond / Times',
    cssSignature: `.ultra-min {
  background: #fafafa;
  color: #111;
  padding: 18vh 10vw;
}`,
    keywords: ['Épure', 'Vide', 'Silence', 'Essentiel'],
    palette: [
      { name: 'Blanc Galerie', hex: '#fafafa' },
      { name: 'Encre Unique', hex: '#111111' },
      { name: 'Gris Murmure', hex: '#a3a3a3' },
      { name: 'Filet Fin', hex: '#e5e5e5' },
    ],
    references: [
      {
        label: 'Minimal Gallery',
        url: 'https://minimal.gallery',
        kind: 'archive',
        note: 'Sélection rigoureuse des sites web les plus épurés du monde',
      },
    ],
    useCases: ['Architectes', 'Photographes d’art', 'Écrivains', 'Studios de marque'],
  },
  {
    id: 'maximalism',
    name: 'Maximalisme',
    englishName: 'More Is More Layered Abundance',
    tagline: 'Abondance assumée, chocs d’échelles, motifs empilés et exubérance visuelle',
    era: '2021 → Contre-Minimalisme',
    category: 'experimental-motion',
    categoryLabel: 'Expérimental & Motion',
    aspect: 'portrait',
    accentColor: '#facc15',
    image: '/images/design/real/maximalism-1.jpg',
    images: [
          {
                "src": "/images/design/real/maximalism-1.jpg",
                "caption": "Free Vector | Maximalism landing page template design"
          },
          {
                "src": "/images/design/real/maximalism-2.webp",
                "caption": "The Pros And Cons Of Different Web Design Styles - My Website Design Site"
          },
          {
                "src": "/images/design/real/maximalism-3.png",
                "caption": "10 inspiring examples of maximalism | Webflow Blog"
          },
          {
                "src": "/images/design/real/maximalism-4.jpg",
                "caption": "The Return of Maximalism: Bold and Dynamic Web Design Trends for 2024 ..."
          },
          {
                "src": "/images/design/real/maximalism-5.jpg",
                "caption": "Maximalism in Graphic Design"
          },
          {
                "src": "/images/design/real/maximalism-6.jpg",
                "caption": "Bold Maximalism Collage with Green Lips and Colorful Abstract Elements ..."
          },
          {
                "src": "/images/design/real/maximalism-7.jpg",
                "caption": "Top 10 Modern Graphic Design Trends [2026 Update]"
          },
          {
                "src": "/images/design/real/maximalism-8.png",
                "caption": "Design trend for 2023: Maximalism"
          }
    ],
    summary:
      'À l’opposé exact de la retenue minimaliste, le Maximalisme remplit chaque recoin de couleurs riches, de motifs superposés, de stickers et de typographies monumentales pour créer un univers exubérant.',
    principles: [
      'Superposition assumée de motifs, formes, textures et photographies',
      'Palettes riches de 5 à 8 couleurs saturées orchestrées ensemble',
      'Contrastes d’échelles spectaculaires entre géant et microscopique',
      'Sens de la fête, de la générosité et du storytelling abondant',
    ],
    typography: 'Syne / Cooper Black / Archivo Black / Fraunces',
    cssSignature: `.max-hero {
  background: #1e1b4b;
  border: 6px solid #facc15;
}`,
    keywords: ['More Is More', 'Exubérance', 'Couches', 'Couleur'],
    palette: [
      { name: 'Indigo Profond', hex: '#1e1b4b' },
      { name: 'Jaune Festival', hex: '#facc15' },
      { name: 'Rose Vif', hex: '#ec4899' },
      { name: 'Cyan Éclat', hex: '#22d3ee' },
    ],
    references: [
      {
        label: 'Awwwards — Colorful & Bold',
        url: 'https://www.awwwards.com/websites/colorful/',
        kind: 'archive',
        note: 'Sites web maximalistes et hautement chromatiques primés',
      },
    ],
    useCases: ['Festivals & culture', 'Mode audacieuse', 'Boissons craft', 'Studios d’animation'],
  },
  {
    id: 'isometric-ui',
    name: 'Isometric UI',
    englishName: '2.5D Axonometric Architecture',
    tagline: 'Blocs et schémas en projection 30°, micro-villes et systèmes visuels 2.5D',
    era: '2017 → SaaS & Infographie',
    category: 'spatial-3d',
    categoryLabel: 'Spatial, Verre & 3D',
    aspect: 'landscape',
    accentColor: '#38bdf8',
    image: '/images/design/real/isometric-ui-1.webp',
    images: [
          {
                "src": "/images/design/real/isometric-ui-1.webp",
                "caption": "Isometric AI Kit by Victor Studios on Dribbble"
          },
          {
                "src": "/images/design/real/isometric-ui-2.webp",
                "caption": "Isometric Web UI by Venusha Dilshan on Dribbble"
          },
          {
                "src": "/images/design/real/isometric-ui-3.webp",
                "caption": "Isometric 3D UI UX Illustration by rastovicfilip on Dribbble"
          },
          {
                "src": "/images/design/real/isometric-ui-4.webp",
                "caption": "3D UI illustration by zahrahoseinzadeh on Dribbble"
          },
          {
                "src": "/images/design/real/isometric-ui-5.webp",
                "caption": "Isometric AI Kit by Victor Studios on Dribbble"
          },
          {
                "src": "/images/design/real/isometric-ui-6.webp",
                "caption": "Animated Isometric UI Illustrations by Alexander Vilinskyy on Dribbble"
          },
          {
                "src": "/images/design/real/isometric-ui-7.webp",
                "caption": "3D Web Isometric Illustration by Rafana Promi for Maqaw Design Agency ..."
          },
          {
                "src": "/images/design/real/isometric-ui-8.webp",
                "caption": "Isometric UI by Naveen on Dribbble"
          }
    ],
    summary:
      'La projection isométrique (axes à 30° sans point de fuite) permet de représenter des architectures cloud, des villes miniatures ou des flux de données avec une clarté géométrique ludique et immédiatement lisible.',
    principles: [
      'Angles stricts à 30° garantissant des faces cohérentes sans distorsion',
      'Trois valeurs de luminosité par couleur (dessus clair, gauche moyen, droite sombre)',
      'Empilement de couches expliquant des architectures complexes',
      'Rendu léger en SVG vectoriel ou CSS 3D transform',
    ],
    typography: 'Space Grotesk / Inter / JetBrains Mono',
    cssSignature: `.iso-plane {
  transform: rotateX(55deg) rotateZ(-45deg);
  transform-style: preserve-3d;
}`,
    keywords: ['Projection 30°', '2.5D', 'Architecture Cloud', 'Axonométrie'],
    palette: [
      { name: 'Nuit Ardoise', hex: '#0f172a' },
      { name: 'Cyan Bloc', hex: '#38bdf8' },
      { name: 'Violet Cube', hex: '#a78bfa' },
      { name: 'Émeraude Tour', hex: '#34d399' },
    ],
    references: [
      {
        label: 'Isometric Love',
        url: 'https://www.isometriclove.com',
        kind: 'archive',
        note: 'Galerie inspirante d’illustrations et interfaces isométriques',
      },
    ],
    useCases: ['Infrastructure cloud', 'Logistique & villes', 'Jeux de gestion', 'Infographies SaaS'],
  },
  {
    id: 'scrollytelling',
    name: 'Scrollytelling',
    englishName: 'Scroll-Driven Interactive Narrative',
    tagline: 'Récit éditorial chapitré où le défilement pilote données, cartes et scènes',
    era: '2012 Snow Fall → NYT & Pudding',
    category: 'experimental-motion',
    categoryLabel: 'Expérimental & Motion',
    aspect: 'portrait',
    accentColor: '#38bdf8',
    image: '/images/design/real/scrollytelling-1.webp',
    images: [
          {
                "src": "/images/design/real/scrollytelling-1.webp",
                "caption": "21 Scrollytelling Website Examples That Turn Scrolling Into Storytelling"
          },
          {
                "src": "/images/design/real/scrollytelling-2.png",
                "caption": "Scrollytelling Interactive Projects :: Photos, videos, logos ..."
          },
          {
                "src": "/images/design/real/scrollytelling-3.webp",
                "caption": "Scrollytelling – How to Tell Stories Through Scrollable Content to ..."
          },
          {
                "src": "/images/design/real/scrollytelling-4.webp",
                "caption": "Scrollytelling Design – Khi Cuộn Trang Không Còn Chỉ Là Để Xem Nội Dung ..."
          },
          {
                "src": "/images/design/real/scrollytelling-5.png",
                "caption": "Introducing scrollytelling: the future of immersive data storytelling ..."
          },
          {
                "src": "/images/design/real/scrollytelling-6.jpg",
                "caption": "Scroll + Storytelling = ¡Scrollytelling!💥 | Adriana Caballero"
          },
          {
                "src": "/images/design/real/scrollytelling-7.jpg",
                "caption": "Scrollytelling Page Builder - Create immersive scroll-driven pages and ..."
          },
          {
                "src": "/images/design/real/scrollytelling-8.png",
                "caption": "10 best scrollytelling examples to inspire your 2026 content - Maglr"
          }
    ],
    summary:
      'Inauguré par « Snow Fall » du New York Times et perfectionné par The Pudding, le Scrollytelling transforme le simple geste de scroller en télécommande narrative qui fait évoluer graphiques, photos et chapitres.',
    principles: [
      'Scène visuelle épinglée (position: sticky) pendant que le texte défile par étapes',
      'Transitions fluides d’un état de donnée au suivant à chaque seuil de scroll',
      'Rythme cinématographique alternant texte court et respirations visuelles',
      'Repères de progression discrets (chapitres, barre de lecture)',
    ],
    typography: 'Cormorant Garamond / Georgia / Inter / JetBrains Mono',
    cssSignature: `.scrolly-visual {
  position: sticky;
  top: 0;
  height: 100vh;
}`,
    keywords: ['Sticky', 'Narration', 'Snow Fall', 'Chapitres'],
    palette: [
      { name: 'Nuit Récit', hex: '#0c1017' },
      { name: 'Cyan Chapitre', hex: '#38bdf8' },
      { name: 'Surface Carte', hex: '#151b26' },
      { name: 'Blanc Texte', hex: '#f8fafc' },
    ],
    references: [
      {
        label: 'The Pudding',
        url: 'https://pudding.cool',
        kind: 'site',
        note: 'La référence absolue en essais visuels et scrollytelling data',
      },
      {
        label: 'Scrollama (JS Library)',
        url: 'https://github.com/russellsamora/scrollama',
        kind: 'tool',
        note: 'Bibliothèque légère utilisant IntersectionObserver pour le scrollytelling',
      },
    ],
    useCases: ['Grands reportages', 'Rapports annuels', 'Études de cas', 'Lancements produits'],
  },
  {
    id: 'parallax-immersion',
    name: 'Parallax Immersion',
    englishName: 'Multi-Layer Depth Scrolling',
    tagline: 'Plans superposés défilant à vitesses différentielles pour une profondeur théâtrale',
    era: '2011 → Cinéma Web',
    category: 'experimental-motion',
    categoryLabel: 'Expérimental & Motion',
    aspect: 'landscape',
    accentColor: '#818cf8',
    image: '/images/design/real/parallax-immersion-1.png',
    images: [
          {
                "src": "/images/design/real/parallax-immersion-1.png",
                "caption": "What is Parallax scrolling effect? - IONOS"
          },
          {
                "src": "/images/design/real/parallax-immersion-2.jpg",
                "caption": "GitHub - personalUseHossain/Firewatch-Parallax-Website · GitHub"
          },
          {
                "src": "/images/design/real/parallax-immersion-3.jpg",
                "caption": "Fire Watch Game website, with an awesome parallax and illustrative look ..."
          },
          {
                "src": "/images/design/real/parallax-immersion-4.jpg",
                "caption": "20 parallax website examples you’ll love scrolling through"
          },
          {
                "src": "/images/design/real/parallax-immersion-5.png",
                "caption": "40 parallax effect examples and best practices - Justinmind"
          },
          {
                "src": "/images/design/real/parallax-immersion-6.jpg",
                "caption": "10+ Examples of the Parallax Scrolling in Web Design for Inspiration ..."
          },
          {
                "src": "/images/design/real/parallax-immersion-7.jpg",
                "caption": "37 Amazing Parallax CSS Website Examples That will Blow Your Mind"
          },
          {
                "src": "/images/design/real/parallax-immersion-8.jpg",
                "caption": "Firewatch Demo : Scroll Magic Parallax based Row in Elementor Page ..."
          }
    ],
    summary:
      'Inspiré de la caméra multiplane de Disney et des jeux 2D, le Parallax Immersion anime l’arrière-plan plus lentement que le premier plan, donnant une sensation immédiate d’espace et de relief.',
    principles: [
      '3 à 5 plans de profondeur à vitesses échelonnées (0.2×, 0.5×, 1.0×)',
      'Animations exclusivement sur transform: translate3d pour rester à 60fps',
      'Respect impératif de prefers-reduced-motion pour le confort utilisateur',
      'Cadrages paysagers ou architecturaux tirant parti de la perspective',
    ],
    typography: 'Space Grotesk / Cormorant Garamond / Inter',
    cssSignature: `.parallax-layer {
  will-change: transform;
  transform: translate3d(0, calc(var(--scroll) * 0.35px), 0);
}`,
    keywords: ['Multiplane', 'Profondeur', '60fps', 'Cinématique'],
    palette: [
      { name: 'Ciel Nuit', hex: '#0f172a' },
      { name: 'Indigo Plan', hex: '#4338ca' },
      { name: 'Lune Chaude', hex: '#fde68a' },
      { name: 'Premier Plan', hex: '#090d1a' },
    ],
    references: [
      {
        label: 'Firewatch Website',
        url: 'https://www.firewatchgame.com',
        kind: 'site',
        note: 'L’exemple historique le plus célèbre de parallaxe multicouche',
      },
    ],
    useCases: ['Jeux vidéo', 'Tourisme & nature', 'Lancements narratifs', 'Portfolios'],
  },
  {
    id: 'split-screen',
    name: 'Split-Screen',
    englishName: 'Dual-Pane Asymmetric Layout',
    tagline: 'Écran scindé en deux univers contrastés, fixe d’un côté et défilant de l’autre',
    era: '2016 → Standard Éditorial',
    category: 'editorial-minimal',
    categoryLabel: 'Éditorial & Grilles',
    aspect: 'landscape',
    accentColor: '#e11d48',
    image: '/images/design/real/split-screen-1.jpg',
    images: [
          {
                "src": "/images/design/real/split-screen-1.jpg",
                "caption": "Split Screen Layout In Use: 20 Best Examples – FUISMA"
          },
          {
                "src": "/images/design/real/split-screen-2.jpg",
                "caption": "20 Examples of Vertical Split-Screen Layout in Web Design | Split ..."
          },
          {
                "src": "/images/design/real/split-screen-3.png",
                "caption": "Design de la mise en page de l'UI : principes et exemples pour le web ..."
          },
          {
                "src": "/images/design/real/split-screen-4.jpg",
                "caption": "10 Beautifully Designed Examples of Split Screen Layouts in Web Design ..."
          },
          {
                "src": "/images/design/real/split-screen-5.jpg",
                "caption": "15 Stunning Website Layout Examples & Ideas That Work"
          },
          {
                "src": "/images/design/real/split-screen-6.jpg",
                "caption": "10 Beautifully Designed Examples of Split Screen Layouts in Web Design ..."
          },
          {
                "src": "/images/design/real/split-screen-7.png",
                "caption": "Website Layout Split Screen _ 30 Best Website Layout Examples and Ideas ..."
          },
          {
                "src": "/images/design/real/split-screen-8.jpg",
                "caption": "Split Screen Layout Examples | Css Split Screen Layout – FPFMC"
          }
    ],
    summary:
      'Le Split-Screen coupe le viewport en deux moitiés égales ou asymétriques (40/60) : l’une reste ancrée pour poser le contexte ou la navigation, tandis que l’autre fait défiler visuels et produits.',
    principles: [
      'Contraste fort entre les deux volets (sombre/clair ou texte/image)',
      'Colonne de gauche en position: sticky pendant le scroll de droite',
      'Repère central net structurant la lecture en face-à-face',
      'Bascule naturelle en pile verticale sur mobile',
    ],
    typography: 'Cormorant Garamond / Space Grotesk / Inter',
    cssSignature: `.split-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
}
.split-left { position: sticky; top: 0; height: 100vh; }`,
    keywords: ['50/50', 'Sticky', 'Contraste', 'Face-à-Face'],
    palette: [
      { name: 'Noir Gauche', hex: '#111111' },
      { name: 'Ivoire Droite', hex: '#f5efe6' },
      { name: 'Carmin Pivot', hex: '#e11d48' },
      { name: 'Pierre', hex: '#a8a29e' },
    ],
    references: [
      {
        label: 'SiteInspire — Split Screen',
        url: 'https://www.siteinspire.com',
        kind: 'archive',
        note: 'Exemples d’architectures web en double volet',
      },
    ],
    useCases: ['E-commerce mode', 'Comparatifs produits', 'Portfolios projets', 'Biographies'],
  },
  {
    id: 'horizontal-scroll',
    name: 'Horizontal Scroll',
    englishName: 'Lateral Cinema Gallery',
    tagline: 'Galerie latérale sur l’axe X rompant la monotonie du défilement vertical',
    era: '2018 → Galeries & Musées',
    category: 'experimental-motion',
    categoryLabel: 'Expérimental & Motion',
    aspect: 'landscape',
    accentColor: '#818cf8',
    image: '/images/design/real/horizontal-scroll-1.png',
    images: [
          {
                "src": "/images/design/real/horizontal-scroll-1.png",
                "caption": "Image gallery horizontal scrolling - Maggie Rose for web design ..."
          },
          {
                "src": "/images/design/real/horizontal-scroll-2.png",
                "caption": "Horizontal scroll with parallax - Awwwards"
          },
          {
                "src": "/images/design/real/horizontal-scroll-3.png",
                "caption": "Horizontal scroll - Awwwards"
          },
          {
                "src": "/images/design/real/horizontal-scroll-4.png",
                "caption": "Horizontal gallery - Awwwards"
          },
          {
                "src": "/images/design/real/horizontal-scroll-5.jpg",
                "caption": "Immersive horizontal scroll gallery - Awwwards"
          },
          {
                "src": "/images/design/real/horizontal-scroll-6.jpg",
                "caption": "Best Horizontal Scrolling Websites of 2026 | 16 Inspiring Examples"
          },
          {
                "src": "/images/design/real/horizontal-scroll-7.png",
                "caption": "Horizontal Gallery - Awwwards"
          },
          {
                "src": "/images/design/real/horizontal-scroll-8.jpg",
                "caption": "Horizontal scroll gallery - Awwwards"
          }
    ],
    summary:
      'Comme une visite de galerie d’art où l’on longe un mur d’œuvres, le Horizontal Scroll fait glisser les cartes latéralement avec une barre de progression claire et un magnétisme doux (scroll-snap).',
    principles: [
      'Défilement fluide sur l’axe X couplé à la molette et au glisser-déposer',
      'Indicateur de progression horizontale permanent pour situer le visiteur',
      'Magnétisme doux (scroll-snap-type: x mandatory) sur chaque œuvre',
      'Idéal pour frises chronologiques, lookbooks et expositions photo',
    ],
    typography: 'Cormorant Garamond / Neue Haas Grotesk / JetBrains Mono',
    cssSignature: `.horizontal-track {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  gap: 24px;
}`,
    keywords: ['Axe X', 'Galerie', 'Scroll-Snap', 'Exposition'],
    palette: [
      { name: 'Obsidienne', hex: '#0d0f14' },
      { name: 'Indigo Actif', hex: '#818cf8' },
      { name: 'Ardoise Carte', hex: '#1e293b' },
      { name: 'Blanc Titre', hex: '#f8fafc' },
    ],
    references: [
      {
        label: 'Codrops — Horizontal Scroll',
        url: 'https://tympanus.net/codrops/?s=horizontal+scroll',
        kind: 'article',
        note: 'Démos et techniques modernes de galeries horizontales fluides',
      },
    ],
    useCases: ['Expositions photo', 'Frises chronologiques', 'Lookbooks mode', 'Portfolios cinéma'],
  },
  {
    id: 'infinite-canvas',
    name: 'Spatial Canvas (Infinite)',
    englishName: 'Zoomable & Pannable Freeform Board',
    tagline: 'Tableau infini zoomable et déplaçable librement (Figma / Miro / Kinopio)',
    era: '2019 → Outils de Pensée',
    category: 'spatial-3d',
    categoryLabel: 'Spatial, Verre & 3D',
    aspect: 'landscape',
    accentColor: '#38bdf8',
    image: '/images/design/real/infinite-canvas-1.webp',
    images: [
          {
                "src": "/images/design/real/infinite-canvas-1.webp",
                "caption": "Mental Canvas Draw - Graphics & Design App | MWM"
          },
          {
                "src": "/images/design/real/infinite-canvas-2.png",
                "caption": "Universe VR App Spatial UI Concept Design | Figma"
          },
          {
                "src": "/images/design/real/infinite-canvas-3.png",
                "caption": "Universe VR App Spatial UI Concept Design | Figma"
          },
          {
                "src": "/images/design/real/infinite-canvas-4.jpg",
                "caption": "Space App UI Design on Behance"
          },
          {
                "src": "/images/design/real/infinite-canvas-5.png",
                "caption": "Universe VR App Spatial UI Concept Design | Figma"
          },
          {
                "src": "/images/design/real/infinite-canvas-6.jpg",
                "caption": "Spatial UI Design by Anna A. | Figma"
          },
          {
                "src": "/images/design/real/infinite-canvas-7.png",
                "caption": "Infinite Canvas Whiteboard For Design"
          },
          {
                "src": "/images/design/real/infinite-canvas-8.jpg",
                "caption": "Spatial UI Design by Anna A. | Figma"
          }
    ],
    summary:
      'Brisant totalement le modèle documentaire linéaire, l’Infinite Canvas offre un plan 2D sans limites sur fond de grille à points, où l’on navigue par zoom, panoramique et connexions visuelles.',
    principles: [
      'Arrière-plan en grille de points réactive au niveau de zoom',
      'Navigation directe par pan (glisser) et zoom (Ctrl + molette / pincement)',
      'Nœuds reliés par des courbes de Bézier et mini-contrôle de zoom flottant',
      'Sensation d’atelier physique où l’on étale ses idées dans l’espace',
    ],
    typography: 'Inter / JetBrains Mono / Space Grotesk',
    cssSignature: `.canvas-dots {
  background-image: radial-gradient(rgba(100,116,139,0.45) 1.4px, transparent 1.4px);
  background-size: 28px 28px;
}`,
    keywords: ['Zoom & Pan', 'Nœuds', 'Grille Points', 'Atelier'],
    palette: [
      { name: 'Fond Atelier', hex: '#0b0d13' },
      { name: 'Cyan Nœud', hex: '#38bdf8' },
      { name: 'Violet Lien', hex: '#a855f7' },
      { name: 'Émeraude Tag', hex: '#10b981' },
    ],
    references: [
      {
        label: 'tldraw',
        url: 'https://www.tldraw.com',
        kind: 'site',
        note: 'Moteur open-source exemplaire de canvas infini fluide',
      },
      {
        label: 'Infinite Canvas — Steve Ruiz',
        url: 'https://infinitecanvas.tools',
        kind: 'archive',
        note: 'Répertoire dédié aux interfaces et outils basés sur le canvas infini',
      },
    ],
    useCases: ['Outils collaboratifs', 'Moodboards spatiaux', 'Cartes mentales', 'Portfolios explorables'],
  },
  {
    id: 'dot-matrix',
    name: 'Dot-Matrix (Nothing)',
    englishName: 'LED Dot-Matrix & Glyph UI',
    tagline: 'Matrices de points LED, typographie pointillée et minimalisme technologique',
    era: '2021 → Nothing OS',
    category: 'brutalist-tech',
    categoryLabel: 'Brutalisme & Tech',
    aspect: 'square',
    accentColor: '#ef4444',
    image: '/images/design/real/dot-matrix-1.jpg',
    images: [
          {
                "src": "/images/design/real/dot-matrix-1.jpg",
                "caption": "Nothing OS 4.0 Wishlist: All The Features I'm Hoping For | Beebom Gadgets"
          },
          {
                "src": "/images/design/real/dot-matrix-2.jpg",
                "caption": "Nothing OS 3.0 to bring AI-powered features, performance improvements ..."
          },
          {
                "src": "/images/design/real/dot-matrix-3.webp",
                "caption": "All the New Features in Nothing OS 2.0 | Beebom"
          },
          {
                "src": "/images/design/real/dot-matrix-4.jpg",
                "caption": "PHONE (2) - Nothing"
          },
          {
                "src": "/images/design/real/dot-matrix-5.jpg",
                "caption": "Nothing OS 3.0 hands-on: Dot matrix re-reloaded"
          },
          {
                "src": "/images/design/real/dot-matrix-6.jpg",
                "caption": "Nothing OS 3.0 with lockscreen customisation, interactive dot ..."
          },
          {
                "src": "/images/design/real/dot-matrix-7.jpg",
                "caption": "NThing UI: Brings the NothingOS aesthetic to Windows - NothingTec"
          },
          {
                "src": "/images/design/real/dot-matrix-8.jpg",
                "caption": "Widgets for Nothing OS: Redesigned : r/NOTHING"
          }
    ],
    summary:
      'Remis au goût du jour par Nothing Tech, le style Dot-Matrix réinterprète les afficheurs de gare et les matrices LED en un langage ultra-moderne : points blancs sur noir profond ponctués d’un unique rouge signal.',
    principles: [
      'Typographies et icônes dessinées exclusivement sur une trame de points ronds',
      'Palette réduite à l’os : noir mat, blanc pur, gris éteint et rouge LED',
      'Widgets géométriques circulaires et pillules d’état',
      'Esthétique transparente et industrielle immédiatement reconnaissable',
    ],
    typography: 'Ndot / DotGothic16 / JetBrains Mono / Inter',
    cssSignature: `.dot-matrix-bg {
  background-color: #09090b;
  background-image: radial-gradient(#334155 1.5px, transparent 1.5px);
  background-size: 16px 16px;
}`,
    keywords: ['Nothing OS', 'LED', 'Matrice Points', 'Rouge Signal'],
    palette: [
      { name: 'Noir LED', hex: '#09090b' },
      { name: 'Point Blanc', hex: '#f8fafc' },
      { name: 'Rouge Glyph', hex: '#ef4444' },
      { name: 'Point Éteint', hex: '#334155' },
    ],
    references: [
      {
        label: 'Nothing Tech',
        url: 'https://nothing.tech',
        kind: 'site',
        note: 'Créateur du langage graphique Dot-Matrix contemporain',
      },
    ],
    useCases: ['Hardware & audio', 'Widgets mobiles', 'Sites tech minimalistes', 'Montres & horlogerie'],
  },
  {
    id: 'glitch-art',
    name: 'Glitch Art',
    englishName: 'Chromatic Aberration & Datamosh',
    tagline: 'Séparation RGB, tranches décalées et esthétique de la panne numérique',
    era: '2000s → Cyberculture',
    category: 'experimental-motion',
    categoryLabel: 'Expérimental & Motion',
    aspect: 'landscape',
    accentColor: '#f43f5e',
    image: '/images/design/real/glitch-art-1.jpg',
    images: [
          {
                "src": "/images/design/real/glitch-art-1.jpg",
                "caption": "Rgb Glitch Design With Chromatic Aberrations And Broken Lines ..."
          },
          {
                "src": "/images/design/real/glitch-art-2.jpg",
                "caption": "DNA on Behance | Cyberpunk art, Glitch art, Graphic design posters"
          },
          {
                "src": "/images/design/real/glitch-art-3.jpg",
                "caption": "Page 2 | Glitch design Images - Free Download on Magnific (formerly ..."
          },
          {
                "src": "/images/design/real/glitch-art-4.jpg",
                "caption": "Digital glitch art image is an explosion of vibrant neon colors and ..."
          },
          {
                "src": "/images/design/real/glitch-art-5.jpg",
                "caption": "PLAYTIME_002 - Misia Clive | Abstract colorful glitch art poster ..."
          },
          {
                "src": "/images/design/real/glitch-art-6.jpg",
                "caption": "Premium PSD | Glitch Game Poster With Distorted Graphics and Abstract ..."
          },
          {
                "src": "/images/design/real/glitch-art-7.jpg",
                "caption": "GLITCH POSTER on Behance"
          },
          {
                "src": "/images/design/real/glitch-art-8.png",
                "caption": "Chromatic Posters - Series on Behance | Glitch art, Futuristic art, Artist"
          }
    ],
    summary:
      'Le Glitch Art sublime l’erreur informatique : décalage des canaux Rouge/Cyan, tranches d’images découpées par clip-path et artefacts de compression utilisés avec parcimonie pour créer une tension électrique.',
    principles: [
      'Aberration chromatique en dédoublant les canaux cyan (#22d3ee) et rouge (#f43f5e)',
      'Découpages horizontaux rapides (clip-path: inset()) au survol ou par impulsions',
      'Fonds noirs profonds maximisant l’impact des éclats lumineux',
      'Utilisation dosée en micro-impulsions pour ne pas fatiguer l’œil',
    ],
    typography: 'Space Grotesk Bold / JetBrains Mono / Rubik Glitch',
    cssSignature: `.glitch-text {
  text-shadow: -3px 0 #22d3ee, 3px 0 #f43f5e;
}`,
    keywords: ['RGB Split', 'Datamosh', 'Artefacts', 'Tension'],
    palette: [
      { name: 'Noir Signal', hex: '#07070b' },
      { name: 'Cyan Canal', hex: '#22d3ee' },
      { name: 'Rouge Canal', hex: '#f43f5e' },
      { name: 'Blanc Cœur', hex: '#ffffff' },
    ],
    references: [
      {
        label: 'Photomosh',
        url: 'https://photomosh.com',
        kind: 'tool',
        note: 'Outil web gratuit pour créer des effets glitch, RGB split et scanlines',
      },
    ],
    useCases: ['Cybersécurité', 'Jeux vidéo', 'Musique électronique', 'Teasers créatifs'],
  },
  {
    id: 'cyberpunk-ui',
    name: 'Cyberpunk UI',
    englishName: 'High-Tech Dystopian Chamfer UI',
    tagline: 'Découpes biseautées à 45°, jaune acide, cyan néon et esthétique Night City',
    era: '1982 Blade Runner → 2077',
    category: 'brutalist-tech',
    categoryLabel: 'Brutalisme & Tech',
    aspect: 'landscape',
    accentColor: '#facc15',
    image: '/images/design/real/cyberpunk-ui-1.jpg',
    images: [
          {
                "src": "/images/design/real/cyberpunk-ui-1.jpg",
                "caption": "Interface Exploration in Cyberpunk 2077"
          },
          {
                "src": "/images/design/real/cyberpunk-ui-2.webp",
                "caption": "Performance HUD Monitor at Cyberpunk 2077 Nexus - Mods and community"
          },
          {
                "src": "/images/design/real/cyberpunk-ui-3.jpg",
                "caption": "Cyberpunk 2077 — UX/UI Critique | Interface In Game"
          },
          {
                "src": "/images/design/real/cyberpunk-ui-4.jpg",
                "caption": "Interface Exploration in Cyberpunk 2077"
          },
          {
                "src": "/images/design/real/cyberpunk-ui-5.jpg",
                "caption": "Cyberpunk 2077 UI Concept on Behance"
          },
          {
                "src": "/images/design/real/cyberpunk-ui-6.jpg",
                "caption": "Interface Exploration in Cyberpunk 2077"
          },
          {
                "src": "/images/design/real/cyberpunk-ui-7.webp",
                "caption": "Performance HUD Monitor at Cyberpunk 2077 Nexus - Mods and community"
          },
          {
                "src": "/images/design/real/cyberpunk-ui-8.jpg",
                "caption": "Cyberpunk 2077 — UX/UI Critique | Interface In Game"
          }
    ],
    summary:
      'Codifié par Cyberpunk 2077 et Akira, le Cyberpunk UI remplace les coins arrondis par des chanfreins coupés à 45° (clip-path), des jauges segmentées et des contrastes jaune acide / cyan / rouge sur fond nuit.',
    principles: [
      'Coins coupés à 45° (chamfered corners) via clip-path: polygon()',
      'Palette haute tension : jaune cyber (#facc15), cyan électrique, rouge alerte',
      'Micro-étiquettes techniques, codes-barres et numéros de version',
      'Effets de survol nerveux et typographies angulaires',
    ],
    typography: 'Rajdhani / Orbitron / Space Grotesk / JetBrains Mono',
    cssSignature: `.cyber-panel {
  clip-path: polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px));
  border: 2px solid #facc15;
}`,
    keywords: ['Chanfreins 45°', 'Jaune Cyber', 'Dystopie', 'Néon'],
    palette: [
      { name: 'Nuit 2077', hex: '#090a0f' },
      { name: 'Jaune Cyber', hex: '#facc15' },
      { name: 'Cyan Breach', hex: '#06b6d4' },
      { name: 'Rouge Alerte', hex: '#f43f5e' },
    ],
    references: [
      {
        label: 'Augmented-UI',
        url: 'https://augmented-ui.com',
        kind: 'tool',
        note: 'Bibliothèque CSS dédiée aux découpes cyberpunk, chanfreins et cadres sci-fi',
      },
    ],
    useCases: ['Esport & gaming', 'Hardware PC', 'Expériences sci-fi', 'Événements tech'],
  },
  {
    id: 'solarpunk',
    name: 'Solarpunk',
    englishName: 'Botanical Eco-Optimist Futurism',
    tagline: 'Architecture solaire lumineuse, botanique dorée et futur écologique radieux',
    era: '2014 → Futurisme Écologique',
    category: 'art-movements',
    categoryLabel: 'Mouvements Graphiques',
    aspect: 'portrait',
    accentColor: '#15803d',
    image: '/images/design/real/solarpunk-1.jpg',
    images: [
          {
                "src": "/images/design/real/solarpunk-1.jpg",
                "caption": "Discover 73 solarpunk and fantasy landscape ideas in 2025 | fantasy art ..."
          },
          {
                "src": "/images/design/real/solarpunk-2.jpg",
                "caption": "Solarpunk – Aesthetics of Design"
          },
          {
                "src": "/images/design/real/solarpunk-3.png",
                "caption": "Solarpunk Arte: Uma Jornada Artística em um Futuro Sustentável em 2024 ..."
          },
          {
                "src": "/images/design/real/solarpunk-4.jpg",
                "caption": "An Overview of the Solarpunk Aesthetic | Sound of Life | Powered by KEF"
          },
          {
                "src": "/images/design/real/solarpunk-5.jpg",
                "caption": "solarpunk environment design в 2024 г | Пейзажи, Живописные пейзажи ..."
          },
          {
                "src": "/images/design/real/solarpunk-6.png",
                "caption": "Solarpunk by RasrGallery on DeviantArt"
          },
          {
                "src": "/images/design/real/solarpunk-7.jpg",
                "caption": "Eco-Friendly Solarpunk Architecture: Exoplanetary Design for a ..."
          },
          {
                "src": "/images/design/real/solarpunk-8.webp",
                "caption": "Solarpunk architecture - Surreal Solarpunk Habitat Unites Hu..."
          }
    ],
    summary:
      'Antidote lumineux au cyberpunk, le Solarpunk imagine un futur où énergies renouvelables, verre solaire et nature luxuriante cohabitent : arches Art Nouveau, vert forêt, or solaire et lumière chaude.',
    principles: [
      'Palette solaire chaleureuse : vert botanique, or ambré, crème lumineux',
      'Fusion de courbes organiques Art Nouveau et de géométrie solaire',
      'Lumière abondante, motifs de feuilles, vitraux et rayons géométriques',
      'Ton optimiste, accueillant et résolument humain',
    ],
    typography: 'Cormorant Garamond / Fraunces / Outfit / Plus Jakarta Sans',
    cssSignature: `.solar-card {
  background: linear-gradient(180deg, #fef3c7, #d9f99d);
  color: #14532d;
}`,
    keywords: ['Éco-Futur', 'Solaire', 'Botanique', 'Optimisme'],
    palette: [
      { name: 'Crème Solaire', hex: '#fef3c7' },
      { name: 'Or Ambré', hex: '#f59e0b' },
      { name: 'Vert Forêt', hex: '#14532d' },
      { name: 'Feuille Tendre', hex: '#d9f99d' },
    ],
    references: [
      {
        label: 'Aesthetics Wiki — Solarpunk',
        url: 'https://aesthetics.fandom.com/wiki/Solarpunk',
        kind: 'archive',
        note: 'Panorama culturel, architectural et graphique du mouvement Solarpunk',
      },
    ],
    useCases: ['Énergies renouvelables', 'Projets écologiques', 'Agriculture urbaine', 'Culture'],
  },
  {
    id: 'frutiger-metro',
    name: 'Frutiger Metro',
    englishName: 'Flat Vector Flourishes (2006–2012)',
    tagline: 'Vecteurs dynamiques plats, rubans colorés et énergie pop-urbaine 2008',
    era: '2006 — 2012 · Revival',
    category: 'pop-nostalgia',
    categoryLabel: 'Pop & Nostalgie',
    aspect: 'square',
    accentColor: '#84cc16',
    image: '/images/design/real/frutiger-metro-1.jpg',
    images: [
          {
                "src": "/images/design/real/frutiger-metro-1.jpg",
                "caption": "fruitger metro | 2000s wallpaper, Metro icons, Cool colorful backgrounds"
          },
          {
                "src": "/images/design/real/frutiger-metro-2.webp",
                "caption": "Frutiger Metro - Etsy"
          },
          {
                "src": "/images/design/real/frutiger-metro-3.jpg",
                "caption": "Frutiger Metro 🎶🎧 Also known as Flat Frutiger Aero or Vector Metro, is ..."
          },
          {
                "src": "/images/design/real/frutiger-metro-4.webp",
                "caption": "Frutiger Metro Grunge Vector Template (over 150 Assets for Logos ..."
          },
          {
                "src": "/images/design/real/frutiger-metro-5.jpg",
                "caption": "Discover 39 Frutiger Metro💿 and 2000s wallpaper ideas in 2025 | metro ..."
          },
          {
                "src": "/images/design/real/frutiger-metro-6.webp",
                "caption": "Frutiger Metro Grunge Vector Kit Vol 2 (over 400 Assets for Logos ..."
          },
          {
                "src": "/images/design/real/frutiger-metro-7.jpg",
                "caption": "frutiger metro afff | Metro icons, 2000s wallpaper, Funky art"
          },
          {
                "src": "/images/design/real/frutiger-metro-8.jpg",
                "caption": "180 Frutiger Metro ideas in 2025 | 2000s wallpaper, metro icons, funky art"
          }
    ],
    summary:
      'Cousin vectoriel et plat de Frutiger Aero (pubs iPod silhouettes, Xbox 360, MTV 2008), le Frutiger Metro fait jaillir des rubans fluides, des cercles concentriques et des courbes dynamiques sur fond blanc.',
    principles: [
      'Formes vectorielles plates et dynamiques traversant la page en diagonale',
      'Palette fraîche : vert pomme, cyan, magenta et noir silhouette',
      'Cercles superposés, flèches et volutes florales stylisées',
      'Énergie musicale et urbaine typique de la fin des années 2000',
    ],
    typography: 'Helvetica / Avant Garde / Century Gothic / Inter',
    cssSignature: `.metro-ribbon {
  background: linear-gradient(120deg, #84cc16, #06b6d4);
}`,
    keywords: ['Vecteur 2008', 'Rubans', 'iPod Era', 'Dynamique'],
    palette: [
      { name: 'Vert Pomme', hex: '#84cc16' },
      { name: 'Cyan Pop', hex: '#06b6d4' },
      { name: 'Magenta', hex: '#ec4899' },
      { name: 'Noir Silhouette', hex: '#111827' },
    ],
    references: [
      {
        label: 'CARI Institute — Frutiger Metro',
        url: 'https://cari.institute/aesthetics/frutiger-metro',
        kind: 'archive',
        note: 'Documentation visuelle officielle du style Frutiger Metro',
      },
    ],
    useCases: ['Projets musicaux', 'Culture 2000s', 'Affiches dynamiques', 'Apps jeunesse'],
  },
  {
    id: 'corporate-memphis',
    name: 'Corporate Memphis',
    englishName: 'Alegria Flat Vector Illustration',
    tagline: 'Illustrations vectorielles plates, proportions expressives et accessibilité SaaS',
    era: '2017 → Tech Grand Public',
    category: 'pop-nostalgia',
    categoryLabel: 'Pop & Nostalgie',
    aspect: 'landscape',
    accentColor: '#4f46e5',
    image: '/images/design/real/corporate-memphis-1.jpg',
    images: [
          {
                "src": "/images/design/real/corporate-memphis-1.jpg",
                "caption": "Memphis business illustration, company - modern outlined flat vector ..."
          },
          {
                "src": "/images/design/real/corporate-memphis-2.webp",
                "caption": "¿Sigue teniendo sentido usar el Corporate Memphis? | Javier Ballester"
          },
          {
                "src": "/images/design/real/corporate-memphis-3.jpg",
                "caption": "Memphis business illustration, company - modern outlined flat vector ..."
          },
          {
                "src": "/images/design/real/corporate-memphis-4.jpg",
                "caption": "Memphis business illustration, company - modern outlined flat vector ..."
          },
          {
                "src": "/images/design/real/corporate-memphis-5.jpg",
                "caption": "Corporate Memphis: Characteristics of featureless graphics"
          },
          {
                "src": "/images/design/real/corporate-memphis-6.jpg",
                "caption": "Memphis business illustration, company - modern outlined flat vector ..."
          },
          {
                "src": "/images/design/real/corporate-memphis-7.jpg",
                "caption": "Memphis Business :: Behance"
          },
          {
                "src": "/images/design/real/corporate-memphis-8.jpg",
                "caption": "Memphis business illustration, company - modern outlined flat vector ..."
          }
    ],
    summary:
      'Issu du système Alegria créé pour Facebook, ce style d’illustration vectorielle plate à courbes souples et couleurs inclusives a dominé les produits tech grand public par sa légèreté SVG et sa convivialité.',
    principles: [
      'Formes vectorielles plates sans contours, faciles à animer en Lottie/SVG',
      'Couleurs franches et chaleureuses (indigo, corail, jaune doux, émeraude)',
      'Propositions anatomiques libres et inclusives',
      'Excellente scalabilité sur tous les écrans avec un poids minuscule',
    ],
    typography: 'Plus Jakarta Sans / DM Sans / Inter / Nunito',
    cssSignature: `.alegria-card {
  background: #fef3c7;
  border-radius: 24px;
}`,
    keywords: ['Alegria', 'SVG Flat', 'SaaS', 'Illustrations'],
    palette: [
      { name: 'Indigo Tech', hex: '#4f46e5' },
      { name: 'Corail Doux', hex: '#fb7185' },
      { name: 'Crème Fond', hex: '#fef3c7' },
      { name: 'Vert Menthe', hex: '#10b981' },
    ],
    references: [
      {
        label: 'unDraw (Open-Source Illustrations)',
        url: 'https://undraw.co',
        kind: 'tool',
        note: 'Bibliothèque open-source emblématique d’illustrations vectorielles plates',
      },
    ],
    useCases: ['Apps grand public', 'Éducation', 'Onboarding SaaS', 'Ressources humaines'],
  },
  {
    id: 'monochrome-editorial',
    name: 'Monochrome Editorial',
    englishName: 'Pure Black, White & Value Contrast',
    tagline: 'Zéro teinte saturée : toute la puissance repose sur le contraste noir et blanc',
    era: 'Intemporel → Mode & Galeries',
    category: 'editorial-minimal',
    categoryLabel: 'Éditorial & Grilles',
    aspect: 'portrait',
    accentColor: '#e5e5e5',
    image: '/images/design/real/monochrome-editorial-1.png',
    images: [
          {
                "src": "/images/design/real/monochrome-editorial-1.png",
                "caption": "How to make a minimalist black and white website design in MidJourney ..."
          },
          {
                "src": "/images/design/real/monochrome-editorial-2.jpg",
                "caption": "Black & White Editorial Website Template | Elegant Showit Template ..."
          },
          {
                "src": "/images/design/real/monochrome-editorial-3.jpg",
                "caption": "Minimal black and white website design. | Grafici, Ispirazione ..."
          },
          {
                "src": "/images/design/real/monochrome-editorial-4.webp",
                "caption": "PUMVE — Monochrome Editorial D2C Streetwear E-Commerce by Rifky Firdaus ..."
          },
          {
                "src": "/images/design/real/monochrome-editorial-5.webp",
                "caption": "What are monochromatic colors? | Graphic design tips"
          },
          {
                "src": "/images/design/real/monochrome-editorial-6.jpg",
                "caption": "Flexible WordPress | Website black and white, Monochrome website design ..."
          },
          {
                "src": "/images/design/real/monochrome-editorial-7.png",
                "caption": "MONOCHROME on Behance | Monochrome, Online store web design, Graphic ..."
          },
          {
                "src": "/images/design/real/monochrome-editorial-8.png",
                "caption": "How to make a minimalist black and white website design in MidJourney ..."
          }
    ],
    summary:
      'En bannissant totalement la couleur, le Monochrome Editorial oblige à une maîtrise parfaite des valeurs, de la typographie et de la composition — créant une autorité immédiate et indémodable.',
    principles: [
      'Strictement noir, blanc et échelle de gris neutres (saturation 0%)',
      'Contrastes drastiques d’inversion (blocs noirs contre blocs blancs)',
      'Photographies noir et blanc à fort modelé lumineux',
      'Intemporalité absolue insensible aux modes chromatiques',
    ],
    typography: 'Cormorant Garamond / Helvetica Neue / Didot / Inter',
    cssSignature: `.mono-photo {
  filter: grayscale(1) contrast(1.12);
}`,
    keywords: ['Noir & Blanc', 'Zero Hue', 'Intemporel', 'Contraste'],
    palette: [
      { name: 'Noir Absolu', hex: '#0a0a0a' },
      { name: 'Blanc Papier', hex: '#f5f5f5' },
      { name: 'Gris Moyen', hex: '#737373' },
      { name: 'Gris Doux', hex: '#a3a3a3' },
    ],
    references: [
      {
        label: 'SiteInspire — Monochrome',
        url: 'https://www.siteinspire.com',
        kind: 'archive',
        note: 'Sélection de sites éditoriaux et galeries strictement noir et blanc',
      },
    ],
    useCases: ['Photographie', 'Architecture', 'Mode haute couture', 'Musées'],
  },
  {
    id: 'duotone',
    name: 'Duotone',
    englishName: 'Two-Tone Photographic Impact',
    tagline: 'Bichromie haute tension fusionnant une teinte d’ombre et une teinte de lumière',
    era: 'Print → Spotify & Campagnes',
    category: 'retro-print',
    categoryLabel: 'Tramage & Print',
    aspect: 'square',
    accentColor: '#f43f5e',
    image: '/images/design/real/duotone-1.jpg',
    images: [
          {
                "src": "/images/design/real/duotone-1.jpg",
                "caption": "Podcast / Album Spotify Campaign (Duotone Design) | Design, Spotify ..."
          },
          {
                "src": "/images/design/real/duotone-2.png",
                "caption": "Spotify Duotone Projects :: Photos, videos, logos, illustrations and ..."
          },
          {
                "src": "/images/design/real/duotone-3.png",
                "caption": "Spotify Duotone Campaign on Behance"
          },
          {
                "src": "/images/design/real/duotone-4.png",
                "caption": "Spotify Duotone Campaign on Behance"
          },
          {
                "src": "/images/design/real/duotone-5.jpg",
                "caption": "Duotone Cover Art on Behance"
          },
          {
                "src": "/images/design/real/duotone-6.jpg",
                "caption": "Spotify refresh design by COLLINS. SXSW Poster. | Graphic design color ..."
          },
          {
                "src": "/images/design/real/duotone-7.jpg",
                "caption": "Create a duotone poster in Corel Vector - Corel Discovery Center"
          },
          {
                "src": "/images/design/real/duotone-8.png",
                "caption": "Spotify Duotone Campaign :: Behance"
          }
    ],
    summary:
      'Rendu célèbre par Spotify et l’édition contemporaine, le Duotone mappe les ombres d’une photo sur une couleur profonde et les hautes lumières sur une teinte vive, unifiant instantanément toute une galerie.',
    principles: [
      'Deux couleurs seulement : une ombre dense (indigo, forêt) + une lumière vive (corail, lime)',
      'Effet reproductible en temps réel via filtres SVG feColorMatrix ou mix-blend-mode',
      'Cohérence visuelle immédiate même à partir de photos hétérogènes',
      'Fort impact graphique pour bannières, playlists et couvertures',
    ],
    typography: 'Space Grotesk Bold / Circular / Inter Black',
    cssSignature: `.duotone-wrap { background: #f43f5e; }
.duotone-wrap img {
  filter: grayscale(1) contrast(1.2);
  mix-blend-mode: multiply;
}`,
    keywords: ['Bichromie', 'Spotify', 'Blend Mode', 'Unité'],
    palette: [
      { name: 'Indigo Ombre', hex: '#1e1b4b' },
      { name: 'Corail Lumière', hex: '#f43f5e' },
      { name: 'Rose Pâle', hex: '#fda4af' },
      { name: 'Blanc Rosé', hex: '#fff1f2' },
    ],
    references: [
      {
        label: 'Duotone by ShapeFactory',
        url: 'https://duotone.shapefactory.co',
        kind: 'tool',
        note: 'Outil web gratuit pour créer des images duotone en quelques secondes',
      },
    ],
    useCases: ['Musique & podcasts', 'Campagnes marketing', 'Événements', 'Portfolios'],
  },
  {
    id: 'paper-cutout',
    name: 'Paper Cutout',
    englishName: 'Layered Papercraft Relief',
    tagline: 'Strates de papier découpé superposées créant un relief d’ombres douces',
    era: 'Illustration → Web Tactile',
    category: 'art-movements',
    categoryLabel: 'Mouvements Graphiques',
    aspect: 'portrait',
    accentColor: '#f97316',
    image: '/images/design/real/paper-cutout-1.jpg',
    images: [
          {
                "src": "/images/design/real/paper-cutout-1.jpg",
                "caption": "Easter Bunny SVG Papercut Layered Design · Creative Fabrica"
          },
          {
                "src": "/images/design/real/paper-cutout-2.jpg",
                "caption": "Find & Download Free Graphic Resources for Paper Pattern Vectors, Stock ..."
          },
          {
                "src": "/images/design/real/paper-cutout-3.jpg",
                "caption": "Pin by anila Shaheen on paper Art 🎨🎭 | Paper cutout art, Paper art ..."
          },
          {
                "src": "/images/design/real/paper-cutout-4.jpg",
                "caption": "Aurora and Caribou 3D Layered Papercraft · Creative Fabrica"
          },
          {
                "src": "/images/design/real/paper-cutout-5.jpg",
                "caption": "River Valley Cross 3D Layered Papercraft · Creative Fabrica"
          },
          {
                "src": "/images/design/real/paper-cutout-6.jpg",
                "caption": "Garden Spider Web 3D Layered Papercraft · Creative Fabrica"
          },
          {
                "src": "/images/design/real/paper-cutout-7.webp",
                "caption": "Papercut SVG Files, 12 Layered Botanical Designs for Cricut and Laser ..."
          },
          {
                "src": "/images/design/real/paper-cutout-8.jpg",
                "caption": "Ibex Above Clouds 3D Layered Papercraft · Creative Fabrica"
          }
    ],
    summary:
      'Inspiré du théâtre d’ombres et du papercraft, le Paper Cutout empile des couches organiques colorées séparées par de douces ombres portées, évoquant des paysages découpés au scalpel.',
    principles: [
      'Superposition de 4 à 6 strates de papier mat aux courbes organiques',
      'Ombres portées diffuses donnant une épaisseur tangible à chaque tranche',
      'Palettes chaleureuses en dégradé de valeur du premier plan vers le fond',
      'S’anime magnifiquement en parallaxe légère au défilement',
    ],
    typography: 'Fraunces / Plus Jakarta Sans / Nunito / Cormorant',
    cssSignature: `.paper-layer {
  filter: drop-shadow(0 -8px 16px rgba(30, 41, 59, 0.28));
}`,
    keywords: ['Papercraft', 'Strates', 'Ombres Douces', 'Tactile'],
    palette: [
      { name: 'Crème Papier', hex: '#fef3c7' },
      { name: 'Abricot', hex: '#fdba74' },
      { name: 'Corail Strate', hex: '#fb7185' },
      { name: 'Indigo Nuit', hex: '#1e1b4b' },
    ],
    references: [
      {
        label: 'Haikei Wave & Layer Generator',
        url: 'https://haikei.app',
        kind: 'tool',
        note: 'Générateur SVG gratuit pour créer des strates et vagues façon papier découpé',
      },
    ],
    useCases: ['Narration & édition', 'Apps jeunesse & bien-être', 'Tourisme', 'Landing pages créatives'],
  },
];

export const DESIGN_STYLES: DesignStyle[] = RAW_DESIGN_STYLES.map((item, i) => ({
  ...item,
  index: i + 1,
}));
