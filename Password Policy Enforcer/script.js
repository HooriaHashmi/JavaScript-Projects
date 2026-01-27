const passwordInput = document.getElementById('password');
const toggleBtn = document.getElementById('toggle-visibility');
const strengthBar = document.getElementById('strength-bar');
const strengthText = document.getElementById('strength-text');

// Requirements Elements
const requirements = {
    length: document.getElementById('req-length'),
    uppercase: document.getElementById('req-uppercase'),
    lowercase: document.getElementById('req-lowercase'),
    number: document.getElementById('req-number'),
    special: document.getElementById('req-special')
};

// Toggle Password Visibility
toggleBtn.addEventListener('click', () => {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    toggleBtn.textContent = type === 'password' ? '👁️' : '🙈';
});

// Input Listener
passwordInput.addEventListener('input', () => {
    const val = passwordInput.value;
    validatePassword(val);
});

function validatePassword(password) {
    let score = 0;

    // 1. Length Check
    if (password.length >= 8) {
        setValid(requirements.length, true);
        score++;
    } else {
        setValid(requirements.length, false);
    }

    // 2. Uppercase Check
    if (/[A-Z]/.test(password)) {
        setValid(requirements.uppercase, true);
        score++;
    } else {
        setValid(requirements.uppercase, false);
    }

    // 3. Lowercase Check
    if (/[a-z]/.test(password)) {
        setValid(requirements.lowercase, true);
        score++;
    } else {
        setValid(requirements.lowercase, false);
    }

    // 4. Number Check
    if (/\d/.test(password)) {
        setValid(requirements.number, true);
        score++;
    } else {
        setValid(requirements.number, false);
    }

    // 5. Special Char Check
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
        setValid(requirements.special, true);
        score++;
    } else {
        setValid(requirements.special, false);
    }

    updateStrengthMeter(score);
}

function setValid(element, isValid) {
    const iconSpan = element.querySelector('.icon');
    if (isValid) {
        element.classList.add('valid');
        iconSpan.textContent = '✅';
    } else {
        element.classList.remove('valid');
        iconSpan.textContent = '⚪'; // or '❌' if you prefer strict feedback
    }
}

function updateStrengthMeter(score) {
    // 5 requirements total
    const percentage = (score / 5) * 100;
    strengthBar.style.width = `${percentage}%`;

    let color = '#ef4444'; // Red
    let text = 'Weak';

    if (score <= 2) {
        color = '#ef4444'; // Red
        text = 'Weak';
    } else if (score === 3) {
        color = '#f59e0b'; // Orange
        text = 'Medium';
    } else if (score === 4) {
        color = '#3b82f6'; // Blue
        text = 'Strong';
    } else if (score === 5) {
        color = '#10b981'; // Green
        text = 'Very Strong';
    }

    strengthBar.style.backgroundColor = color;
    strengthText.textContent = text;
    strengthText.style.color = color;
}
