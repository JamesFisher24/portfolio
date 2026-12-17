# James Fisher — Engineering Portfolio (`projects.fisherlabs.org`)

Zero-build static engineering portfolio site built with HTML, CSS, and vanilla JavaScript, paired with a dedicated printable 1–2 page PDF summary (`summary.html`).

## Project Structure

- `index.html` — Main minimalist editorial portfolio site with interactive tag filtering and project detail modals.
- `summary.html` — Dedicated 1–2 page printable summary (open in browser and click **Print / Save as PDF**).
- `js/projects.js` — Single source of truth for all project cards, metrics, coursework, and skills.
- `js/app.js` — Filter bar, card renderer (`Problem → What I Built → Tools/Skills → Result/Metrics → Links/Media`), and detail modal logic.
- `css/styles.css` & `css/print.css` — Editorial light-mode design system and `@media print` US Letter layout.
- `assets/images/` — Drop folder for CAD renders, bridge photos, build photos, and diagrams.
- `assets/docs/` — Drop folder for public PDF reports or resume exports.
- `CNAME` & `.nojekyll` — Ready for GitHub Pages custom domain (`projects.fisherlabs.org`).

## Local Preview

From the workspace root:

```bash
python3 -m http.server 8000
```

Then open:
- Portfolio: `http://localhost:8000/`
- Printable PDF Summary: `http://localhost:8000/summary.html`

## Deploying to GitHub Pages

1. Initialize a Git repo and push to GitHub (e.g., `JamesFisher24/portfolio` or your chosen repo).
2. In GitHub **Settings → Pages**, deploy from the `main` branch (`/ (root)`).
3. In your DNS provider for `fisherlabs.org`, add a `CNAME` record for `projects` pointing to `jamesfisher24.github.io`.
4. Confirm `projects.fisherlabs.org` in GitHub Pages settings and enable **Enforce HTTPS**.

## Remaining `[TBD]` Items to Fill In

1. **CAD Renders & Visuals:** SolidWorks, FreeCAD, or KiCad 3D views (`PNG/WebP/SVG`) + architecture diagram for the AI Hardware Design System.
2. **Build Photos & Videos:** Selected images from Google Drive (`Bridge.jpg`, `Bridge Photos`), Chess Machine prototypes, robotics competition media, and any non-confidential internship photos.
3. **GitHub URLs & Repo Status:** Confirm public repos beyond `Chess-Machine` and status of any prototype code for the Autonomous AI Hardware Design System.
4. **Exact Dates & Titles:** Internship dates/terms at WM International Engineering, robotics league/team/years/awards, and Steinlite role dates (if included).
5. **Personal Project Curation:** Select which `fisherlabs.org` / RF / homelab / hardware backlog projects are public-safe and ready to showcase (excluding internal IPs, credentials, login codes, or exploit details).
6. **Public Paper / Report Links:** Title/citation for the co-authored DME alternative fuel paper (if public) and permission to link academic PDF reports (Statics Bridge, Comet 1).
