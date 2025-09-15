// script.js
const music = document.getElementById("backgroundMusic");
const toggle = document.getElementById("musicToggle");

toggle.addEventListener("click", () => {
    if (music.paused) {
        music.play();
        toggle.classList.add("playing");
    } else {
        music.pause();
        toggle.classList.remove("playing");
    }
});
