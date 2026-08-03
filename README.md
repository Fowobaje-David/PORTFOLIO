# Fowobaje David · Portfolio

Personal site for Fowobaje David, Design Engineer and Fullstack Engineer at CoralPay and Bitnob.

Hand-written HTML, CSS, and vanilla JavaScript. No framework, no build step, no dependencies to install.

## Running locally

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```

## Structure

```
index.html        markup for the whole page
css/style.css     glassmorphism design system and layout
js/script.js      preloader, scroll reveals, cursor glow, nav
js/ifa.js         IFÁ, the portfolio assistant
images/           project screenshots and portrait
```

## IFÁ

IFÁ is the assistant behind the `⌘K` button. It runs entirely in the browser
with no API key and no server: a small retrieval engine scores each question
against a hand-written knowledge base and answers with the best match, or says
it does not know rather than guessing.

To change what it knows, edit the `BRAIN` array at the top of `js/ifa.js`.
Each entry has an `id`, a list of keywords and phrases (`k`), and an HTML
answer (`a`).

## Deployment

Static site. Vercel serves it as-is with no build command and no output
directory setting.
