RAGU8 PORTFOLIO v3 (static site, no build step)

FILES  index.html, privacy.html, 404.html, robots.txt, sitemap.xml, assets/{styles.css, main.js, content.js, og-image.png, favicon.svg}

CONFIGURE BEFORE LAUNCH
1. assets/main.js -> CONFIG:
   - email: VERIFY. Your document said "https.ragu@gmail.com"; the site uses ragu@gmail.com.
   - formEndpoint: create a free form at formspree.io, paste its URL. Turn on reCAPTCHA there for extra spam protection (a honeypot and timer are already built in). Empty = form opens the visitor's email app.
   - gaId: Google Analytics ID (G-XXXX). Leave empty for no tracking. If enabled, add a cookie consent notice where your law requires it.
2. Search Console: add the verification meta tag shown in the comment in index.html, then submit https://www.ragu8.in/sitemap.xml.
3. assets/content.js: the ONLY place for projects, testimonials, publications, achievements and certifications. Empty lists hide their sections. Add verified facts only, and only with client permission.
4. Photo: add assets/ragu.jpg (600x750) and assets/ragu.webp (convert with squoosh.app or: cwebp -q 80 ragu.jpg -o ragu.webp).
5. Logos: send approved client logo files and they can replace the letter badges.
6. privacy.html: fill the bold [placeholder] (form service) and the analytics paragraph.
7. Host on Netlify/Cloudflare Pages/Vercel; set 404.html as the not-found page (automatic on Netlify and Cloudflare Pages).
NOT PUBLISHED on purpose until confirmed: the Rs 3 crore AgamWorks figure, BODHI/ABT Sakthi, fellowship title, publication titles, and any client results.
