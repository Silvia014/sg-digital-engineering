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
- The contact form currently **prepares text but does not send an email**; add a server-side provider and configure secret environment variables before accepting enquiries.
- Confirm legal notice and privacy-policy details, and whether a cookie-consent banner is needed.
- Audit website copy and project links before commercial publication.
- Remove any old Lovable development packages from the lockfile after running `bun install` and verifying the independent build.
- The intended custom domain is not purchased yet; set canonical and Open Graph URLs only once a verified launch URL exists.

The application source was migrated from a visual prototype. Runtime and build configuration now use standard TanStack Start / Vite plugins, not Lovable's Vite configuration. Do not commit credentials or secrets.
