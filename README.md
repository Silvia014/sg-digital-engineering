# SG Digital Engineering

Independent bilingual (English/Spanish) portfolio and project-enquiry website.

## Stack
React 19 · TypeScript · TanStack Start · Tailwind CSS 4 · Vite · Nitro.

## Local development
Requires Node.js 22+ and Bun (or compatible package manager).

```bash
bun install
bun run dev
bun run build
bun run test
```

## Hosting
Deploy as **TanStack Start** on Vercel. Select repository `Silvia014/sg-digital-engineering`, project root `/`, and use the standard build command `bun run build`. Vercel's Git integration builds branches and deploys merges to `main`.

## Release blockers
- The contact form supports Resend delivery when configured; without credentials it falls back to **copying a prepared message**, and no message is sent. Set Vercel environment variables `RESEND_API_KEY`, `CONTACT_EMAIL_TO` (inbox address), and `CONTACT_EMAIL_FROM` (a verified Resend sender). Never put these variables in the browser or commit them. Verify the sender domain and test an actual enquiry before launch. The honeypot alone is not adequate abuse protection at scale; implement rate limiting or CAPTCHA before public launch.
- Confirm legal notice and privacy-policy details, and whether a cookie-consent banner is needed.
- Audit website copy and project links before commercial publication.
- Remove any old Lovable development packages from the lockfile after running `bun install` and verifying the independent build.
- The intended custom domain is not purchased yet; set canonical and Open Graph URLs only once a verified launch URL exists.

The application source was migrated from a visual prototype. Runtime and build configuration now use standard TanStack Start / Vite plugins, not Lovable's Vite configuration. Do not commit credentials or secrets.
