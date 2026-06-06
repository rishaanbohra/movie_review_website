const searchInput =
document.getElementById("searchInput");

searchInput.addEventListener("keyup", () => {

    let filter =
    searchInput.value.toLowerCase();

    let movies =
    document.querySelectorAll(".movie-card");

    movies.forEach(movie => {

        let title =
        movie.querySelector("h3")
        .innerText.toLowerCase();

        if(title.includes(filter)){
            movie.style.display = "block";
        }
        else{
            movie.style.display = "none";
        }

    });

});