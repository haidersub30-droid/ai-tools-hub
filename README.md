# AI Tools Hub

A beginner-friendly static website with eight starter tools. It uses HTML, CSS and JavaScript and does not need an API key.

## Important
The current tools are template-based helpers and simple text processing. They are **not connected to an AI model** and do not provide live keyword volume, keyword difficulty, or verified SEO metrics. Review all output before publishing.

## Files
- `index.html` — page structure
- `style.css` — design and responsive layout
- `script.js` — tool behavior

## Run locally
Open `index.html` in a modern browser.

## Publish with GitHub Pages
1. Create a GitHub account.
2. Create a new public repository named `ai-tools-hub`.
3. Upload `index.html`, `style.css`, and `script.js` to the repository root.
4. Open repository **Settings → Pages**.
5. Under Build and deployment, choose **Deploy from a branch**.
6. Select branch `main` and folder `/ (root)`, then Save.
7. Wait for the published URL shown on the Pages settings screen.

GitHub Pages availability and account/repository restrictions can change; follow the current GitHub documentation.

## Publish with Cloudflare Pages (alternative)
You can connect the GitHub repository to Cloudflare Pages and deploy it as a static site. Follow Cloudflare's current Pages documentation.

## Next improvements
- Add original helpful content and privacy/contact pages.
- Test on mobile and across browsers.
- Only add AI APIs after checking pricing, rate limits, privacy, and secure server-side key handling. Never put secret API keys in browser JavaScript or public GitHub files.
