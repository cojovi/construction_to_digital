<!-- COJOVI / SIGNAL — Construction to Digital project edition. Keep with readme-assets/. -->
<a name="top"></a>

<picture>
  <source media="(max-width: 640px)" srcset="readme-assets/showcase-mobile.svg">
  <img src="readme-assets/showcase.svg" alt="Construction to Digital — cinematic construction software marketing experience and machine-readable content." width="100%">
</picture>

<h1 align="center">Construction to Digital</h1>

<p align="center">
  <strong>Make construction workflows easier to understand—and the next conversation easier to start.</strong><br>
  A Next.js marketing site for construction software and custom AI agents, with public content for people and machine readers.
</p>

<p align="center">
  <img src="readme-assets/stack.svg" alt="Next.js 16 · React 19 · TypeScript · Tailwind CSS 4" width="640">
</p>

<p align="center">
  <a href="#overview">Overview</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#quickstart">Quickstart</a> ·
  <a href="#configuration">Configuration</a> ·
  <a href="#validation">Validation</a> ·
  <a href="#security">Boundaries</a>
</p>

---

<a name="overview"></a>
## `> meet_c2d`

**Construction to Digital presents six contractor tools and a roofing game.** The Drafting Table and Material Tracker lead the site with a workflow for turning blueprint measurements into priced bids. Visitors can compare tools, try a plan revision or a commission review using sample data, and request a private preview of Ridge to Riches.

The application uses **Next.js 16.3.4, React 19.2.8, TypeScript, Tailwind CSS 4, and Motion**. The package identifier remains `construction-to-digital`; the repository name is `construction_to_digital`.

| Explain | Explore | Read anywhere |
| :--- | :--- | :--- |
| Introduce construction workflows, product scope, and safeguards. | Switch between solution summaries and open dedicated landing pages. | Serve public information as HTML, Markdown, and an `llms.txt` index. |

> [!IMPORTANT]
> **Requests open an email draft.** Each project's links fill in the subject for a software demo or a game preview. Visitors review and send their own messages. The site runs the two illustrative examples in the browser. The underlying applications, client records and game builds stay separate.

## The engineering story

**Turn a complex product portfolio into a coherent path from first impression to the next conversation.** This Next.js experience combines construction-themed motion, a shared solution catalog, dedicated landing pages, and representations for human and machine readers.

<img src="readme-assets/site-capture.jpg" alt="Live Construction to Digital homepage with architectural digital-twin illustration and the headline Physical work. Digital leverage." width="100%">

*Live site capture. This repository implements the website; products described on the site have separate runtimes.*

- **Model content once.** [Solution data](src/lib/solutions.ts) feeds the homepage, product routes, and Markdown descriptions. [Product renderer](src/components/product-page.tsx) gives each offering its own page.
- **Make the interface a demonstration of craft.** Motion, the [solution explorer](src/components/solution-explorer.tsx), and the [blueprint visual](src/components/blueprint-visual.tsx) give an abstract service portfolio a recognizable construction language.
- **Serve more than HTML.** The [proxy](src/proxy.ts) and [content negotiation](src/lib/content-negotiation.ts) support Markdown and `llms.txt` while preserving Next.js navigation and response behavior.
- **Keep the conversion boundary honest.** Demo links open an email draft; this website does not implement the described construction-product backends.

[Explore the live experience ↗](https://construction-to-digital.vercel.app)

**Verification:** production build, lint, and post-build type check passed; 31 unit and 24 HTTP tests passed during this review. The checked dependency tree has security advisories and needs maintenance; passing tests are not a security certification.

<a name="architecture"></a>
## `> trace_the_signal`

<p align="center">
  <img src="readme-assets/flow.svg" alt="Shared site and solution content → Next.js pages and document negotiation → public HTML, Markdown, and discovery documents." width="100%">
</p>

```text
Site settings + solution catalog + information pages
                         ↓
Next.js App Router + Markdown generators + Proxy
                         ↓
HTML pages / explicit .md URLs / negotiated Markdown / llms.txt
```

[Solution data](src/lib/solutions.ts) feeds the homepage portfolio, solution routes, and Markdown descriptions. [Information pages](src/lib/information-pages.ts) provide shared trust-page content. [Proxy](src/proxy.ts) selects document representations before the page cache and leaves framework Flight navigation intact.

The flow describes public content delivery, not an operational pipeline connecting construction or financial systems.

<a name="quickstart"></a>
## `> bring_it_online`

**Prerequisites:** Git, npm, and Node.js. Next.js declares Node `>=20.9.0`; the existing test guidance recommends **Node 22.18+** for native TypeScript stripping. Use that newer baseline if you intend to run the whole quality gate.

### 1. Install the source

```bash
git clone --branch main https://github.com/cojovi/construction_to_digital.git
cd construction_to_digital
npm ci
```

`npm ci` runs a [compatibility patch](scripts/patch-next-vary.mjs) for **Next 16.3.4**. It keeps the proxy's `Vary` fields in `next start` and adds `Accept` and `Accept-Encoding` to the routing manifest Vercel uses for prerendered HTML and React Server Component responses. Both paths preserve Next's router fields. The installer stops if the version or patch targets change. Review both paths on framework upgrades.

### 2. Start development

```bash
npm run dev
```

Open **http://localhost:3000**. No analytics credentials are required for the basic site. Font loading uses `next/font/google`; plan for network access when the framework fetches fonts during a build.

### 3. Build and serve

```bash
npm run build
npm start
```

Use a Next.js-capable host or Node server. The Proxy and negotiated document responses mean this is not documented as a plain static-file export. Recheck response headers through your actual reverse proxy or CDN before release.

<a name="configuration"></a>
## `> set_the_context`

Optional marketing settings are listed in [.env.example](.env.example). Copy it only when configuring those services:

```bash
cp .env.example .env.local
```

- **`NEXT_PUBLIC_GOOGLE_TAG_ID`** — Google Analytics or Google Ads tag identifier. Unset means the analytics component renders no tag scripts and installs no click listener.
- **`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`** — Google site-verification metadata.
- **`NEXT_PUBLIC_BING_SITE_VERIFICATION`** — Bing site-verification metadata.

These are public browser/metadata identifiers, **not secret API keys**. Do not put credentials in `NEXT_PUBLIC_*` variables. Supply deployment values before building, and keep local configuration out of version control.

| Change | Source of truth |
| :--- | :--- |
| Brand, canonical URL, public contact, demo email template | [Site settings](src/lib/site.ts) |
| Product copy, published status, workflow, safeguards | [Solution catalog](src/lib/solutions.ts) |
| Game description, trailer artwork reference and availability | [Ridge to Riches](src/lib/ridge-to-riches.ts) |
| Positioning, visitor needs and design conventions | [Portfolio guide](docs/product-pages.md) |
| About, contact, privacy, agent guidance | [Information content](src/lib/information-pages.ts) |
| Security headers and image rules | [Next configuration](next.config.ts) |
| Legacy redirects and document negotiation | [Proxy](src/proxy.ts) |
| Visual conventions | [Design system](design-system/construction-to-digital/MASTER.md) |

<a name="usage"></a>
## `> explore_the_pages`

### Public routes

- `/` — homepage with contractor tools at `/#systems` and a separate game feature at `/#showcase`.
- `/draftingtable` — autonomous AI blueprint measurement and roofing takeoffs.
- `/aresestimator` — private beta for plan revisions and labor by pitch. Try the roof example at `/aresestimator#example`.
- `/materialtracker` — supplier pricing and connected estimating.
- `/boltagent` — contractor operations and ECi Bolt workflows.
- `/billingagent` — construction billing and finance workflows.
- `/fafoerp` — custom ERPNext job costs and commission approvals. Try a late bill at `/fafoerp#example`.
- `/ridgetoriches` — roofing business game and private preview requests.
- `/about`, `/contact`, `/privacy`, `/agents` — company and website information.
- `/llms.txt`, `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` — discovery and platform metadata.

All previous `/solutions/...` product routes redirect permanently to their short URLs, including `/solutions/bolt-agent`. Corresponding `.md` routes redirect too, preserving query parameters. See [product pages and palette conventions](docs/product-pages.md) when adding a product.

### Machine-readable documents

Explicit URLs such as `/index.md`, `/contact.md`, and `/boltagent.md` work without a special header. Public page URLs also negotiate Markdown with `Accept: text/markdown`.

```bash
# Read-only examples against your local development server.
curl -i -H 'Accept: text/markdown' http://localhost:3000/
curl -i http://localhost:3000/boltagent.md
```

Missing documents return `404`; unsupported negotiated representations return `406`. Explicit Markdown endpoints accept only `GET` and `HEAD`. Markdown and negotiation errors use no-store cache headers; HTML retains framework caching. See [the negotiation helper](src/lib/content-negotiation.ts) and [Markdown generator](src/lib/markdown.ts).

<a name="validation"></a>
## `> check_before_ship`

```bash
npm test
npm run check
```

`npm test` runs the negotiation unit suite. `npm run check` chains ESLint, TypeScript, unit tests, a production build, and HTTP integration checks. The [HTTP suite](tests/http/agent-readiness.test.mjs) starts and stops its own loopback production server when `C2D_TEST_URL` is unset; it needs an existing build when run separately via `npm run test:http`.

`C2D_TEST_URL` switches that suite to an existing deployment. Leave it unset for local validation; only target a remote environment you are authorized to check.

If Turbopack fails to resolve Google Fonts or cannot bind its internal port in a restricted environment, use `npm run build -- --webpack` followed by `npm run test:http`.

Use HTTPS for local WebKit previews. The site's `upgrade-insecure-requests` policy can cause WebKit to fetch styles and scripts over HTTPS even when the local server only serves HTTP.

- [ ] Review changed solution copy in HTML and Markdown.
- [ ] Exercise keyboard navigation, mobile layout, and reduced-motion behavior.
- [ ] Confirm mail links target an owner-approved destination without sending test inquiries.
- [ ] Verify `Vary: Accept` alongside Next's RSC tokens after deployment.
- [ ] Check the privacy notice and consent requirements before enabling analytics.
- [ ] Reassess the Next.js compatibility patch whenever dependencies change.

<a name="source"></a>
## `> open_the_source`

| Path | Responsibility |
| :--- | :--- |
| [Homepage](src/app/page.tsx) | Marketing sections and solution links. |
| [Application layout](src/app/layout.tsx) | Fonts, global UI, metadata, structured data. |
| [Product renderer](src/components/product-page.tsx) | Dedicated product pages and metadata from catalog entries. |
| [Product detail](src/lib/product-details.ts) | Product benefits, workflows, and FAQs. |
| [Interactive examples](src/components/review-example.tsx) | Local sample calculations for Ares and FAFO. |
| [Game preview](src/app/ridgetoriches/page.tsx) | Trailer artwork, gameplay overview and preview contact. |
| [Product themes](src/app/products.css) | Shared page styles and scoped selector colors. |
| [Legacy solution route](src/app/solutions/%5Bslug%5D/page.tsx) | Redirects previous product URLs. |
| [Information route](src/app/%5Binformation%5D/page.tsx) | Shared information-page renderer. |
| [System console](src/components/hud/system-console.tsx) | Interactive solution selector, not live system telemetry. |
| [Analytics](src/components/marketing-analytics.tsx) | Optional Google tag and marked-link click events. |
| [Package manifest](package.json) | Exact dependencies and available scripts. |

<a name="security"></a>
## `> draw_the_boundary`

The configured security headers include a Content Security Policy, anti-framing protections, and production HSTS. These are application configuration—not a certification of deployment security. Review any proxy overrides and the CSP's allowed inline scripts/styles before changing integrations.

The introduction uses a session-storage preference; enabling the optional Google tag adds third-party processing. A lead-click event records a click, not proof that an email was sent. Keep customer records, confidential plans, passwords, and provider keys out of initial inquiries and repository content.

### Attribution and license

Maintained in **[cojovi/construction_to_digital](https://github.com/cojovi/construction_to_digital)**. No repository-level license file is present in the audited revision; do not assume unrestricted reuse. Dependency licenses and rights to branding/media remain separate.

---

<p align="center">
  <img src="readme-assets/signal-divider.svg" alt="" width="100%">
</p>

<p align="center">
  <strong>Physical work. Clear information. Deliberate next steps.</strong><br>
  <sub>A <a href="https://github.com/cojovi">Cody / cojovi</a> project · <a href="https://cojovi.com">cojovi.com</a><br>
  Construction to Digital · Presented in COJOVI / SIGNAL.</sub>
</p>

<p align="center"><a href="#top">↑ Back to the signal</a></p>

Showcase artwork uses embedded typefaces; see [font licenses](readme-assets/SHOWCASE-FONT-LICENSES.txt).
