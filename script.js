async function loadHero() {
    try {
        const response = await fetch(
            `${BASE_URL}/trending/movie/week?api_key=${API_KEY}`
        );

        const data = await response.json();
        const movie = data.results[0];

        const hero = document.getElementById("hero");
        const title = document.getElementById("title");
        const desc = document.getElementById("desc");

        hero.style.backgroundImage = `url(${IMG_URL + movie.backdrop_path})`;
        title.textContent = movie.title;
        desc.textContent = movie.overview;

    } catch (error) {
        console.error("Error loading movie:", error);
    }
}

loadHero();
