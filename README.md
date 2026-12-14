# Sportify

Sportify est une application web dédiée au sport, à la nutrition et au bien-être. Elle rassemble dans une même plateforme des programmes d'entraînement, des conseils alimentaires, une boutique d'articles de sport et des espaces pour les utilisateurs et les coachs.

## Fonctionnalités

### Entraînement

- Découvrir des séances et des exercices classés par objectif : musculation, cardio, perte de poids, mobilité et renforcement du centre du corps.
- Parcourir les pages d'entraînement et consulter des détails sur les exercices et équipements.
- Répondre à un questionnaire pour définir ses objectifs d'entraînement.
- Accéder à des vidéos d'entraînement proposées par les coachs.

### Nutrition et bien-être

- Explorer des contenus et conseils autour de la nutrition.
- Répondre à un quiz alimentaire et parcourir des idées de régimes et de recettes saines.
- Consulter des profils de nutritionnistes et accéder à un parcours de réservation de consultation.
- Lire les actualités liées au sport et au bien-être.

### Boutique

- Parcourir des produits, des équipements et des accessoires, avec des pages de détail.
- Ajouter et consulter des articles dans le panier.
- Accéder aux pages de paiement et de confirmation de commande.

### Comptes et espace coach

- Créer un compte utilisateur et se connecter.
- Consulter une page de profil.
- Créer un compte coach, renseigner ses informations et accéder à un tableau de bord dédié.

Les fonctionnalités qui échangent des données (comptes, contenus, produits, commandes et vidéos) s’appuient sur l’API Express et MongoDB.

## Prérequis

- Node.js et npm
- MongoDB Community Server installé et démarré en local, ou une base MongoDB Atlas
- Git (pour récupérer le projet)

## Installation

Clone le dépôt puis installe les dépendances du frontend et du backend :

```bash
git clone https://github.com/rihemfarhat/P2M_Sportify_WebProject.git
cd P2M_Sportify_WebProject
npm install
cd backend
npm install
```

## Configuration de MongoDB

Le backend lit ses paramètres dans `backend/.env`. Crée ce fichier en copiant le modèle :

```bash
# Depuis la racine du projet
cp backend/.env.example backend/.env
```

Sous PowerShell, l'équivalent est :

```powershell
Copy-Item backend/.env.example backend/.env
```

Pour une base locale, le modèle utilise `mongodb://127.0.0.1:27017`. MongoDB Community Server doit être démarré. Pour Atlas, remplace les deux URI par les adresses de connexion de ta base. Garde `backend/.env` privé et ne publie jamais ses identifiants.

## Lancer l'application

Ouvre deux terminaux à la racine du projet.

Dans le premier, démarre l'API :

```bash
cd backend
node server.js
```

L'API écoute sur `http://localhost:5000`.

Dans le deuxième, démarre React :

```bash
npm start
```

Le frontend est disponible sur `http://localhost:3000` et communique avec l'API sur le port `5000`.

## Scripts disponibles

À la racine du projet :

```bash
npm start       # Lance le frontend en développement
npm run build   # Prépare le frontend pour la production
npm test        # Lance les tests Create React App
```

Dans `backend/`, le serveur se lance avec `node server.js`.

## Structure

```text
src/       Application React, pages, composants et styles
public/    Fichiers publics du frontend
backend/   API Express, routes, contrôleurs et modèles MongoDB
```

Les fichiers déposés dans `backend/uploads/` sont servis par l'API. Les données et fichiers locaux ne sont pas automatiquement déployés avec le frontend.
