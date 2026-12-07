// Mood check-in
const moodButtons = document.querySelectorAll('[data-mood]');
const suggestions = [
    'Enjoy the bright moments today. Make time for something you love.',
    'Take things one step at a time. A little fresh air might help.',
    'Make a warm drink, put on a cozy playlist and try the breathing guide below.',
    'You do not have to do everything today. Try one small thing at a time.'
];
const moodTitles = ['Enjoy the sunshine.', 'Cloudy days are okay.', 'Rainy days are okay.', 'Take it one step at a time.'];
const moodMessage = document.querySelector('#mood-message');
moodButtons.forEach(button => {
    button.addEventListener('click', () => {
        moodButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
        const index = Number(button.dataset.mood);
        const title = document.createElement('strong');
        const message = document.createElement('p');
        title.textContent = moodTitles[index];
        message.textContent = suggestions[index];
        moodMessage.replaceChildren(title, message);
        moodMessage.classList.add('selected');
    });
});

// One-minute breathing guide: five 12-second cycles.
const circle = document.querySelector('#circle');
const startButton = document.querySelector('#start');
const stopButton = document.querySelector('#stop');
const breathStatus = document.querySelector('#breath-status');
const phases = ['Breathe in', 'Hold', 'Breathe out'];
const breathPhase = document.querySelector('#breath-phase');
const breathCount = document.querySelector('#breath-count');
let timer = null;
let startedAt = 0;
let previousPhase = -1;

function finishBreathing(completed) {
    clearInterval(timer);
    timer = null;
    circle.classList.add('idle');
    circle.classList.remove('expanded');
    breathPhase.textContent = completed ? 'Well done!' : 'Ready?';
    breathCount.textContent = '';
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
    breathCount.textContent = 4 - Math.floor(elapsed / 1000) % 4;
    if (phase === previousPhase) return;
    previousPhase = phase;
    breathPhase.textContent = phases[phase];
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
    document.querySelector('#complete-message').hidden = count !== tasks.length;
    progressLabel.textContent = `${count} of ${tasks.length} done`;
}
tasks.forEach(task => task.addEventListener('change', updateProgress));
document.querySelector('#reset').addEventListener('click', () => {
    tasks.forEach(task => task.checked = false);
    updateProgress();
});
updateProgress();
