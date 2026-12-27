# Mellow Studio

A neon cyberpunk interactive landing page built with plain HTML, CSS, and JavaScript. It is ready to deploy on GitHub Pages.

## Preview locally

You can open `index.html` directly, or run a small local server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to GitHub Pages

1. Create a new GitHub repository (for example, `mellow-studio`).
2. Upload all files in this folder to the repository root:
   - `index.html`
   - `style.css`
   - `script.js`
   - `README.md`
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then click **Save**.
6. Wait for the deployment to finish. Your site will appear at:
   `https://YOUR-USERNAME.github.io/mellow-studio/`

For a user/organization site repository named `YOUR-USERNAME.github.io`, the URL is:
`https://YOUR-USERNAME.github.io/`

## Customize

- Change the studio copy and email address in `index.html`.
- Change colors and typography variables at the top of `style.css`.
- Edit interactions and particle behavior in `script.js`.

## Notes

- No build step is required.
- No backend or database is included.
- Google Fonts are loaded from an external service; the site still works with fallback fonts if unavailable.
- The contact email is a placeholder and should be replaced before publishing.
