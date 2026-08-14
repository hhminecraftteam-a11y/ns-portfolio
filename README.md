# NS — Personal Portfolio (Scaffold)

This repository contains a high-end personal portfolio scaffold for NS (Nazar Semenenko) built with Next.js (App Router), Tailwind CSS and Framer Motion. It emphasizes a dark-luxury aesthetic, glassmorphism, and an interactive canvas hero.

## Quick start

```bash
npm install
npm run dev
```

Available scripts:

| Script | Description |
|---|---|
| `npm run dev` | Start development server at `http://localhost:3000` |
| `npm run build` | Produce production build (also generates `sitemap.xml` via postbuild) |
| `npm run start` | Run production server |
| `npm run lint` | Lint with ESLint (flat config) |
| `npm test` | Run unit tests (Jest + React Testing Library) |
| `npm run e2e` | Run e2e tests (Playwright) |
| `npm run deploy:vercel` | Deploy to Vercel (CLI) |

## Environment variables

Create `.env.local` in the project root with the following variables (required for contact form):

```
# Mail delivery (priority: SendGrid → Mailgun → SMTP → log-only fallback)
SENDGRID_API_KEY=          # SendGrid API key
MAILGUN_API_KEY=           # Mailgun API key
MAILGUN_DOMAIN=            # Mailgun domain (e.g. mg.nazarka.dev)
SMTP_HOST=                 # SMTP host (e.g. smtp.sendgrid.net)
SMTP_PORT=                 # SMTP port (e.g. 587)
SMTP_USER=                 # SMTP username
SMTP_PASS=                 # SMTP password
SENDER_EMAIL=no-reply@nazarka.dev  # Sender address
RECIPIENT_EMAIL=you@domain.tld  # Recipient address

# Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX  # Google Analytics ID (loaded only after consent)
```

- If `SENDGRID_API_KEY` is set → SendGrid is used
- Otherwise, if `MAILGUN_API_KEY` + `MAILGUN_DOMAIN` are set → Mailgun is used
- Otherwise, if `SMTP_HOST` + `SMTP_USER` are set → SMTP via nodemailer is used
- If no provider is configured, messages are stored locally in `data/messages.json` and a log note is shown

## Local development

```bash
npm install      # Install dependencies (includes nodemailer, jest, @playwright/test)
npm run dev      # Run dev server (UI accessible, modals & parallax work)
npm run build    # Build production (generates sitemap.xml)
npm run test     # Run unit tests
npm run e2e      # Run e2e tests (install browsers first: npx playwright install)
npm run lint     # Lint with ESLint flat config
```

## Deployment

### Vercel (recommended)

```bash
npm run deploy:vercel
# or:
vercel --prod
```

The `postbuild` hook in `package.json` (`node scripts/generate-sitemap.js`) runs after every build, keeping `public/sitemap.xml` fresh.

### Azure (optional)

Deploy as a Node.js app to Azure App Service. Set the above environment variables in the Azure portal > Application settings. Use `npm run build` then `npm run start` on the server.

## SEO & SEO tools

- `public/robots.txt` — references `https://nazarka.dev/sitemap.xml`
- `public/sitemap.xml` — auto-generated after `npm run build`; includes `/` and all project slugs from `data/projects.json`
- `public/og-preview.svg` — open graph image
- Consent banner (EN/UA/RU) controls Google Analytics loading via `NEXT_PUBLIC_GA_ID`
- `<link rel=preconnect>` for fonts and `dns-prefetch` for analytics already in place

## Accessibility & QA

- Run Lighthouse / axe to verify contrast, aria-labels, and tab order
- Modal includes focus trap and Escape-key closing
- Contact form labels are `htmlFor`-linked; honeypot is hidden from screen readers (`aria-hidden`, `position: absolute`)
- All text is localized via the `LocaleProvider` (EN / UA / RU)

## Tests

- **Unit:** `npm test` runs Jest + React Testing Library for `ContactForm`, `Modal`, `Projects`
- **E2E:** `npm run e2e` runs Playwright tests: homepage load, project navigation, modal open

---

Built with Next.js 16, Tailwind CSS 3, Framer Motion 10, and powered by Azure OpenAI Foundry.