# Kelvin Chad Obejero — Portfolio

A personal developer portfolio with a custom visual identity, an interactive particle sculpture, project case studies, and optional synthesized sound effects.

**[View the live portfolio](https://kelvin-chad-portfolio.vercel.app)** · [Browse the source](https://github.com/KelvinChadObejero/kelvin-chad-portfolio)

## Experience

- Responsive dark-green and lime interface with custom typography and project illustrations.
- Canvas particle sculpture that responds to pointer movement and taps.
- Web Audio tones paired with sculpture pulses and project interactions; sound starts off.
- Project dialogs covering Methodica, MediKey, and collaborative Gallus / FeedSmart contributions.
- Filterable public repository archive and direct GitHub source links.
- Keyboard-accessible dialogs, visible focus states, a skip link, and reduced-motion controls.
- Animation pauses when the sculpture is off-screen or the browser tab is hidden.

## Technology

Semantic HTML, CSS, vanilla JavaScript, Canvas 2D, and the Web Audio API. No application dependencies, bundler, account system, or server-side code are required. Google Fonts is the only external visual dependency; local font fallbacks are provided.

## Run locally

From the repository root:

```sh
python -m http.server 4173 --directory dist --bind 127.0.0.1
```

Open [localhost:4173](http://127.0.0.1:4173). Serving over localhost enables the copy-email action in supported browsers.

## Deploy with Vercel

Import this GitHub repository as a Vercel project. The checked-in `vercel.json` selects the static `dist` directory. No build command, installation step, or environment variables are needed. Connect the `main` branch as the production branch to redeploy subsequent updates automatically.

Configuration reference: [Vercel project configuration](https://vercel.com/docs/project-configuration/vercel-json).

## Source guide

| File | Purpose |
| --- | --- |
| `dist/index.html` | Page structure, section copy, and metadata |
| `dist/styles.css` | Visual design, responsive layouts, and motion preferences |
| `dist/app.js` | Case studies, repository filtering, dialogs, particle rendering, and audio |
| `dist/favicon.svg` | Portfolio monogram |
| `vercel.json` | Static deployment configuration |

Check JavaScript syntax with `node --check dist/app.js`.

## Project attribution

Featured work links back to the corresponding repositories and contribution records. Methodica is a two-person team project; Gallus / FeedSmart is a collaborative project with private source. The descriptions distinguish my contributions from the broader applications. MediKey is presented as an Android prototype. Portfolio project panels are custom illustrations rather than product screenshots.

The repository archive is a curated snapshot from December 1, 2026, and can be updated in `dist/app.js`.

## Contact

[GitHub](https://github.com/KelvinChadObejero) · [Email](mailto:obejerochad@gmail.com)
