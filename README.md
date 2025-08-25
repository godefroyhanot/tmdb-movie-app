# 🎬 TMDb Movie App

Une application web moderne pour explorer les films via l'API The Movie Database (TMDb).

## 🚀 Fonctionnalités

- **Recherche de films** : Recherche par titre avec barre de recherche intuitive
- **Filtrage par genre** : Navigation par catégories de films
- **Pagination** : Affichage de 10 films par page avec navigation
- **Détails complets** : Page dédiée pour chaque film avec :
  - Synopsis complet
  - Acteurs principaux
  - Note des spectateurs
  - Avis des utilisateurs
- **Design responsive** : Compatible mobile, tablette et desktop
- **Gestion d'erreurs** : Messages d'erreur et états de chargement

## 🛠️ Stack technique

- **Frontend** : React 18 + Vite
- **Styling** : TailwindCSS
- **API** : The Movie Database (TMDb)
- **Routing** : Navigation par état (SPA)

## 📋 Prérequis

- Node.js (version 16 ou supérieure)
- npm ou yarn
- Clé API TMDb (gratuite)

## 🔧 Installation

1. **Cloner le projet**
```bash
git clone <url-du-repo>
cd tmdb-movie-app
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Configuration de l'API**
   - Créer un compte sur [TMDb](https://www.themoviedb.org/)
   - Obtenir une clé API dans les paramètres de votre compte
   - Remplacer la clé API existante par votre clé API dans `.env`

```bash
cp .env.example .env
```

4. **Lancer l'application**
```bash
npm run dev
```

L'application sera accessible sur `http://localhost:5173`

## 📁 Structure du projet

```
src/
├── components/          # Composants réutilisables
│   ├── SearchBar.jsx   # Barre de recherche
│   ├── MovieCard.jsx   # Carte de film
│   ├── Pagination.jsx  # Navigation des pages
│   ├── GenreFilter.jsx # Filtres par genre
│   ├── LoadingSpinner.jsx
│   └── ErrorMessage.jsx
├── pages/              # Pages principales
│   ├── HomePage.jsx    # Page d'accueil
│   └── MovieDetailsPage.jsx # Détails d'un film
├── services/           # Services API
│   └── tmdbApi.js     # Intégration TMDb
├── App.jsx            # Composant principal
└── main.jsx          # Point d'entrée
```

## 🎯 Utilisation

1. **Page d'accueil** : Affiche les films populaires par défaut
2. **Recherche** : Tapez le titre d'un film dans la barre de recherche
3. **Filtrage** : Cliquez sur un genre pour filtrer les films
4. **Pagination** : Naviguez entre les pages (10 films par page)
5. **Détails** : Cliquez sur un film pour voir ses détails complets

## 🚀 Scripts disponibles

```bash
# Développement
npm run dev

# Build de production
npm run build

# Prévisualisation du build
npm run preview

# Linting
npm run lint
```

## 🌟 Fonctionnalités bonus implémentées

- ✅ Système de chargement (loader) lors des appels API
- ✅ Message "Aucun film trouvé" pour les recherches vides
- ✅ Gestion complète des erreurs réseau
- ✅ Design responsive optimisé
- ✅ Composants réutilisables et modulaires

## 📝 Notes techniques

- **Pagination** : Limitée à 10 films par page côté client
- **Images** : Gestion des images manquantes avec placeholders
- **Erreurs** : Gestion robuste des erreurs API et réseau
- **Performance** : Optimisation des appels API et du rendu

## 📄 Licence

Ce projet est sous licence MIT.
