# Summit Health website

Next.js and Tailwind CSS, hosted on Vercel. Forms, booking, the member portal and email run on GoHighlevel.

    npm install
    npm run dev      # http://localhost:3000
    npm run build

- Pages: `app/` (`/`, `/programs`, `/application`, `/thank-you`, `/privacy`)
- Links, address, form ID and booking link: `components/site.ts`
- Colours and fonts: `app/globals.css`

- Client stories: `components/stories.ts` (hidden until one is added)
- Privacy page: shows on previews only until `privacyApproved` is true in `components/site.ts`
- Error alerts: set `NEXT_PUBLIC_SENTRY_DSN` in Vercel, then redeploy

Pushing to a branch creates a Vercel preview. Merging to `main` publishes the live site.

## If Vercel pauses the site

The same site can run on Cloudflare. `npm run build:cloudflare` writes it to `out/`, and
`wrangler.jsonc` tells Cloudflare how to serve it. Cloudflare build settings: build command
`npm run build:cloudflare`, deploy command `npx wrangler deploy`, variable `NEXT_PUBLIC_SENTRY_DSN`.
Then point the domain at Cloudflare. Leave the MX, TXT, `mail`, `book`, `apply` and `members`
DNS records exactly as they are.
