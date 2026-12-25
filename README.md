# Anvesha Rohatgi, portfolio (v9)

One red 3D thread starts in a tangle, straightens as you scroll, and becomes the working part of each project. Plain HTML, CSS and JavaScript. There is nothing to build.

## Run it on your computer

With Node.js installed, open this folder in a terminal and run `npm start`, then open the address it prints.

With Python instead: `python -m http.server 8000 --directory site`, then open http://localhost:8000.

## Put it online

On Vercel, import the project, set **Root Directory** to `site`, choose the framework preset **Other**, and leave the build command empty. On Netlify or GitHub Pages, publish the `site` folder. You need the whole folder, not only `index.html`.

## Which file to edit

| File in `site/` | What it holds |
| --- | --- |
| `index.html` | Headings, section text, background, contact links and the resume window |
| `data.js` | The "How it's built" text and links for every project, the side project list and the skills map |
| `style.css` | Colours, type and layout |
| `thread.js` | The red thread and the drawing loop |
| `worlds.js` | The 3D scenes: junction, building site, car, boutique |
| `clothes.js` | The wardrobe (16 types, 80 designs) and the code that recognises drawings |
| `work.js` | How each section behaves |
| `three.min.js` | three.js r160 (MIT licence), used unchanged |
| `img/anvesha.webp` | The character in Background |

To add a skill, add a line to `SKILLS` in `data.js` with the projects that use it. To change the email address, search `index.html` and `work.js` for `mailto:`.

The fonts (Rethink Sans and Caveat Brush) load from Google Fonts, so they need an internet connection.

## Tests (optional)

The tests need Google Chrome. Run `npm install` once, then `npm test`. They print what happened in each section. `npm run screenshots` saves pictures to `tests/screenshots`. If Chrome isn't found, set the `CHROME` variable to its path.

## Where the facts come from

Anvesha's resume, the readmes at https://github.com/Anvesha137 and https://quickrevert.tech, last checked on 24 December 2026. Simulations are labelled as simulations on the page.
