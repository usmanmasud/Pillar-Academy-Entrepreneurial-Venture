# Pillar OS — Pillar Academy & Entrepreneurial Venture

Landing page and MVP web app for **Pillar OS**, the cloud platform behind Pillar Academy & Entrepreneurial Venture:

- **Pillar Academy Cloud**: adaptive homeschool LMS, curriculum tracker and mastery portfolio.
- **Pillar Venture Studio & Hub OS**: founder incubation, mentor matching, co-working booking and investor-readiness tracking.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Lucide icons · Fraunces + Plus Jakarta Sans.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

> **Windows note:** the `&` in this folder's name breaks npm's `.cmd` shims, so `npm run dev` fails here.
> Either rename the folder (e.g. `pillar-os`) or run Next directly:
> `node node_modules/next/dist/bin/next dev`

## Structure

| Path | Purpose |
| --- | --- |
| `app/page.tsx` | Landing page composition + Organization JSON-LD |
| `app/portal` | Member portal sign-in UI (Parent / Student / Founder / Mentor) |
| `app/safeguarding`, `app/terms` | Child Safeguarding & Privacy Policy, Terms of Service (drafts) |
| `app/api/leads/route.ts` | Validates and forwards modal-form submissions |
| `components/sections/*` | Hero, Ecosystem, Simulator, Mentorship, Traction, Platform |
| `components/dashboard/*` | Interactive dual-tab hero dashboard mockup |
| `components/forms/*`, `ModalProvider.tsx` | Discovery-call and incubation application modals |
| `lib/simulator.ts` | Pathway & Readiness Simulator engine (pure functions) |
| `lib/site.ts` | **Organization details: edit before launch** |

## Before you go live

1. **`lib/site.ts`**: set the real hub address, phone, CAC registration number, domain and social links.
2. **Custom-domain email:** AWS Activate rejects free webmail. Use an address on your own domain
   (e.g. `hello@pillarventure.org`) and make sure the website domain matches it.
3. **Traction metrics** in `components/sections/Traction.tsx` are placeholders. Replace them with verified figures.
4. **Legal pages:** fill the `[Date]`, `[Name]` placeholders and have counsel review them (NDPA 2023).
5. **Lead capture:** set `LEADS_WEBHOOK_URL` (see `.env.example`), for example a Lambda function URL that writes to
   DynamoDB and notifies via SES. Without it, submissions are only logged to the server console.
6. **Portal auth:** `components/PortalLogin.tsx` is UI only. Wire it to Amazon Cognito (Amplify Auth) or NextAuth.

## Deploy

- **AWS Amplify Hosting:** connect the Git repo; Amplify detects Next.js automatically. Add `LEADS_WEBHOOK_URL` under environment variables.
- **Vercel:** import the repo and add the same environment variable.
