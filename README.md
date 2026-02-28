# TruthLens AI

Plateforme web de vérification de médias (vidéo, image, audio) orientée détection de contenus manipulés et support de modération.

## Description

TruthLens AI est une interface de démonstration construite pour un contexte hackathon.
L’application permet de :
- importer un média local ou charger un exemple web,
- lancer une analyse de crédibilité (simulation IA côté front),
- visualiser des signaux d’explicabilité,
- générer un rapport de modération (mock),
- consulter un tableau de bord admin avec activité et contenus signalés.

Important : l’analyse est actuellement simulée (scores et rapports mock), sans backend ML de production.

## Fonctionnalités principales

- Upload par drag-and-drop ou sélection de fichier.
- Prise en charge de `video`, `image`, `audio`.
- Progression d’analyse et scoring de crédibilité/confiance.
- Détection de risque (`low`, `suspicious`, `high`) avec auto-flag si score < 40.
- Panneau d’explicabilité (indicateurs techniques simulés).
- Grille de frames extraites (simulation visuelle).
- Génération de rapport plateforme (`facebook`, `instagram`, `tiktok`, `youtube`).
- Dashboard admin (logs, filtres, recherche, graphiques).
- Navigation multi-pages avec lazy loading.

## Stack technique

- `React 19`
- `TypeScript`
- `Vite`
- `Tailwind CSS`
- `Framer Motion`
- `Recharts`
- `React Router`
- `ESLint`

## Structure du projet

```text
src/
  components/
    charts/
    layout/
    ui/
  context/
  data/
  hooks/
  pages/
  services/
  types/
  utils/
```

Fichiers clés :
- `src/pages/DashboardPage.tsx` : upload, choix média, lancement analyse.
- `src/pages/ResultPage.tsx` : score, explicabilité, report.
- `src/pages/AdminPage.tsx` : analytics et base des contenus signalés.
- `src/services/mockAiService.ts` : logique d’analyse simulée.
- `src/context/AppStateContext.tsx` : état global en mémoire.

## Démarrage local

Prérequis :
- `Node.js >= 20`
- `npm >= 10`

Installation :

```bash
npm install
```

Lancer en développement :

```bash
npm run dev
```

Build production :

```bash
npm run build
```

Prévisualiser le build :

```bash
npm run preview
```

Lint :

```bash
npm run lint
```

## Routes disponibles

- `/` : landing page
- `/dashboard` : upload et analyse
- `/result` : résultat de la dernière analyse
- `/admin` : vue analytics/admin
- `/ethics` : éthique et gouvernance

## Limites actuelles

- Pas de backend ni API d’inférence réelle.
- Données non persistées (state en mémoire, remis à zéro au refresh).
- Rapport PDF et envoi email non implémentés (mock UI).
- Les exemples web dépendent des URLs tierces (disponibilité/CORS).

## Pistes d’évolution

- Intégration d’un backend (API REST/GraphQL) et stockage persistant.
- Pipeline réel de détection deepfake/médias synthétiques.
- Authentification et rôles (analyste, admin, modérateur).
- Audit trail complet et export de rapports réels.
- Suite de tests (unitaires, intégration, e2e) et CI/CD.

## Licence

A définir.
