# For Grace — Girlfriend's Day

A romantic one-page site for **Grace**, made to host free on GitHub Pages.

## Preview locally

Open `index.html` in your browser, or from this folder run:

```bash
python3 -m http.server 8080
```

Then visit [http://localhost:8080](http://localhost:8080).

## Publish on GitHub Pages

1. Create a new GitHub repository (public).
2. Push this project:

```bash
git init
git add index.html styles.css script.js photos assets .nojekyll README.md .gitignore
git commit -m "Happy Girlfriend's Day for Grace"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

3. On GitHub: **Settings → Pages → Build and deployment**
   - Source: **Deploy from a branch**
   - Branch: **main** / **root** → Save

4. Your site will be live at:

`https://YOUR_USERNAME.github.io/YOUR_REPO/`

## Customize

- Edit the love letter in `index.html` (section `#letter`)
- Edit the six “why I love you” lines on the reason buttons
- Swap photos in the `photos/` folder (keep the same filenames, or update the HTML)

Made with love · August 1, 2026
