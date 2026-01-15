# TechSolutions Pro - Site Web One-Page

Un site web moderne et responsive créé avec React, Next.js et TailwindCSS.

## 🚀 Démarrage rapide

\`\`\`bash
# Installation des dépendances
npm install

# Lancement en mode développement
npm run dev
\`\`\`

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 📁 Structure du projet

\`\`\`
├── app/
│   ├── layout.tsx          # Layout principal avec métadonnées SEO
│   ├── page.tsx            # Page principale one-page
│   └── globals.css         # Styles globaux et tokens de design
├── components/
│   ├── Header.tsx          # Header sticky avec navigation
│   └── ServiceModal.tsx    # Modal pour les détails des services
├── src/data/
│   ├── company.json        # Données de l'entreprise
│   └── services.json       # Catalogue des services
└── README.md
\`\`\`

## 🎨 Fonctionnalités

### Navigation
- Header sticky avec menu responsive
- Navigation par ancres avec scroll fluide
- Surlignage de la section active

### Sections
1. **Accueil (#accueil)** - Hero avec image de fond et CTA
2. **Services (#services)** - Grille de cartes de services
3. **Catalogue (#catalogue)** - Offres détaillées par catégorie
4. **À propos (#apropos)** - Mission, valeurs et avantages
5. **Galerie (#galerie)** - Grille d'images avec lazy loading
6. **Témoignages (#temoignages)** - Avis clients avec étoiles
7. **FAQ (#faq)** - Accordéons pour questions fréquentes
8. **Contact (#contact)** - Coordonnées et formulaire

### Design
- Palette de couleurs tech (cyan/gris)
- Typographie moderne avec Geist Sans
- Responsive mobile-first
- Animations et transitions fluides
- Images placeholder avec descriptions

### Accessibilité
- Contrastes AA conformes
- Textes alternatifs pour les images
- Labels appropriés pour les formulaires
- Navigation au clavier

## 🛠 Technologies

- **Framework**: Next.js 14 avec App Router
- **Styling**: TailwindCSS v4 avec tokens de design
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Fonts**: Geist Sans & Geist Mono
- **Analytics**: Vercel Analytics

## 📊 Données

Les données sont stockées dans des fichiers JSON :
- `src/data/company.json` : Informations de l'entreprise
- `src/data/services.json` : Catalogue des services par catégorie

## 🎯 SEO & Performance

- Métadonnées optimisées (title, description, Open Graph)
- Images avec lazy loading
- Smooth scroll natif CSS
- Tokens de design pour cohérence visuelle
- Structure sémantique HTML5

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints : sm (640px), md (768px), lg (1024px), xl (1280px)
- Navigation mobile avec menu hamburger
- Grilles adaptatives selon la taille d'écran

## 🚀 Déploiement

Le site est prêt pour le déploiement sur Vercel :

\`\`\`bash
npm run build
npm start
\`\`\`

Ou utilisez le bouton "Publish" dans l'interface v0 pour déployer directement.
