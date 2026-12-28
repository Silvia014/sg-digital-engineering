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
- The contact form supports Resend delivery when configured; without credentials it falls back to **copying a prepared message**, and no message is sent. Set server environment variables on the active host `RESEND_API_KEY`, `CONTACT_EMAIL_TO` (private backup inbox, BCC in production), and `CONTACT_EMAIL_FROM` (a verified Resend sender). The primary address defaults to info@sgdigitalengineering.com and can be overridden with CONTACT_BUSINESS_EMAIL. Use distinct inboxes. Never put these variables in the browser or commit them. Verify the sender domain and test an actual enquiry before launch. The honeypot alone is not adequate abuse protection at scale; implement rate limiting or CAPTCHA before public launch.
- Confirm legal notice and privacy-policy details, and whether a cookie-consent banner is needed.
- Audit website copy and project links before commercial publication.
- The intended custom domain is not purchased yet; set canonical and Open Graph URLs only once a verified launch URL exists.

## Resend test without a domain

In local development or a private Vercel Preview, set server-only variables
`RESEND_TEST_MODE=true`, `RESEND_API_KEY` and `CONTACT_EMAIL_TO` (the email
registered with Resend). Restart or redeploy. The test sender is
`onboarding@resend.dev`. Use synthetic form data and verify receipt in that inbox.
Disable test mode and set a verified `CONTACT_EMAIL_FROM` for production.
