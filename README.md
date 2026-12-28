# Summit Health website

Next.js and Tailwind CSS, hosted on Vercel. Forms, booking, the member portal and email run on GoHighlevel.

    npm install
    npm run dev      # http://localhost:3000
    npm run build

- Pages: `app/` (`/`, `/programs`, `/application`, `/thank-you`)
- Links, address, form ID and booking link: `components/site.ts`
- Colours and fonts: `app/globals.css`

Pushing to a branch creates a Vercel preview. Merging to `main` publishes the live site.
