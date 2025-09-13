const joke = document.getElementById("joke");
const getRandomJokeBtn = document.getElementById("getRandomJokeBtn");

let currentIndex = 0;
getRandomJokeBtn.onclick = function(){
    currentIndex = Math.floor(Math.random()*jokes.length);
    const jk = jokes[currentIndex];
    joke.textContent = jk;
}