
// ANIME WORLD - STEP 8

document.addEventListener("DOMContentLoaded", () => {

    const searchInput =
        document.getElementById("searchInput");

    const cards =
        document.querySelectorAll(".anime-card");

    const buttons =
        document.querySelectorAll(".category-btn");

    const noResults =
        document.getElementById("noResults");

    let selectedCategory = "all";

    function filterAnime() {

        const searchText =
            searchInput.value.trim().toLowerCase();

        let visibleCount = 0;

        cards.forEach(card => {

            const name =
                card.querySelector("h3").textContent.toLowerCase();

            const categories =
                card.dataset.category.split(" ");

            const matchesSearch =
                name.includes(searchText);

            const matchesCategory =
                selectedCategory === "all" ||
                categories.includes(selectedCategory);

            const show =
                matchesSearch && matchesCategory;

            card.hidden = !show;

            if (show) visibleCount++;

        });

        noResults.hidden = visibleCount !== 0;
    }

    searchInput.addEventListener("input", filterAnime);

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            selectedCategory = button.dataset.category;

            buttons.forEach(btn =>
                btn.classList.remove("active")
            );

            button.classList.add("active");

            filterAnime();

        });

    });

    console.log("Anime World Step 8 loaded!");

});
