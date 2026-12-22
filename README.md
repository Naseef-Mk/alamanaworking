# Al Amana Technologies

Production-oriented, statically generated Next.js website for Al Amana Technologies in Salalah, Oman.

The design uses the existing Al Amana logo, Manrope display typography, DM Sans body typography, and the established cream, forest-green and lime palette.

## Requirements

- Node.js 20.9 or newer
- pnpm 10 or Corepack

## Local development

```bash
corepack pnpm install
corepack pnpm dev
```

Run the production checks and server:

```bash
corepack pnpm check
corepack pnpm build
corepack pnpm start
```

The site statically generates the service and solution landing pages. Contact forms prepare a WhatsApp draft in the visitor's browser; no form data is stored or sent to a website backend.

## Site structure

```text
app/
  contact/page.tsx
  portfolio/page.tsx
  services/
    page.tsx
    [slug]/page.tsx
  solutions/
    page.tsx
    [slug]/page.tsx
  layout.tsx
  page.tsx
  robots.ts
  sitemap.ts
components/
  Breadcrumbs.tsx
  ContactForm.tsx
  DirectoryPage.tsx
  FaqAccordion.tsx
  Footer.tsx
  Hero.tsx
  Navbar.tsx
  ProcessTimeline.tsx
  SchemaMarkup.tsx
  SeoLandingPage.tsx
  ServiceCard.tsx
  WhatsAppFloat.tsx
data/
  seoPages.ts
lib/
  metadata.ts
  site.ts
next.config.ts
package.json
postcss.config.mjs
tailwind.config.ts
tsconfig.json
public/
  images/
```

## Routes

- `/`, `/services`, `/solutions`, `/portfolio`, `/contact`
- `/services/website-design`
- `/services/web-app-development`
- `/services/custom-software`
- `/services/mobile-app-development`
- `/services/logo-design-branding`
- `/services/graphic-design`
- `/solutions/shopify-development-oman`
- `/solutions/wordpress-website-design`
- `/solutions/restaurant-website-design`
- `/solutions/beauty-salon-website`
- `/solutions/erp-accounting-software`
- `/solutions/laundry-erp-software`
- `/solutions/school-erp-software`
- `/solutions/airline-booking-agent-erp`

Page copy, metadata and related links are maintained in `data/seoPages.ts`. Add a record there to generate a matching static route, page metadata, service schema and sitemap entry.

## GitHub and deployment

For a new GitHub repository, initialize and push the project with:

```bash
git init
git add .
git commit -m "Create Al Amana Technologies website"
git branch -M main
git remote add origin https://github.com/OWNER/REPOSITORY.git
git push -u origin main
```

For this existing repository, commit and push changes with:

```bash
git add .
git commit -m "Describe the website update"
git push origin main
```

**Vercel:** Import the GitHub repository and deploy with the detected Next.js framework. The build command is `corepack pnpm build`.

**Netlify:** Connect the repository and use the same build command. The Netlify Next.js adapter is configured in `netlify.toml`.

## Localization

The current site is English (`en-OM`). To add Arabic, provide translated page records and set the document language and direction to `ar` and `rtl` for the Arabic locale, then add matching canonical and `hreflang` metadata. Do not duplicate English content as a substitute for reviewed translations.
