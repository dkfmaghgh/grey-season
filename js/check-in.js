// Mood check-in
const moodButtons = document.querySelectorAll('[data-mood]');
const suggestions = [
    'Enjoy the bright moments today. Make time for something you love.',
    'Take things one step at a time. A little fresh air might help.',
    'Make yourself a warm drink and give yourself time to rest.',
    'You do not have to do everything today. Try one small thing at a time.'
];
moodButtons.forEach(button => {
    button.addEventListener('click', () => {
        moodButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
        document.querySelector('#mood-message').textContent = suggestions[Number(button.dataset.mood)];
    });
});

// One-minute breathing guide: five 12-second cycles.
const circle = document.querySelector('#circle');
const startButton = document.querySelector('#start');
const stopButton = document.querySelector('#stop');
const breathStatus = document.querySelector('#breath-status');
const phases = ['Inhale', 'Hold', 'Exhale'];
let timer = null;
let startedAt = 0;
let previousPhase = -1;

function finishBreathing(completed) {
    clearInterval(timer);
    timer = null;
    circle.classList.add('idle');
    circle.classList.remove('expanded');
    circle.textContent = completed ? 'Well done!' : 'Ready?';
    breathStatus.textContent = completed ? 'One minute complete.' : 'Breathing guide stopped.';
    startButton.disabled = false;
    stopButton.disabled = true;
    if (document.activeElement === stopButton) startButton.focus();
}
function updateBreathing() {
    const elapsed = performance.now() - startedAt;
    if (elapsed >= 60000) {
        finishBreathing(true);
        return;
    }
    const phase = Math.floor(elapsed / 4000) % 3;
    if (phase === previousPhase) return;
    previousPhase = phase;
    circle.textContent = phases[phase];
    breathStatus.textContent = `${phases[phase]} for 4 seconds.`;
    circle.classList.toggle('expanded', phase !== 2);
}
startButton.addEventListener('click', () => {
    if (timer !== null) return;
    circle.classList.remove('idle');
    previousPhase = -1;
    startedAt = performance.now();
    startButton.disabled = true;
    stopButton.disabled = false;
    stopButton.focus();
    updateBreathing();
    timer = setInterval(updateBreathing, 100);
});
stopButton.addEventListener('click', () => finishBreathing(false));

// Daily wellness checklist
const tasks = [...document.querySelectorAll('#tasks input')];
const progress = document.querySelector('#progress');
const progressLabel = document.querySelector('#progress-label');
function updateProgress() {
    const count = tasks.filter(task => task.checked).length;
    progress.value = count;
    progressLabel.textContent = `${count} of ${tasks.length} done`;
}
tasks.forEach(task => task.addEventListener('change', updateProgress));
document.querySelector('#reset').addEventListener('click', () => {
    tasks.forEach(task => task.checked = false);
    updateProgress();
});
updateProgress();
