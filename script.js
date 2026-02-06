let sosActive = false;
let countdown = 5;
let countdownInterval;

const sosButton = document.getElementById('sosButton');
const status = document.getElementById('status');
const timer = document.getElementById('timer');
const cancelBtn = document.getElementById('cancelBtn');
const flashOverlay = document.getElementById('flashOverlay');

sosButton.onclick = () => {
    if (!sosActive) startSOS();
};

cancelBtn.onclick = cancelSOS;

function startSOS() {
    sosActive = true;
    countdown = 5;

    sosButton.classList.add('active');
    timer.classList.add('active');
    cancelBtn.classList.add('active');
    timer.textContent = countdown;

    countdownInterval = setInterval(() => {
        countdown--;
        timer.textContent = countdown;

        if (countdown === 0) {
            clearInterval(countdownInterval);
            activateEmergency();
        }
    }, 1000);
}

function activateEmergency() {
    status.classList.add('active');
    timer.classList.remove('active');
    flashOverlay.classList.add('active');

    activateFeature('feature1');
    activateFeature('feature2');
    activateFeature('feature3');
    activateFeature('feature4');
    activateFeature('feature5');
}

function activateFeature(id) {
    document.getElementById(id).classList.add('active');
}

function cancelSOS() {
    sosActive = false;
    clearInterval(countdownInterval);

    sosButton.classList.remove('active');
    status.classList.remove('active');
    timer.classList.remove('active');
    cancelBtn.classList.remove('active');
    flashOverlay.classList.remove('active');

    document.querySelectorAll('.feature-item')
        .forEach(f => f.classList.remove('active'));
}
