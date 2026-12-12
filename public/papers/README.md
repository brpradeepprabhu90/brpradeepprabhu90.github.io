# Research Papers Directory (`public/papers/`)

Drop your compiled `.pdf` research papers and preprints into this folder so they are served statically by Vite and GitHub Pages.

## How to Add or Update a Paper PDF

1. Save your PDF file here using a clean, lowercase, hyphenated filename, for example:
   - `dual-parent-voice-synthesis-aac.pdf`
   - `mining-the-plate-neuro-nutritional-forecaster.pdf`

2. Reference it in `src/data/research.ts` using a **relative path** (no leading slash) so it resolves cleanly on both `<username>.github.io/<repo>/` and custom domains:
   ```ts
   pdfUrl: './papers/dual-parent-voice-synthesis-aac.pdf',
   ```

3. Push your changes to `main`. The GitHub Actions workflow (`.github/workflows/deploy.yml`) will automatically bundle everything in `public/papers/` into `dist/papers/` and deploy to GitHub Pages.

> **Tip:** Keep individual PDF files under 25 MB for fast loading and smooth GitHub Pages deployments.
