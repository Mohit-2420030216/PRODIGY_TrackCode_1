let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let running = false;

const display = document.getElementById("display");
const lapList = document.getElementById("lapList");

function updateDisplay() {

    let time = elapsedTime;

    let hours = Math.floor(time / 3600000);
    time %= 3600000;

    let minutes = Math.floor(time / 60000);
    time %= 60000;

    let seconds = Math.floor(time / 1000);

    let milliseconds = time % 1000;

    display.textContent =
        `${String(hours).padStart(2,"0")}:` +
        `${String(minutes).padStart(2,"0")}:` +
        `${String(seconds).padStart(2,"0")}.` +
        `${String(milliseconds).padStart(3,"0")}`;
}

document.getElementById("start").addEventListener("click", () => {

    if(running) return;

    running = true;

    startTime = Date.now() - elapsedTime;

    timerInterval = setInterval(() => {

        elapsedTime = Date.now() - startTime;

        updateDisplay();

    },10);

});

document.getElementById("pause").addEventListener("click", () => {

    if(!running) return;

    running = false;

    clearInterval(timerInterval);

});

document.getElementById("reset").addEventListener("click", () => {

    running = false;

    clearInterval(timerInterval);

    elapsedTime = 0;

    updateDisplay();

    lapList.innerHTML = "";

});

document.getElementById("lap").addEventListener("click", () => {

    if(!running) return;

    const lap = document.createElement("li");

    lap.textContent = display.textContent;

    lapList.prepend(lap);

});

updateDisplay();