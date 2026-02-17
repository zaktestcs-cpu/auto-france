# AutoFrance Premium

Site web frontend complet pour la vente de voitures d'occasion en France.

## Structure

```
auto-france/
├── index.html        # Page principale (SPA-like)
├── css/
│   └── style.css     # Styles complets (2 300+ lignes)
├── js/
│   └── app.js        # Logique application
└── README.md
```

## Sections

| Section | Description |
|---------|-------------|
| Hero | Bannière plein écran avec CTA et stats |
| Catalogue | Grille de 9 voitures avec filtres |
| Avantages | 6 engagements qualité |
| Témoignages | 3 avis clients vérifiés |
| Contact | Formulaire complet avec validation |
| Footer | Liens, adresse, réseaux sociaux |

## Fonctionnalités JS

- **Filtres dynamiques** : marque, carburant, année, prix (range slider)
- **Tri** : prix croissant/décroissant, année, kilométrage
- **Modal détail** : fiche complète de chaque véhicule
- **Favoris** : cœur toggle sur chaque carte
- **Formulaire** : validation en temps réel + simulation envoi
- **Navigation sticky** : header transparent → opaque au scroll
- **Menu mobile** : hamburger animé
- **Scroll reveal** : IntersectionObserver pour les animations d'entrée
- **Retour en haut** : bouton flottant contextuel

## Stack technique

- HTML5 sémantique
- CSS3 (custom properties, grid, flexbox, animations)
- JavaScript ES6+ vanilla (pas de dépendances)
- Compatible GitHub Pages (fichiers statiques uniquement)

## Palette

| Variable | Valeur | Usage |
|----------|--------|-------|
| `--color-primary` | `#1a237e` | Bleu marine principal |
| `--color-accent` | `#d4a853` | Or accent / CTA |
| `--color-white` | `#ffffff` | Fond clair |

## Déploiement GitHub Pages

1. Pousser le dépôt sur GitHub
2. Settings → Pages → Source: main branch / root
3. Le site sera disponible sur `https://<user>.github.io/<repo>/`

## Véhicules du catalogue

| # | Véhicule | Prix | Année | Carburant | Km |
|---|----------|------|-------|-----------|-----|
| 1 | Peugeot 3008 GT | 35 900 € | 2024 | Diesel | 45 000 |
| 2 | Renault Clio V | 16 500 € | 2023 | Essence | 22 000 |
| 3 | Citroën C5 X | 38 200 € | 2024 | Hybride | 15 000 |
| 4 | BMW Série 3 | 42 900 € | 2023 | Diesel | 35 000 |
| 5 | Mercedes Classe A | 33 500 € | 2022 | Essence | 40 000 |
| 6 | Volkswagen Golf 8 | 28 700 € | 2023 | Essence | 28 000 |
| 7 | Audi A4 | 39 500 € | 2024 | Diesel | 18 000 |
| 8 | Tesla Model 3 | 41 900 € | 2023 | Électrique | 25 000 |
| 9 | Dacia Sandero | 12 900 € | 2024 | GPL | 8 000 |
