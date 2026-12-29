# growch.org

The Growch marketing page. Plain HTML, CSS and a little JavaScript with no build step.

- `public/`: everything that is served.
- `src/worker.js`: emails contact form messages through Cloudflare Email Routing.
- `wrangler.jsonc`: Cloudflare Workers static assets, serving growch.org and www.growch.org.

Preview locally, form included: `npx wrangler dev` (put `CONTACT_TO=you@example.com` in `.dev.vars`; no real email is sent).

Setup in Cloudflare: add a secret named `CONTACT_TO` to the `growch` Worker, set to a verified Email Routing destination address.
