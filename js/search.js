
/*
    Fichier : search.js
    Rôle : gérer la recherche dynamique des films
*/

import { searchMovies } from "./api.js";

// Récupération des éléments HTML
const searchInput = document.getElementById("search-input");
const moviesContainer = document.getElementById("movies-container");
const searchMessage = document.getElementById("search-message");
const loadMoreButton = document.getElementById("load-more");

// Variables de gestion de la recherche
let currentPage = 1;
let currentSearch = "";
let totalPages = 0;
let searchTimeout;
let isLoading = false;

// Afficher les résultats
function displayMovies(movies) {

    movies.forEach(movie => {

        const card = document.createElement("article");
        card.classList.add("movie-card");

        const poster = document.createElement("img");

        poster.src = movie.Poster !== "N/A"
            ? movie.Poster
            : "https://placehold.co/300x450?text=Affiche+indisponible";

        poster.alt = `Affiche du film ${movie.Title}`;
        poster.loading = "lazy";

        const title = document.createElement("h3");
        title.textContent = movie.Title;

        const year = document.createElement("p");
        year.textContent = movie.Year;

        const link = document.createElement("a");
        link.href = `movie.html?id=${encodeURIComponent(movie.imdbID)}`;
        link.textContent = "En savoir plus";

        card.appendChild(poster);
        card.appendChild(title);
        card.appendChild(year);
        card.appendChild(link);

        moviesContainer.appendChild(card);
    });
}

// Effectuer une recherche
async function performSearch(title, page = 1) {

    if (isLoading) return;

    isLoading = true;

    if (page === 1) {
        moviesContainer.innerHTML = "";
        searchMessage.textContent = "Recherche en cours...";
        loadMoreButton.hidden = true;
    }

    loadMoreButton.disabled = true;

    try {

        const data = await searchMovies(title, page);

        // Vérifier si la recherche a réussi
        if (data.Response === "True") {

            displayMovies(data.Search);

            const totalResults = Number(data.totalResults);

            totalPages = Math.ceil(totalResults / 10);

            currentPage = page;

            searchMessage.textContent =
                `${totalResults} résultat(s) trouvé(s) pour "${title}".`;

            loadMoreButton.hidden = currentPage >= totalPages;

        } else {

            if (page === 1) {
                searchMessage.textContent = "Aucun film trouvé.";
            } else {
                searchMessage.textContent =
                    "Impossible de charger davantage de résultats.";
            }

            loadMoreButton.hidden = true;
        }

    } catch (error) {

        searchMessage.textContent =
            "Une erreur est survenue. Veuillez réessayer.";

        console.error("Erreur de recherche :", error);

    } finally {

        isLoading = false;
        loadMoreButton.disabled = false;

    }
}

// Recherche pendant la saisie
searchInput.addEventListener("input", () => {

    clearTimeout(searchTimeout);

    const title = searchInput.value.trim();

    currentSearch = title;
    currentPage = 1;

    moviesContainer.innerHTML = "";
    loadMoreButton.hidden = true;

    if (title.length === 0) {
        searchMessage.textContent =
            "Saisissez le nom d'un film pour commencer.";
        return;
    }

    if (title.length < 3) {
        searchMessage.textContent =
            "Saisissez au moins 3 caractères.";
        return;
    }

    searchMessage.textContent = "Recherche en cours...";

    // Attendre 400 ms avant d'interroger l'API
    searchTimeout = setTimeout(() => {
        performSearch(title, 1);
    }, 400);

});

// Charger davantage de résultats
loadMoreButton.addEventListener("click", () => {

    if (currentPage < totalPages) {
        performSearch(currentSearch, currentPage + 1);
    }

});

