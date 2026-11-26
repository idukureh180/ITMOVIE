
/*
    Fichier : movie.js
    Rôle : afficher les informations détaillées d'un film
*/

import { getMovieDetails } from "./api.js";

// Récupération des éléments HTML
const movieDetails = document.getElementById("movie-details");
const movieMessage = document.getElementById("movie-message");

// Récupération de l'identifiant du film dans l'URL
const params = new URLSearchParams(window.location.search);
const imdbID = params.get("id");

// Formater une date au format français
function formatDate(date) {

    if (!date || date === "N/A") {
        return "Non renseignée";
    }

    const dateObject = new Date(date);

    if (Number.isNaN(dateObject.getTime())) {
        return "Non renseignée";
    }

    return dateObject.toLocaleDateString("fr-FR");
}

// Afficher les informations du film
function displayMovie(movie) {

    movieMessage.remove();

    // Affiche du film
    const poster = document.createElement("img");

    poster.src = movie.Poster !== "N/A"
        ? movie.Poster
        : "https://placehold.co/300x450?text=Affiche+indisponible";

    poster.alt = `Affiche du film ${movie.Title}`;

    // Conteneur des informations
    const information = document.createElement("div");
    information.classList.add("movie-information");

    // Titre
    const title = document.createElement("h1");
    title.textContent = movie.Title;

    // Année
    const year = document.createElement("p");
    year.textContent = `Année : ${movie.Year}`;

    // Synopsis
    const synopsisTitle = document.createElement("h2");
    synopsisTitle.textContent = "Synopsis";

    const synopsis = document.createElement("p");
    synopsis.textContent = movie.Plot;

    // Genre
    const genre = document.createElement("p");
    genre.textContent = `Genre : ${movie.Genre}`;

    // Acteurs
    const actors = document.createElement("p");
    actors.textContent = `Acteurs : ${movie.Actors}`;

    // Notes
    const ratingsTitle = document.createElement("h2");
    ratingsTitle.textContent = "Notes";

    const ratings = document.createElement("p");

    if (movie.Ratings && movie.Ratings.length > 0) {
        ratings.textContent = movie.Ratings
            .map(rating => `${rating.Source} : ${rating.Value}`)
            .join(" | ");
    } else {
        ratings.textContent = "Aucune note disponible.";
    }

    // Date de sortie DVD
    const dvdDate = document.createElement("p");
    dvdDate.textContent = `Sortie DVD : ${formatDate(movie.DVD)}`;

    // Assemblage des informations
    information.appendChild(title);
    information.appendChild(year);
    information.appendChild(synopsisTitle);
    information.appendChild(synopsis);
    information.appendChild(genre);
    information.appendChild(actors);
    information.appendChild(ratingsTitle);
    information.appendChild(ratings);
    information.appendChild(dvdDate);

    movieDetails.appendChild(poster);
    movieDetails.appendChild(information);
}

// Charger les informations du film
async function loadMovie() {

    if (!imdbID) {
        movieMessage.textContent =
            "Aucun film sélectionné. Veuillez retourner à la recherche.";
        return;
    }

    try {

        const movie = await getMovieDetails(imdbID);

        if (movie.Response === "True") {

            displayMovie(movie);
            document.title = `ITMOVIE - ${movie.Title}`;

        } else {

            movieMessage.textContent =
                "Impossible de trouver les informations de ce film.";
        }

    } catch (error) {

        movieMessage.textContent =
            "Une erreur est survenue lors du chargement du film.";

        console.error("Erreur :", error);
    }
}

// Lancement du chargement
loadMovie();
