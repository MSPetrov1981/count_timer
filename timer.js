const MAX_MINUTES = 99;

const CIRCLE_RADIUS = 118;
const CIRCUMFERENCE = 2 * Math.PI * CIRCLE_RADIUS;

const timeElement = document.getElementById("time");
const statusElement = document.getElementById("status");
const finishedElement = document.getElementById("finished");

const minutesInput = document.getElementById("minutes");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

const progressCircle = document.querySelector(".ring-progress");

const progressPercent =
    document.getElementById("progressPercent");

const progressFill =
    document.getElementById("progressFill");

let totalSeconds = 60;
let remainingSeconds = 60;

let timerInterval = null;
let isRunning = false;

progressCircle.style.strokeDasharray =
    CIRCUMFERENCE;

progressCircle.style.strokeDashoffset = 0;

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;

    return (
        String(mins).padStart(2, "0") +
        ":" +
        String(secs).padStart(2, "0")
    );
}

function updateUI() {
    timeElement.textContent =
        formatTime(remainingSeconds);

    const progress =
        remainingSeconds / totalSeconds;

    const offset =
        CIRCUMFERENCE * (1 - progress);

    progressCircle.style.strokeDashoffset =
        offset;

    const percent = Math.round(progress * 100);

    progressPercent.textContent =
        `${percent}%`;

    progressFill.style.width =
        `${percent}%`;
}

function startTimer() {
    if (isRunning) return;

    const minutes = Number(minutesInput.value);

    if (
        Number.isNaN(minutes) ||
        minutes < 1 ||
        minutes > MAX_MINUTES
    ) {
        alert(
            `Введите число от 1 до ${MAX_MINUTES}`
        );

        return;
    }

    if (remainingSeconds <= 0) {
        totalSeconds = minutes * 60;
        remainingSeconds = totalSeconds;
    }

    isRunning = true;

    minutesInput.disabled = true;

    statusElement.classList.remove("hidden");
    finishedElement.classList.add("hidden");

    timerInterval = setInterval(() => {
        remainingSeconds--;

        updateUI();

        if (remainingSeconds <= 0) {
            stopTimer();

            finishedElement.classList.remove(
                "hidden"
            );
        }
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);

    timerInterval = null;

    isRunning = false;

    minutesInput.disabled = false;

    statusElement.classList.add("hidden");
}

function pauseTimer() {
    stopTimer();
}

function resetTimer() {
    stopTimer();

    const minutes =
        Number(minutesInput.value) || 1;

    totalSeconds = minutes * 60;
    remainingSeconds = totalSeconds;

    finishedElement.classList.add("hidden");

    updateUI();
}

startBtn.addEventListener(
    "click",
    startTimer
);

pauseBtn.addEventListener(
    "click",
    pauseTimer
);

resetBtn.addEventListener(
    "click",
    resetTimer
);

minutesInput.addEventListener(
    "change",
    resetTimer
);

updateUI();