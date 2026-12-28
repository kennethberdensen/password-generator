# Password Generator

A clean, responsive web app that creates strong random passwords entirely in your browser. Built with plain HTML, CSS and JavaScript, with a focus on doing the security basics correctly.

**Live demo:** https://kennethberdensen.github.io/password-generator/ (works once GitHub Pages is enabled, see below)

## Key features

- Choose a length from 8 to 128 characters (slider or number box)
- Include uppercase letters, lowercase letters, numbers and special characters
- Optionally exclude similar-looking characters (`I l 1 | O o 0`)
- Strength indicator based on estimated entropy
- Copy to clipboard, with a fallback for browsers without the Clipboard API
- Clear error messages for invalid options
- Responsive layout for desktop and mobile

## Security notes

- Randomness comes from `crypto.getRandomValues`, never `Math.random`.
- Rejection sampling avoids modulo bias.
- Every password contains at least one character from each selected type. Passwords that miss a type are thrown away and regenerated, so all valid passwords stay equally likely.
- Passwords are never stored or transmitted: no `localStorage`, cookies, analytics or backend.
- A Content Security Policy blocks network requests from scripts, and the Bootstrap stylesheet is checked with Subresource Integrity.

The entropy figure is an estimate (`length x log2(number of possible characters)`). A copied password stays on your clipboard until you copy something else.

## Technologies

HTML5, CSS3, JavaScript (no framework or build step) and Bootstrap 5 (CSS from a CDN).

## Screenshots

| Desktop | Mobile |
| --- | --- |
| ![Password Generator on desktop](docs/screenshots/desktop.png) | ![Password Generator on mobile](docs/screenshots/mobile.png) |

## Project structure

```
password-generator/
├── index.html          Page markup
├── css/style.css       Theme and styles
├── js/generator.js     Password logic (no page access)
├── js/app.js           User interface
├── tests/              Browser-based tests
└── docs/screenshots/   Images used in this README
```

## Installation

There is nothing to install or build. You need a modern web browser, plus an internet connection to load Bootstrap.

```bash
git clone https://github.com/kennethberdensen/password-generator.git
```

The clone command works after you have published the repository.

## Run locally

Open `index.html` in your browser, or start a small local server from the project folder:

```bash
python3 -m http.server 8095
```

Then visit http://localhost:8095

## Usage

1. Set the password length.
2. Switch character types on or off. A new password appears after every change.
3. Press **Generate new password** for another one.
4. Press **Copy to clipboard** and paste it into your password manager.

## Tests

Open `tests/tests.html` in a browser (for example http://localhost:8095/tests/tests.html). The page lists each check as PASS or FAIL.

## Publish to GitHub

1. Sign in on [github.com](https://github.com) and open [github.com/new](https://github.com/new).
2. Name the repository `password-generator`, choose **Public**, and leave "Add a README", ".gitignore" and "license" unchecked.
3. Click **Create repository**.
4. In the project folder, connect and push:

   ```bash
   git remote add origin https://github.com/kennethberdensen/password-generator.git
   git push -u origin main
   ```

   If Git asks for a password, use a [personal access token](https://github.com/settings/tokens), not your account password.

### Enable GitHub Pages (live demo)

1. In the repository, open **Settings** > **Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Choose branch **main** and folder **/ (root)**, then click **Save**.
4. Wait a minute or two, then open https://kennethberdensen.github.io/password-generator/
