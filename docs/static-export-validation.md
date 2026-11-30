# VII-216: static export validation, 2026-11-30

The landing route uses client-side React to load seven existing base64 payloads
from `public/landing-parts`, then renders their HTML. There are no server API
routes in this checkout. The separate static configuration pre-renders the Next
wrapper and serves it with Cloudflare Static Assets, avoiding per-request SSR.

The existing OpenNext configuration and deploy workflows remain available.
The pinned `true-surf-app` source and deployment are unchanged. This change has
not been deployed and does not establish Free readiness for other applications.

## Local results

- Next.js 16.2.11 static export: PASS (`/` and `/_not-found` pre-rendered).
- ESLint and TypeScript: PASS.
- Wrangler 4.125.0 deployment dry run: PASS, 46 asset files, no bindings.
- Actual local Wrangler/workerd server: PASS at 390×844 and 1280×900.
- Both browser runs: decoded landing rendered, hero style present, 16 price rows,
  lesson filter shows 4 rows, price selection fills the note, demo form writes to
  localStorage, saved value survives reload, hero asset returns 200 and unknown
  path returns 404. Zero JavaScript page errors and zero external writes.

Browser tests used synthetic names/contact values. Telegram SDK and dashboard
tracker requests were stubbed; no live integration or analytics events were sent.
Those two scripts remain in the original layout. Real Telegram integration and
genuine Cloudflare Free staging acceptance remain required before cutover.

## Commands

```sh
npm ci
npm run lint
npm run build:static
npm run typecheck
npx wrangler deploy --dry-run --config wrangler.static.jsonc
npm run preview:static
```

After acceptance, `npm run deploy:static` targets the existing `true-surf` Worker
and custom domain. Roll back by redeploying a known-good OpenNext version using
the existing workflow. No data migration or deletion is involved.

References: [Next.js static exports](https://nextjs.org/docs/app/guides/static-exports),
[Cloudflare HTML routing](https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/),
[Cloudflare pricing](https://developers.cloudflare.com/workers/platform/pricing/).
