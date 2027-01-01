# Kaos Muay Thai website

Marketing site for KAOSMT, a Muay Thai and self-defense academy in Helena, MT. Built with Next.js 16 (App Router), TypeScript and Tailwind CSS v4, and deployed on [Vercel](https://vercel.com).

Live site: https://www.kaos-mt.com (`kaos-mt.com` redirects to `www`).

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build. Must pass before merging to `main` |
| `npm run start` | Serve the production build locally |
| `npm run lint` | Run ESLint |

Put local environment variables in `.env.local`, which is not committed.

## Deployment (Vercel)

- Merging to `main` deploys to production automatically, so only merge production-ready code.
- Every pull request gets a Vercel preview deployment, and its status shows as a check on the PR.
- Environment variables live in the Vercel project settings, never in committed files.

### Environment variables

| Variable | Used for |
| --- | --- |
| `RESEND_API_KEY` | Sending contact and kids-inquiry form emails through Resend |

## Project layout

- `src/app/(main)/` holds the main pages: home, about, contact and schedule.
- `src/app/classes/` and `src/app/kids-muay-thai/` are standalone landing pages.
- `src/app/api/` holds the form API routes. Both forms email submissions through Resend; nothing is stored in a database.
- `src/components/sections/` has one component per page section.
- `src/components/layout/` has the shared header and footer.
