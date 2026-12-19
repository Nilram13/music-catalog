const searchButton = document.getElementById('search-button');
const searchInput = document.getElementById('search');
function startSearch() {
    console.log("start search");
}
searchButton.addEventListener("click", startSearch)
searchInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        startSearch();
    }
});