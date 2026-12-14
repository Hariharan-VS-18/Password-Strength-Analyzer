# Password Strength Analyzer

A responsive, browser-based password strength checker built with HTML, CSS and vanilla JavaScript.

## Features
- Live password strength meter: Weak, Medium, Strong and Very strong.
- Checks length, uppercase, lowercase, numbers, symbols, repeated characters and a small list of common passwords.
- Generates an 18-character password using the browser Web Crypto API (`crypto.getRandomValues`).
- Copy generated password to clipboard.
- Responsive layout for desktop and mobile.
- Password analysis happens locally in the browser; there is no backend and no password storage.

## Run
1. Extract the ZIP file.
2. Open `index.html` in a modern browser.
3. Enter a test password or click **Generate password**.

For clipboard functionality, use localhost or HTTPS if your browser requires a secure context.

## Important limitations
- The common-password check uses a small built-in list; it is not a complete password database.
- “Avoids repeated characters” is a simple uniqueness heuristic, not a check against passwords used by other people.
- This project does not check breached-password databases or store password history. Do not enter a real account password into a demo or shared computer.
- A strength score is an educational estimate, not a cryptographic security guarantee.
