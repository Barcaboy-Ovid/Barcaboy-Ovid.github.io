# Anto Ovid — personal academic website

Source for https://barcaboy-ovid.github.io/ : research, research software, publications, teaching, experience and the academic CV of Anto Ovid, PhD researcher in Civil Engineering at North Carolina State University.

## Build

Astro static site. Node 24.

```bash
npm ci
npm run build      # output in dist/
npm run preview
```

Deployment: GitHub Actions (`.github/workflows/deploy.yml`, manual trigger). In the repository settings, Pages → Source must be "GitHub Actions".

## Content

- Publications: only peer-reviewed records with a DOI are listed as published; one journal article is listed as accepted for publication. Counts on the homepage are computed from the records.
- Public CV: `public/assets/Anto_Ovid_Academic_CV.pdf` (also served at the legacy URL `/assets/img/ovid/CV.pdf`).
- Legacy pages are kept as they were: `/sir/`, `/OSHA-SIR/` and `/blog/blog.html`.
- The BARCAS research-vision site lives in its own repository: https://barcaboy-ovid.github.io/barcas-lab/

© Anto Ovid. Code may be reused with attribution; text, images, figures, recordings and the CV are not licensed for reuse.
