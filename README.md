# Fahim Montasir — Personal Digital Experience

A responsive, static personal portfolio built with semantic HTML5, modern CSS3, and modular vanilla JavaScript, designed for zero-config deployment on **GitHub Pages**.

## Structure

- `index.html` — Page markup, SEO & Open Graph metadata, and all portfolio sections
- `css/styles.css` — Obsidian/graphite design system, responsive grids, hairline borders, and motion rules
- `js/site-config.js` — Single file to edit placeholder projects, social profile URLs, email, and portrait photo
- `js/main.js` — Hero orbital canvas, interactive engineering mindset diagram, project filtering/modal, scroll animations, and active nav tracking
- `assets/` — Custom vector architectural project previews
- `.nojekyll` — Ensures GitHub Pages serves static files directly without Jekyll processing

## Customizing Content

Open `js/site-config.js` to replace the clearly marked editable placeholders:
- `profile.portraitImage`: set to your photo path (e.g. `assets/portrait.jpg`) or keep the editorial placeholder frame
- `socials` (`github`, `facebook`, `instagram`, `email`): add your real profile URLs and contact email
- `projects`: replace the 4 category template cards (`Mobile Applications`, `AI & Automation`, `Backend Systems`, `Experimental Engineering`) with your live repositories, screenshots, and links

## Launching on GitHub Pages

1. Initialize and push this folder (`fahim-montasir-portfolio`) to a GitHub repository (for example, `fahimmontasir.github.io` or `portfolio`):
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio launch"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```
2. On GitHub, open **Settings -> Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, pick **`main`** and **`/ (root)`**, then click **Save**.
4. Your site will be live within ~1 minute at `https://YOUR_USERNAME.github.io/YOUR_REPO/`.
