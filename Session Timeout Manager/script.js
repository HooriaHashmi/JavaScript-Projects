// Configuration (in milliseconds)
// For demonstration: Warning after 5 seconds, Logout after 15 seconds.
// In production, these might be 14 mins and 15 mins respectively.
const WARNING_TIME = 5 * 1000;
const LOGOUT_TIME = 15 * 1000;

let lastActivity = Date.now();
let warningTimeout;
let logoutTimeout;
let isWarningShown = false;
let updateInterval;

const app = document.getElementById('app');
const loginScreen = document.getElementById('login-screen');
const timeoutModal = document.getElementById('timeout-modal');
const countdownSpan = document.getElementById('countdown');

// --- Initialization ---

function startSession() {
    lastActivity = Date.now();
    isWarningShown = false;

    app.classList.remove('hidden');
    loginScreen.classList.add('hidden');
    timeoutModal.classList.add('hidden');

    setupTimers();
    setupActivityListeners();
}

function endSession() {
    clearTimers();
    removeActivityListeners();

    app.classList.add('hidden');
    timeoutModal.classList.add('hidden');
    loginScreen.classList.remove('hidden');
}

// --- Timer Logic ---

function setupTimers() {
    clearTimers();

    // Set timeout to show warning
    warningTimeout = setTimeout(() => {
        showWarning();
    }, WARNING_TIME);

    // Set timeout to auto logout (failsafe, though the warning modal handles the countdown)
    logoutTimeout = setTimeout(() => {
        endSession();
    }, LOGOUT_TIME);
}

function clearTimers() {
    clearTimeout(warningTimeout);
    clearTimeout(logoutTimeout);
    if (updateInterval) clearInterval(updateInterval);
}

function resetTimer() {
    if (!isWarningShown) {
        lastActivity = Date.now();
        setupTimers();
        // Optional: specific visual feedback that timer reset
        // console.log("Activity detected. Timer reset.");
    }
}

function showWarning() {
    isWarningShown = true;
    timeoutModal.classList.remove('hidden');

    // Start countdown display logic
    updateCountdown();
    updateInterval = setInterval(updateCountdown, 1000);
}

function updateCountdown() {
    const timeLeft = LOGOUT_TIME - (Date.now() - lastActivity);

    if (timeLeft <= 0) {
        endSession();
        return;
    }

    countdownSpan.textContent = Math.ceil(timeLeft / 1000);
}

// --- Event Listeners ---

const activityEvents = ['mousemove', 'mousedown', 'keypress', 'touchmove', 'scroll'];

function setupActivityListeners() {
    activityEvents.forEach(event => {
        document.addEventListener(event, resetTimer, true);
    });
}

function removeActivityListeners() {
    activityEvents.forEach(event => {
        document.removeEventListener(event, resetTimer, true);
    });
}

// --- Button Actions ---

document.getElementById('stay-logged-in-btn').addEventListener('click', () => {
    isWarningShown = false;
    timeoutModal.classList.add('hidden');
    lastActivity = Date.now();
    setupTimers();
});

document.getElementById('modal-logout-btn').addEventListener('click', endSession);
document.getElementById('logout-btn').addEventListener('click', endSession);

document.getElementById('login-btn').addEventListener('click', () => {
    // Simulate logging back in
    startSession();
});

// Start the app
startSession();
