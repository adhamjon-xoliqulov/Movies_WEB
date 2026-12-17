let API_KEY = 'dcea1fd7b3e65d34387ad6de7ef9cc5e'

let urlTop = `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}`
let urlPopular = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`
let urlUpComing = `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}`
let append = document.querySelector(".append")
let btns = document.querySelectorAll(".btns")
let movieType = window.sessionStorage.getItem("movieType")
let pageNum = document.querySelector(".title")
let search_btn = document.querySelector(".search_btn")


btns.forEach(btn => {
    btn.addEventListener("click", ()=>{
        window.sessionStorage.setItem("movieType", btn.value)
        movieType = btn.value
        window.sessionStorage.setItem("pageNum", 1)
        pageNum.textContent = 1

        renderMovies(btn.value)
    })
})

async function renderMovies(btn_value, pageNum, search, min, max, score){
    let url = (btn_value == "upcoming") ? urlUpComing : (btn_value == "popular") ? urlPopular : urlTop
    pageNum = window.sessionStorage.getItem("pageNum")
    pageNum = (pageNum == undefined) ? 1 : pageNum

    let movies = await fetch(url + `&page=${pageNum}`)
    movies = (await movies.json()).results
    append.innerHTML = null

    movies = search ? movies.filter(movie_data => movie_data.title.toLowerCase().includes(search.toLowerCase())) : movies
    movies = min ? movies.filter(movie_data => movie_data.release_date.split("-")[0] >= min) : movies
    movies = max ? movies.filter(movie_data => movie_data.release_date.split("-")[0] <= max) : movies
    movies = score ? movies.filter(movie_data => movie_data.vote_average.toFixed(1) >= score) : movies

    for (const movie of movies) {
        append.innerHTML += `
        <div class="movie">
            <img src="https://image.tmdb.org/t/p/w500/${movie.backdrop_path}">

           <div class="movie-info">
               <h3>${movie.title}</h3>
               <span class="orange">${movie.vote_average.toFixed(1)}</span>
            </div>
            <span class="date">${movie.release_date}</span>

        </div>
        `
    }
}


if(Number(window.sessionStorage.getItem("pageNum")) == 0){
    pageNum.textContent = 1
}else{pageNum.textContent = Number(window.sessionStorage.getItem("pageNum"))}

function nextBtn(){
    let temp = Number(pageNum.textContent)
    pageNum.textContent = temp + 1
    window.sessionStorage.setItem("pageNum", pageNum.textContent)

    renderMovies(movieType, pageNum.textContent)
}

function prevBtn(){
    if(Number(window.sessionStorage.getItem("pageNum")) > 1 ){
        let temp = Number(pageNum.textContent)
        pageNum.textContent = temp - 1
        window.sessionStorage.setItem("pageNum", pageNum.textContent)

        renderMovies(movieType, pageNum.textContent)
    }
}

search.addEventListener("input", (e) => {
    renderMovies(movieType, pageNum, e.target.value)
})

search_btn.addEventListener("click", ()=>{
    let search_in = search.value
    let min_in = min.value
    let max_in = max.value
    let score_in = score.value

    renderMovies(movieType, pageNum, search_in, min_in, max_in, score_in)
})

renderMovies(movieType)