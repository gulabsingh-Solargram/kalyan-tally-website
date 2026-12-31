# Kalyan Communication: Tally website

Plain HTML, CSS and JavaScript. GitHub Pages serves `main` at tally.kalyancommunication.com.

- `tools/strings.js`: all text in English, Hindi and Marathi
- `tools/build.js`: page layout and prices. It makes `index.html`, `hi/`, `mr/`, `sitemap.xml`, `robots.txt` and `CNAME`; do not edit those by hand
- `styles.css`: colours and layout
- `app.js`: GST switch and the WhatsApp enquiry form

After a change to `tools/`, run `node tools/build.js`.
