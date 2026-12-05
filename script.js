
// Featured movie play button

document.getElementById("playFeatured")
    .addEventListener("click", function () {
        alert("Welcome! This is a Netflix Clone demo project.");
    });


// More information button

document.getElementById("moreInfo")
    .addEventListener("click", function () {
        alert(
            "THE LAST FRONTIER\n\n" +
            "Genre: Action / Thriller\n" +
            "Year: 2026\n" +
            "Discover the ultimate entertainment experience."
        );
    });


// Sign in button

document.querySelector(".signin-btn")
    .addEventListener("click", function () {
        alert("Sign In feature is coming soon!");
    });


// Movie search functionality

const searchInput = document.getElementById("searchInput");

const movieCards = document.querySelectorAll(".movie-card");

searchInput.addEventListener("input", function () {

    const searchValue = searchInput.value.toLowerCase();

    movieCards.forEach(function (card) {

        const movieName = card.dataset.title.toLowerCase();

        if (movieName.includes(searchValue)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});


// Movie card click

movieCards.forEach(function (card) {

    card.addEventListener("click", function () {

        const movieName = card.dataset.title;

        alert("You selected: " + movieName);

    });

});
