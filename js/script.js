
function updateClock() {
    const now = new Date();
    let hours = now.getHours().toString().padStart(2, '0');
    let minutes = now.getMinutes().toString().padStart(2, '0');
    let seconds = now.getSeconds().toString().padStart(2, '0');

    document.getElementById('clock').textContent = `${hours}:${minutes}:${seconds}`;
}

setInterval(updateClock, 1000);
updateClock();



let timerInterval;
let elapsedSeconds = 0;

function formatTime(totalSeconds) {
    let hrs = Math.floor(totalSeconds / 3600).toString().padStart(2, '0');
    let mins = Math.floor((totalSeconds % 3600) / 60).toString().padStart(2, '0');
    let secs = (totalSeconds % 60).toString().padStart(2, '0');
    return `${hrs}:${mins}:${secs}`;
}


document.getElementById('startBtn').addEventListener('click', () => {
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        elapsedSeconds++;
        document.getElementById('timer').textContent = formatTime(elapsedSeconds);
    }, 1000);
});

document.getElementById('stopBtn').addEventListener('click', () => {
    clearInterval(timerInterval);
});

document.getElementById('resetBtn').addEventListener('click', () => {
    clearInterval(timerInterval);
    elapsedSeconds = 0;
    document.getElementById('timer').textContent = "00:00:00";
});
