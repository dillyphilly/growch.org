# growch.org

The Growch marketing page. Plain HTML and CSS with no build step.

- `public/`: everything that is served.
- `wrangler.jsonc`: Cloudflare Workers static assets, serving growch.org and www.growch.org.

Preview locally: `python3 -m http.server -d public 8000`
