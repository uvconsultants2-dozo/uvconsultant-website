# UV Consultants website

The full marketing website for UV Consultants: homepage, four service pages, engagement models, industries, about, case scenarios, insights, careers, contact and legal pages.

Built with Next.js, React and TypeScript. It exports to plain static files, and one small Cloudflare Worker handles the contact form.

## Run it on your computer

You need Node.js 22 or newer.

```bash
npm install
npm run dev        # http://localhost:3000, for editing
npm run preview    # http://localhost:8787, the same way Cloudflare runs it (includes the form)
```

The contact form only works in `npm run preview` or on Cloudflare, because `npm run dev` does not run the Worker.

| Command | What it does |
|---|---|
| `npm run build` | Builds the site into `/out` |
| `npm run typecheck` / `npm run lint` | Checks the code |
| `npm run images` | Rebuilds every web image from `/photos` |
| `npm run deploy` | Builds and publishes to Cloudflare |

## Put it live on Cloudflare

**Connect GitHub (recommended: every merge to `main` goes live)**

1. Sign in to the UV Consultants Cloudflare account and open **Workers & Pages → Create → Import a repository**.
2. Choose this repository. Keep the project name `uv-consultants`, because it must match `wrangler.jsonc`.
3. Build command: `npm run build`. Deploy command: `npx wrangler deploy`.
4. Under **build variables**, add `NEXT_PUBLIC_SITE_URL` with the final address, for example `https://www.your-domain.com`.
5. Deploy, then add your domain under **Settings → Domains & Routes**.

**Or from a computer:** run `npx wrangler login`, then `NEXT_PUBLIC_SITE_URL=https://www.your-domain.com npm run deploy`.

### Switch on the contact form

The form sends email through [Resend](https://resend.com). Until all three values exist, visitors see a clear "your message was not sent" note. It never shows a false success.

1. Create a Resend account and verify your domain there.
2. In Cloudflare, open the Worker → **Settings → Variables and Secrets** and add these as secrets:

| Name | Example |
|---|---|
| `RESEND_API_KEY` | the key from Resend |
| `ENQUIRY_TO` | the inbox that should receive enquiries |
| `ENQUIRY_FROM` | `UV Consultants <website@your-domain.com>` |

3. Send yourself a test enquiry.

To test locally, put the same three lines in a file named `.dev.vars` (it is ignored by git).

## Where to change things

| To change | Open |
|---|---|
| Email, phone, LinkedIn, legal approval | `src/data/site.ts` |
| Services | `src/data/services.ts` |
| Industries, engagement models, scenarios, process | `src/data/content.ts` |
| Articles | `src/data/insights.ts` |
| Colours, fonts, spacing | `src/styles/tokens.css` |
| Logo | `public/brand/` |
| Photos | replace the file in `photos/` with the same name, then `npm run images` |

```
photos/            original photos
public/            logo, web images, Cloudflare headers
scripts/           image and share-preview builders
src/app/           one folder per page
src/components/    header, footer, hero, form and other shared parts
src/data/          all the words and company details
src/lib/           form rules, image loader
src/styles/        design tokens and styles
worker/            Cloudflare Worker for the contact form
wrangler.jsonc     Cloudflare settings
```

## What is included

- Homepage with all 11 sections, following the approved design reference
- 19 linked pages, with a designed 404 page and error page
- Dropdown menus, a full-screen mobile menu, and keyboard support
- "Watch Our Story": a five-scene slideshow with pause and step controls
- Contact form with checks in the browser and on the server, a spam trap, and topics chosen in advance from links
- Sitemap, robots file, page titles, descriptions and a share preview image
- Reduced-motion support

## Known limitations before launch

- **Contact form** is not connected to an inbox until the three Resend values are set.
- **Logo** was redrawn as a vector from the design reference. Replace the files in `public/brand/` if you have the original artwork.
- **Photos** are AI-generated. They do not show real staff, offices or clients.
- **Privacy Policy and Terms** are drafts and show a review notice. After a legal review, set `legalApproved: true` in `src/data/site.ts`.
- **Email, phone and LinkedIn** are empty, so they are hidden or marked "coming soon".
- **Case studies** are labelled illustrative scenarios. Replace them with approved client stories.
- **"Watch Our Story"** is a silent slideshow, not a filmed video.
- Company statements, such as working practices on the About and Careers pages, should be checked by UV Consultants.
- No analytics or cookie banner is installed.
