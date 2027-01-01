# Arkitekto

**Arkitekto** est une application interactive d'exploration visuelle consacrée à l'**architecture**, au **design** et à l'**architecture intérieure**.

Conçue comme un atlas vivant et un outil d'inspiration, elle combine une frise chronologique cylindrique, des fresques thématiques et des moodboards détaillés (palettes chromatiques, matériaux, œuvres emblématiques, figures majeures et galeries photo).

---

## Fonctionnalités

- **Architecture (46 époques)** : navigation en carrousel cylindrique avec frise chronologique interactive (`TimelineScrubber`), recherche instantanée (par époque, sous-genre, région, matériau ou bâtiment emblématique) et modale moodboard complète.
- **Design (68 styles)** : fresque visuelle filtrable couvrant les courants graphiques, éditoriaux et numériques, avec fiches détaillées.
- **Architecture intérieure (50 styles)** : exploration par grandes familles (*Classique & Palais*, *Art Déco & Glam*, *Moderne & Mid-Century*, *Zen & Organique*, *Industriel*, *Monde & Savoir-Faire*, *Rétro & Futurisme*) avec mobilier iconique, ambiances lumineuses et matériaux.
- **Navigation fluide** : contrôle au glisser-déposer, à la molette ou au clavier (`←`, `→`, `Entrée`).
- **Exécutable Windows autonome** : empaquetage possible dans un binaire unique `Arkitekto.exe` (serveur HTTP local embarqué + ouverture automatique en mode application via Edge/Chrome).

---

## Téléchargement (Windows)

Un exécutable autonome précompilé (`Arkitekto.exe`) est disponible dans la section [Releases](https://github.com/El1xio/Arkitekto/releases/latest) — aucune installation de Node.js n'est requise pour l'utiliser.

---

## Stack technique

- **Frontend** : [React 19](https://react.dev/), [TypeScript 5](https://www.typescriptlang.org/), [Vite 6](https://vite.dev/)
- **Icônes** : [Lucide React](https://lucide.dev/)
- **Lanceur Windows** : C# (.NET Framework `csc.exe`, `System.Windows.Forms`, `TcpListener` embarquant `dist.zip` en ressource)

---

## Installation et développement

### Prérequis

- [Node.js](https://nodejs.org/) (v18+ recommandé) et `npm`
- *(Optionnel, pour compiler `Arkitekto.exe`)* Windows avec `.NET Framework 4.x` (`csc.exe`)

### Commandes

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement Vite
npm run dev

# Compiler le bundle de production (TypeScript + Vite)
npm run build

# Prévisualiser le build de production
npm run preview

# Générer l'exécutable Windows autonome Arkitekto.exe
npm run build:exe
```

---

## Structure du projet

```text
Arkitekto/
├── index.html
├── package.json
├── vite.config.ts
├── public/
│   └── images/               # Galeries visuelles (architecture, design, intérieurs)
├── src/
│   ├── App.tsx               # Navigation par onglets, recherche et raccourcis clavier
│   ├── components/
│   │   ├── CylinderStage.tsx       # Scène cylindrique pour la frise architecturale
│   │   ├── TimelineScrubber.tsx    # Curseur chronologique interactif
│   │   ├── MoodboardModal.tsx      # Fiche détaillée d'une époque architecturale
│   │   ├── DesignFrescoView.tsx    # Fresque des styles de design
│   │   ├── DesignStyleModal.tsx    # Fiche détaillée d'un style de design
│   │   ├── InteriorFrescoView.tsx  # Fresque des styles d'intérieur
│   │   ├── InteriorStyleModal.tsx  # Fiche détaillée d'un style d'intérieur
│   │   └── BlueprintSvg.tsx        # Éléments graphiques de type plan d'architecte
│   └── data/
│       ├── eras.ts                 # 46 époques architecturales
│       ├── designStyles.ts         # 68 styles de design
│       └── interiorStyles.ts       # 50 styles d'architecture intérieure
├── launcher/
│   └── Program.cs            # Lanceur Windows autonome (.exe)
└── scripts/
    └── build-exe.ps1         # Script PowerShell de build du .exe
```
