# Per-Digit Rolling Counter (Vanilla JS)

A lightweight per-digit rolling counter demo:
- Range: `0.00` → `999,999,999.99`, wraps back to `0.00`
- Thousand separators + two decimals
- Per-digit speed controls (ms per tick) for positions: `0.01, 0.10, 1, 10, 100, 1,000, 10,000, 100,000, 1,000,000, 10,000,000, 100,000,000`
- Adjustable Δ per tick (in cents)

## Quick Start (Local)
Open **`index.html`** in your browser.

## Deploy to GitHub Pages (no build step)
1. Create a new GitHub repository (e.g., `rolling-counter-demo`).
2. Push these files to the repository root on the `main` branch.
3. Go to **Settings → Pages**:
   - **Build and deployment** → **Source**: **Deploy from a branch**
   - **Branch**: select `main` and `/ (root)`, then **Save**.
4. Wait ~1 minute. Your site will be available at:
   `https://<your-username>.github.io/<repo-name>/`

> If you prefer Actions-based deployment, use the workflow below.

## (Optional) Deploy via GitHub Actions
This workflow builds nothing (static copy) and publishes to `gh-pages`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Pages
        uses: actions/configure-pages@v5

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: "."

      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

After the first workflow run, GitHub will auto-create the **`gh-pages`** branch and set Pages to that branch.

## Notes
- No frameworks, no modules → broad browser support (including Safari).
- File list:
  - `index.html`
  - `app.js`
  - `styles.css`
  - `.nojekyll` (optional, ensures Pages serves files as-is)
