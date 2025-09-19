const circle = document.querySelector('.circle');
const instruction = document.getElementById('instruction');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const durationInput = document.getElementById('duration');
const audio = document.getElementById('background-audio');

let sessionTimer;
let cycleTimer;
let sessionEndTime;

function startSession() {
  const minutes = parseInt(durationInput.value, 10) || 3;
  sessionEndTime = Date.now() + minutes * 60 * 1000;

  startBtn.disabled = true;
  stopBtn.disabled = false;
  audio.play();

  cycle(); // kick off first cycle
  sessionTimer = setInterval(() => {
    if (Date.now() >= sessionEndTime) stopSession();
  }, 1000);
}

function cycle() {
  // Breathe In
  instruction.textContent = 'Breathe In';
  circle.style.transform = 'scale(1)';
  
  cycleTimer = setTimeout(() => {
    // Hold
    instruction.textContent = 'Hold';
    setTimeout(() => {
      // Breathe Out
      instruction.textContent = 'Breathe Out';
      circle.style.transform = 'scale(0.7)';
      setTimeout(cycle, 4000); // loop again after exhale
    }, 3000);
  }, 4000);
}

function stopSession() {
  clearInterval(sessionTimer);
  clearTimeout(cycleTimer);
  instruction.textContent = 'Session Ended';
  circle.style.transform = 'scale(0.7)';
  startBtn.disabled = false;
  stopBtn.disabled = true;
  audio.pause();
  audio.currentTime = 0;
}

startBtn.addEventListener('click', startSession);
stopBtn.addEventListener('click', stopSession);
