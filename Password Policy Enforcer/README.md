# Password Policy Enforcer

## 🔐 Overview
This project visualizes granular password strength requirements in real-time. Instead of a generic "Good/Bad" indicator, it provides users with specific feedback on what their password is missing (e.g., "Add a number").

## 🚀 Features
- **Real-Time Validation**: Checks inputs interactively as the user types.
- **Visual Feedback**:
  - **Checklist**: Turns green (`✅`) when a specific rule is met.
  - **Strength Meter**: A progress bar that changes color (Red -> Yellow -> Green) based on complexity.
- **Toggle Visibility**: Users can view their password to ensure they typed it correctly.

## 🛠️ How to Use
1. Open `index.html` in your browser.
2. Start typing in the password field.
3. Watch the requirements list update automatically.
4. Try to satisfy all 5 rules to get a "Very Strong" rating!

## 📜 Rules Enforced
1. **Length**: 8+ characters.
2. **Uppercase**: At least one `A-Z`.
3. **Lowercase**: At least one `a-z`.
4. **Number**: At least one `0-9`.
5. **Special Character**: At least one symbol (e.g., `! @ # $`).
