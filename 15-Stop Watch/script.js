const time = document.getElementById("time");

const start = document.getElementById("start");
const pause = document.getElementById("pause");
const reset = document.getElementById("reset");

const laps = document.getElementById("laps");

let milliseconds = 0;
let interval;

function updateTime() {

    milliseconds = milliseconds + 10;

    let minutes = Math.floor(milliseconds / 60000);

    let seconds = Math.floor((milliseconds % 60000) / 1000);

    let ms = Math.floor((milliseconds % 1000) / 10);

    time.innerText =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0") + ":" +
        String(ms).padStart(2, "0");
}

start.addEventListener("click", function() {

    if (!interval) {
        interval = setInterval(updateTime, 10);
    }

});

pause.addEventListener("click", function() {

    clearInterval(interval);
    interval = null;

});

reset.addEventListener("click", function() {

    clearInterval(interval);

    interval = null;
    milliseconds = 0;

    time.innerText = "00:00:00";

    laps.innerHTML = "";

});
