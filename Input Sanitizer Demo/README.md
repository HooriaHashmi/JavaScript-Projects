# Input Sanitizer Demo

## 🛡️ Overview
This project demonstrates the importance of **Input Sanitization** in web development to prevent **Cross-Site Scripting (XSS)** attacks. It visualizes the difference between handling user input raw (unsafe) vs. sanitizing it (safe) before rendering it to the DOM.

## 🚀 Features
- **Interactive Input**: Users can test their own HTML/Script injection strings.
- **Side-by-Side Comparison**:
  - **Unsafe Zone**: Renders input directly as HTML, allowing scripts to execute.
  - **Safe Zone**: Converts special characters to HTML entities, rendering them harmlessly as text.
- **Sanitization Logic**: A custom JavaScript function that escapes key characters: `<`, `>`, `&`, `"`, `'`.

## 🛠️ How to Use
1. Open `index.html` in your browser.
2. The default input `<img src=x onerror=alert('XSS')>` will automatically run a browser alert in the "Unsafe" column.
3. Try typing different HTML, like:
   - `<h1>Big Text</h1>` (Will show big in unsafe, actual text in safe)
   - `<script>console.log('hacked')</script>` (Browsers might block script tags, but other vectors work).

## 🧪 Educational Value
This tool highlights why developers should never trust user input. By turning special characters into entities (e.g., `<` becomes `&lt;`), we tell the browser to treat the input as **content**, not **code**.
