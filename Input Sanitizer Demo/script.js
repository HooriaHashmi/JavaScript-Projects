document.getElementById('sanitize-btn').addEventListener('click', processInput);

// Allow Enter key to submit
document.getElementById('user-input').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') processInput();
});

function processInput() {
    const rawInput = document.getElementById('user-input').value;

    // 1. UNSAFE HANDLING (Simulated)
    // We insert it as innerHTML to show what happens. 
    // NOTE: Modern browsers often block simple <script> tags injected this way, 
    // but events like <img onerror> still execute.
    const unsafeOutput = document.getElementById('unsafe-output');
    unsafeOutput.innerHTML = rawInput;

    document.getElementById('unsafe-code').textContent = rawInput;

    // 2. SAFE HANDLING (Sanitization)
    const sanitizedInput = sanitize(rawInput);

    const safeOutput = document.getElementById('safe-output');
    safeOutput.innerHTML = sanitizedInput; // Safe because we escaped chars

    document.getElementById('safe-code').textContent = sanitizedInput;

    // 3. LOGGING
    logSanitization(rawInput, sanitizedInput);
}

/**
 * Basic Sanitizer Function
 * Replaces unsafe characters with HTML entities.
 */
function sanitize(str) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#x27;',
        "/": '&#x2F;',
    };
    const reg = /[&<>"'/]/ig;
    return str.replace(reg, (match) => map[match]);
}

function logSanitization(original, cleaned) {
    const logList = document.getElementById('log-list');
    const li = document.createElement('li');

    if (original === cleaned) {
        li.textContent = `No dangerous characters found.`;
    } else {
        li.innerHTML = `Sanitized input: <span class="highlight">${original}</span> changed to <span class="highlight">${cleaned}</span>`;
    }

    // Add to top
    logList.insertBefore(li, logList.firstChild);
}

// Initial run
processInput();
