# EVIDARA website
Plain HTML, CSS and JavaScript. No build step. Open index.html (internet needed for fonts).
Deploy: push this folder to GitHub, then import it in Vercel (framework: Other).
- hero.js: interactive DNA helix (WebGL). footer.js: staircase footer. faq.js: question search. inner.css and inner.js: inner-page background, layouts and section index. site.js: shared header, forms and calendar.
Before launch:
1. Fill in INFO in footer.js (email, phone, address, company, ICO number, providers).
2. Replace YOUR-DOMAIN in every .html file with the real domain, so the sharing image loads.
3. Confirm the retention periods in privacy.html and replace sample partners, releases, articles and trials.

Forms and the calendar are front-end only. Connect a backend before collecting real patient information.
Trial listings and sponsor copy are placeholders.
- Buttons (.btn, the slide-to-confirm .sld and the home .doors) share one holographic hover, defined at the end of style.css (v13). The pointer light is set in fx.js.
