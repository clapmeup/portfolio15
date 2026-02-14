let timer;
let isRunning = false;
let time = 0;
const clockDisplay = document.getElementById('stopwatchdisplay');
const startStopButton = document.getElementById('startStopButton');
const resetButton = document.getElementById('resetButton');

startStopButton.addEventListener('click', () => {
    if (isRunning) {
        clearInterval(timer);
        startStopButton.textContent = 'Start';
    } else {
        timer = setInterval(updateTime, 10); // update every 10ms
        startStopButton.textContent = 'Stop';
    }
    isRunning = !isRunning;
});
resetButton.addEventListener('click', () => {
    clearInterval(timer);
    time = 0;
    isRunning = false;
    clockDisplay.textContent = formatTime(time);
    startStopButton.textContent = 'Start'; // Change button back to Start
});
function updateTime() {
    time += 10; // increment by 10ms
    clockDisplay.textContent = formatTime(time);
}
function formatTime(ms) {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const milliseconds = ms % 1000;
    return `${padZero(minutes)}:${padZero(seconds)}.${padZero(milliseconds, 3)}`;
}
function padZero(num, length = 2) {
    return num.toString().padStart(length, '0');
}
