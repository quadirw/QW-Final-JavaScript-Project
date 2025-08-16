// API //https://www.omdbapi.com/?i=tt3896198&apikey=8ecfc63b&s=fast
// POSTERS //http://img.omdbapi.com/?apikey=8ecfc63b&

// GRABBING ELEMENTS FROM HTML //
const moviesWrapper = document.querySelector(".movies")
const searchName = document.querySelector(".searchName")

// GLOBAL MOVIES VARIABLE //
let currentMovies = []

// HANDLING THE SEARCH //
function searchChange(event) {
    renderMovies(event.target.value)
    searchName.innerHTML = event.target.value
}

// RENDERING MOVIES / CALLING API //
async function renderMovies(searchTerm) {
  const response = await fetch (`https://www.omdbapi.com/?i=tt3896198&apikey=8ecfc63b&s=${searchTerm}`)
  const data = await response.json()
  currentMovies = data.Search
  displayMovies(currentMovies)
}

// DISPLAYING MOVIES //
function displayMovies(movieList) {
    moviesWrapper.innerHTML = movieList
    .slice(0, 6)
    .map((movie) => {
      return `
      <div class="movie">
      <img src=${movie.Poster} alt="" />
      <h3>${movie.Title}</h3>
      <h4>${movie.Year}</h4>
      <button class="learn__btn">Learn More</button>
      </div>
      `
    }).join("")
}

// SORTING MOVIES //
function sortChange(event) {
    const sortOption = event.target.value

    let sortedMovies = [...currentMovies]

    if (sortOption === "newest") {
        sortedMovies.sort ((a, b) => b.Year - a.Year)
    } else if (sortOption === "oldest") {
        sortedMovies.sort ((a, b) => a.Year - b.Year)
    }

    displayMovies(sortedMovies)
}

