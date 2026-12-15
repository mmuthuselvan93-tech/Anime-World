
// ANIME WORLD - JAVASCRIPT

// Anime search feature
function searchAnime() {
    const input = document.getElementById("searchInput");
    const searchValue = input.value.toLowerCase();

    const animeCards = document.querySelectorAll(".anime-card");

    animeCards.forEach(card => {
        const animeName = card.querySelector("h3").textContent.toLowerCase();

        if (animeName.includes(searchValue)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

// Search when Enter is pressed
document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("searchInput");

    if (searchInput) {
        searchInput.addEventListener("input", searchAnime);
    }
});

// Welcome message
console.log("Welcome to Anime World!");
console.log("Premium Anime Website Loaded Successfully!");
