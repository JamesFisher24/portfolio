# James Fisher — Engineering Portfolio (`projects.fisherlabs.org`)

Zero-build static engineering portfolio site built with HTML, CSS, and vanilla JavaScript, paired with a dedicated 1-page printable PDF summary (`summary.html`).

Live site: [https://projects.fisherlabs.org](https://projects.fisherlabs.org)

## Project Structure

- `index.html` — Minimalist editorial portfolio (Hero, About & Education, Industry Experience, filterable Engineering Projects with full-detail modals and URL hash deep links, Technical Skills & Shop Capabilities).
- `summary.html` — Dedicated 1-page printable US Letter PDF summary (open in browser and click **Print / Save as PDF**).
- `js/projects.js` — Single source of truth for profile, internships, projects, coursework, and skills.
- `js/app.js` — Discipline tag filtering, modal galleries, and `#project-id` hash deep-linking.
- `css/styles.css` & `css/print.css` — Light-mode editorial styling and `@media print` rules.
- `assets/images/` & `assets/docs/` — Web-optimized hardware/CAD visuals and linked public PDF reports.
- `CNAME` & `.nojekyll` — GitHub Pages configuration for `projects.fisherlabs.org`.

## Local Preview

From the workspace root:

```bash
python3 -m http.server 8000
```

Then open:
- Portfolio: `http://localhost:8000/`
- Printable PDF Summary: `http://localhost:8000/summary.html`

## GitHub Pages Deployment

Deployed directly from the `main` branch (`/ (root)`) with custom domain `projects.fisherlabs.org` (`CNAME` record pointing `projects` → `jamesfisher24.github.io`, HTTPS enforced).
