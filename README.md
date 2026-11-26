
# ITMOVIE

## Présentation

ITMOVIE est une application web permettant de rechercher des films et de consulter leurs informations.

Le site utilise l'API OMDb (Open Movie Database) pour récupérer les données des films.

## Fonctionnalités

- Affichage d'une sélection de films sur la page d'accueil.
- Recherche de films en temps réel.
- Affichage des affiches et des titres.
- Consultation des informations détaillées d'un film.
- Affichage du synopsis, du genre, des acteurs et des notes.
- Chargement de résultats supplémentaires.

## Technologies utilisées

- HTML5
- CSS3
- JavaScript
- API OMDb
- Git et GitHub

## Installation et utilisation

1. Télécharger ou cloner le projet.
2. Ouvrir le dossier dans Visual Studio Code.
3. Créer une clé API sur https://www.omdbapi.com/apikey.aspx.
4. Créer le fichier js/config.js.
5. Ajouter la clé API dans ce fichier :

   export const API_KEY = "VOTRE_CLE_API";

6. Installer l'extension Live Server sur VS Code.
7. Ouvrir index.html avec Live Server.

## Structure du projet

- index.html : page d'accueil.
- search.html : page de recherche.
- movie.html : fiche détaillée d'un film.
- css/style.css : mise en forme du site.
- js/api.js : communication avec OMDb.
- js/home.js : fonctionnement de l'accueil.
- js/search.js : fonctionnement de la recherche.
- js/movie.js : affichage des détails des films.

## Dépôt GitHub

https://github.com/idukureh180/ITMOVIE

## Auteur

Ibrahim Dukureh
