let hours = 0;
let minutes = 0;
let seconds = 0;
let timer;
let running = false;

const timeDisplay = document.getElementById('time');
const lapsList = document.getElementById('lapsList');

document.getElementById('start').addEventListener('click', start);
document.getElementById('pause').addEventListener('click', pause);
document.getElementById('reset').addEventListener('click', reset);
document.getElementById('lap').addEventListener('click', recordLap);

function start() {
    if (!running) {
        running = true;
        timer = setInterval(updateTime, 1000);
    }
}

function pause() {
    running = false;
    clearInterval(timer);
}

function reset() {
    running = false;
    clearInterval(timer);
    hours = 0;
    minutes = 0;
    seconds = 0;
    timeDisplay.textContent = "00:00:00";
    lapsList.innerHTML = "";
}

function updateTime() {
    seconds++;
    if (seconds === 60) {
        seconds = 0;
        minutes++;
    }
    if (minutes === 60) {
        minutes = 0;
        hours++;
    }
    timeDisplay.textContent = formatTime(hours) + ":" + formatTime(minutes) + ":" + formatTime(seconds);
}

function formatTime(unit) {
    return unit < 10 ? "0" + unit : unit;
}

function recordLap() {
    const lapTime = formatTime(hours) + ":" + formatTime(minutes) + ":" + formatTime(seconds);
    const li = document.createElement('li');
    li.textContent = lapTime;
    lapsList.appendChild(li);
}
