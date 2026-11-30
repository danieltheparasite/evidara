# EVIDARA website
Plain HTML/CSS/JS, no build step. Open `index.html` (needs internet for fonts and three.js).
Deploy: push this folder to GitHub, then import the repo in Vercel (framework: Other).
- Warp carousel (patients page): WebGL2, `warp.js`, driven by scroll. 3D carousel (sponsors): `cyl.js`, scroll-linked. Clouds on every page: `clouds.js`. Liquid background: `liquid.js`.
- 3D carousel (sponsors page): `cyl.js`. Liquid gradient background: `liquid.js`.
Forms and the calendar are front-end only and do not send data; connect a backend before collecting real patient information.
Trial listings, team text and sponsor copy are placeholders.
