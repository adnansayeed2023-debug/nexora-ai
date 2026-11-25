# NEXORA AI — Smart Business Solutions

A premium, fully responsive business website with a working AI chatbot, built with
Next.js 15, React 19, TypeScript, Tailwind CSS 4, Framer Motion and Lucide icons.
The chatbot ("Nova") calls the Claude API through a secure server route.

> Demo portfolio project. NEXORA AI and all client names are fictional.

## Quick start

```bash
npm install
cp .env.example .env.local   # then add your ANTHROPIC_API_KEY
npm run dev                  # http://localhost:3000
```

Production build: `npm run build && npm start`.

## Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `ANTHROPIC_API_KEY` | For the chatbot | Claude API key from https://console.anthropic.com/ (Settings → API Keys). Server-only. |
| `ANTHROPIC_MODEL` | No | Override the model (default `claude-opus-5-5`). |
| `CONTACT_WEBHOOK_URL` | No | Forward contact/newsletter submissions as JSON to Zapier, Make, Slack, Formspree, etc. Without it, submissions are validated and logged on the server. |
| `NEXT_PUBLIC_SITE_URL` | No | Your production URL, used for metadata, sitemap and robots.txt. |

Without `ANTHROPIC_API_KEY` the site still works: the chat window opens and tells the
visitor that live answers are switched off, and points them to the Contact page.

## Deploy

**Vercel:** import the project, add the environment variables in Project Settings →
Environment Variables, deploy. **Netlify:** same, using the Next.js runtime (auto-detected).
The API key is only read on the server, so never prefix it with `NEXT_PUBLIC_`.

## Architecture

```
src/
├── app/                      # App Router pages (each exports SEO metadata)
│   ├── page.tsx              # Home
│   ├── about/ services/ ai-solutions/ portfolio/ pricing/ contact/
│   ├── api/chat/route.ts     # Claude streaming endpoint (server-only key, validation, rate limit)
│   ├── api/contact/route.ts  # Contact + newsletter endpoint (validation, honeypot, webhook)
│   ├── layout.tsx            # Fonts, global metadata, JSON-LD, navbar, footer, chat widget
│   ├── sitemap.ts robots.ts not-found.tsx
├── components/
│   ├── layout/               # Navbar (sticky, mobile menu), Footer, NewsletterForm
│   ├── ui/                   # Button, Section/Container/Heading, Reveal (scroll animation), Icon, Logo
│   ├── sections/             # Hero, Stats, Services, Process, Testimonials, Pricing, FAQ,
│   │                         # Portfolio grid + SVG project art, Contact form, CTA band
│   └── chat/                 # ChatWidget, safe Markdown renderer, "Ask Nova" buttons
└── lib/
    ├── site.ts               # All site content in one place (services, plans, projects, FAQ...)
    └── chat-knowledge.ts     # Builds the chatbot's system prompt from site.ts
```

### How the chatbot works

1. `ChatWidget` sends the conversation to `POST /api/chat`.
2. The route validates the payload (roles, max 20 messages, 2,000 chars each) and applies a
   per-IP rate limit (15 requests/minute per server instance).
3. It calls Claude with a system prompt generated from `lib/site.ts`, so answers always match
   the website's services, pricing and FAQ, and streams the text back to the browser.
4. Errors (missing/invalid key, rate limits, network issues) become friendly messages in the chat.
   The model's output is rendered by a tiny Markdown renderer that never injects HTML.

To customize the assistant, edit `lib/site.ts` (content) or `lib/chat-knowledge.ts` (tone and rules).

## Quality checklist

- Fully responsive (tested at 390px, 820px and 1440px, no horizontal scroll)
- Accessible: skip link, semantic landmarks, labelled controls, keyboard-friendly menus,
  `aria-expanded`/`aria-pressed` states, visible focus rings, reduced-motion support
- SEO: per-page titles and descriptions, canonical URLs, Open Graph, sitemap, robots, JSON-LD
- All visuals are original (SVG/CSS), so there are no stock-photo licensing issues
