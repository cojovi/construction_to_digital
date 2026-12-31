# Portfolio and product pages

## Choosing a starting point

Lead with **The Drafting Table and Material Tracker** when a production roofer wants to turn a residential plan set into a priced bid. When a buyer already has a bid or a completed job, start with the decision they still need to make.

| What the visitor needs | Where to start | What to show |
| --- | --- | --- |
| Measure a new plan and price the takeoff | `/draftingtable` and `/materialtracker` | Scale verification, takeoff review and supplier prices |
| Recheck a bid after a plan revision | `/aresestimator#example` | Switch from 6/12 to 9/12 on the same footprint. Review the additional squares, then ask how they handle labor by pitch. |
| Check jobs, crews and schedules | `/boltagent` | A question answered from ECi Bolt |
| Reconcile work orders and invoices | `/billingagent` | Exceptions that need approval before billing |
| Explain a commission after a late cost | `/fafoerp#example` | Add a $1,500 material bill. Show the lower job profit and why finance must approve the split again. |
| Try running a roofing business in a game | `/ridgetoriches` | Show the trailer artwork, describe the two playable jobs and invite a private preview request. |

Ares is a private beta for estimator-led review. FAFO is a custom ERPNext implementation that prepares approved earnings for Frappe HR. Neither example uses client records. Keep estimates, purchase decisions and payroll confirmations with the responsible team. Related links help visitors choose a workflow and make no promise of data exchange.

Ridge to Riches has a separate homepage showcase and a `VideoGame` page. Keep private builds and download links out of the site. Label the cover as the game's official trailer artwork.

### Measuring interest

When analytics is enabled, compare `select_content` clicks from `workflow_example`, `system_row`, `system_preview` and `game_showcase` with `contact_click` by product. The email subject names the project. Count actual inquiries from received messages and track game previews separately from contractor demos. A click only opens the visitor's mail app.

## Routes and themes

| Product | URL | Theme | Primary accent |
| --- | --- | --- | --- |
| The Drafting Table | `/draftingtable` | purple | `#B14CFF` |
| Ares Estimator | `/aresestimator` | cyan | `#17C8F4` |
| Material Tracker | `/materialtracker` | amber | `#FBB224` |
| BoltAgent | `/boltagent` | red | `#ED2C29` |
| BillingAgent | `/billingagent` | green | `#39FF6A` |
| FAFO ERP | `/fafoerp` | green | `#39FF6A` |
| Ridge to Riches | `/ridgetoriches` | amber | `#FBB224` |

The purple, red, and green colors follow the supplied color atlases. Amber uses the cyan atlas's secondary signal, with matching dark surfaces. Cyan remains the main site palette. Text highlights are lighter where needed for readable contrast.

`src/app/products.css` owns the palette tokens and shared product layouts. A product page's `data-product-theme` applies its palette to the page and shared header/footer. On the homepage, `data-tool-theme` scopes each palette to its row inside the boxed system selector. Keep the rest of the homepage in its existing cyan theme.

## Adding a contractor tool

1. Add a `solutions` entry in `src/lib/solutions.ts` beside the other tools in its group. Supply a verified status, a short input and output for `flow`, and an existing theme. Register any new icon in `src/components/solution-icon.tsx`.
2. Add the detail and FAQ copy in `src/lib/product-details.ts`. Choose a workflow sequence or an interactive example. Examples automatically get a homepage link to `#example`. Keep sample inputs fictional and label them.
3. Create a static route that renders `ProductPage` and exports `productMetadata`. Check the email subject in the page, header, mobile menu and footer. Verify example toggles, keyboard navigation and narrow-screen layout.
4. Extend `tests/http/agent-readiness.test.mjs` for the new URL and its public content. Check HTML, Markdown, the sitemap and `llms.txt`.

The selector uses `solutions`. Its row button changes the preview and its arrow opens the page. The broader `portfolio` includes the game from `src/lib/ridge-to-riches.ts` for discovery, inquiry subjects and redirects. The `/solutions/...` aliases redirect permanently to the short URLs, including `.md` versions and campaign query parameters. Add any extra legacy aliases to `solutionRedirects`.
