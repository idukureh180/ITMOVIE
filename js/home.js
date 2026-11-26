
/*
    Fichier : home.js
    Rôle : afficher les films sur la page d'accueil
*/

import { searchMovies } from "./api.js";

// Récupération des éléments HTML
const moviesContainer = document.getElementById("movies-container");
const loadMoreButton = document.getElementById("load-more");

// Numéro de la page de résultats
let currentPage = 1;

// Mot utilisé pour notre sélection de films
const searchTitle = "Batman";

// Fonction pour afficher les films
function displayMovies(movies) {

    movies.forEach(movie => {

        // Création de la carte du film
        const card = document.createElement("article");
        card.classList.add("movie-card");

        // Création de l'affiche
        const poster = document.createElement("img");
        poster.src = movie.Poster !== "N/A"
            ? movie.Poster
            : "https://placehold.co/300x450?text=Affiche+indisponible";
        poster.alt = `Affiche du film ${movie.Title}`;

        // Création du titre
        const title = document.createElement("h3");
        title.textContent = movie.Title;

        // Création de l'année
        const year = document.createElement("p");
        year.textContent = movie.Year;

        // Création du lien vers la fiche du film
        const link = document.createElement("a");
        link.href = `movie.html?id=${encodeURIComponent(movie.imdbID)}`;
        link.textContent = "En savoir plus";

        // Assemblage de la carte
        card.appendChild(poster);
        card.appendChild(title);
        card.appendChild(year);
        card.appendChild(link);

        moviesContainer.appendChild(card);
    });
}

// Fonction pour récupérer les films
async function loadMovies() {

    loadMoreButton.disabled = true;
    loadMoreButton.textContent = "Chargement...";

    try {

        const data = await searchMovies(searchTitle, currentPage);

        if (data.Response === "True") {

            displayMovies(data.Search);

            currentPage++;

            loadMoreButton.disabled = false;
            loadMoreButton.textContent = "Charger plus";

            // Masquer le bouton s'il n'y a plus de résultats
            if (currentPage > Math.ceil(Number(data.totalResults) / 10)) {
                loadMoreButton.style.display = "none";
            }

        } else {

            moviesContainer.textContent = "Aucun film trouvé.";
            loadMoreButton.style.display = "none";
        }

    } catch (error) {

        moviesContainer.textContent =
            "Une erreur est survenue lors du chargement des films.";

        loadMoreButton.style.display = "none";

        console.error("Erreur :", error);
    }
}

// Événement du bouton Charger plus
loadMoreButton.addEventListener("click", loadMovies);

// Chargement initial des films
loadMovies();
