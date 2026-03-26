const video = document.getElementById("bgVideo");
const playBtn = document.getElementById("playBtn");
const stopBtn = document.getElementById("stopBtn");

playBtn.addEventListener("click", function () {
    video.play();
});

stopBtn.addEventListener("click", function () {
    video.pause();
});