# Portfolio

Minimal static portfolio site — plain HTML/CSS/JS, no build step.

## Edit content

- [index.html](index.html) — text, projects, links
- [style.css](style.css) — colors, spacing, layout
- [script.js](script.js) — small behaviors (currently just the footer year)

## Publish on GitHub Pages

1. Create a repo named `<your-username>.github.io` on GitHub (for a root-level site), or any repo name if you're fine with a `/reponame/` path.
2. Push this folder's contents to that repo's default branch:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-username>.github.io.git
   git push -u origin main
   ```
3. In the repo's Settings → Pages, set the source to the `main` branch, root folder (`/`). If you used `<username>.github.io` as the repo name, no extra config is needed — it publishes automatically.
4. Your site will be live at `https://<your-username>.github.io` (or `https://<your-username>.github.io/<reponame>/`).

## Local preview

Just open [index.html](index.html) in a browser, or serve it:
```bash
python3 -m http.server
```
