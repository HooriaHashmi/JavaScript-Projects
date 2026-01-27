# Session Timeout Manager

## ⏱️ Overview
This project implements a secure session timeout mechanism in JavaScript. It automatically logs users out after a period of inactivity to protect sensitive information, a critical feature for banking apps, admin portals, and secure dashboards.

## 🚀 Features
- **Inactivity Tracking**: Monitors mouse movement, keyboard usage, and clicks.
- **Warning System**: Displays a modal notification before the session actually expires.
- **Countdown Timer**: Shows exactly how many seconds are left before auto-logout.
- **Auto-Logout**: Securely transitions the user to a "logged out" state when time runs out.

## 🛠️ How to Use
1. Open `index.html` in any web browser.
2. The session starts immediately.
3. **Wait 5 seconds** without moving your mouse to see the warning modal.
4. You can either:
   - Click **"Keep me signed in"** to reset the timer.
   - Wait another **10 seconds** to be automatically logged out.

## ⚙️ Configuration
You can adjust the timeout settings in `script.js`:
```javascript
// Current settings for fast demonstration:
const WARNING_TIME = 5 * 1000;  // 5 seconds
const LOGOUT_TIME = 15 * 1000;  // 15 seconds (Total)

// Recommended Production Usage:
// const WARNING_TIME = 14 * 60 * 1000; // 14 minutes
// const LOGOUT_TIME = 15 * 60 * 1000;  // 15 minutes
```
