
/*
    Fichier : api.js
    Rôle : communiquer avec la base de données OMDb
*/

import { API_KEY } from "./config.js";

// Adresse de l'API
const API_URL = "https://www.omdbapi.com/";

// Rechercher des films
async function searchMovies(title, page = 1) {

    const url = `${API_URL}?apikey=${API_KEY}&s=${encodeURIComponent(title)}&type=movie&page=${page}`;

    const response = await fetch(url);
    const data = await response.json();

    return data;
}

// Récupérer les détails d'un film
async function getMovieDetails(imdbID) {

    const url = `${API_URL}?apikey=${API_KEY}&i=${imdbID}&plot=full`;

    const response = await fetch(url);
    const data = await response.json();

    return data;
}

// Exporter les fonctions
export { searchMovies, getMovieDetails };

