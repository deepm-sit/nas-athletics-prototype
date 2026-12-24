# NAS Athletics prototype

A responsive multi-tenant school athletics prototype built with Next.js App Router, React, TypeScript and Tailwind CSS. It uses typed in-memory demo data and shared school templates.

## Run locally

```bash
npm install
npm run dev
npm run build
npm run lint
```

## Demo routes

- `/` — NAS corporate home
- `/our-districts` — searchable and state-filtered district directory
- `/districts/cabarrus-county-schools/nc` — Cabarrus athletics portal and school directory
- `/admin` - NAS Studio admin workspace with Network, District, and School scopes, KPI dashboard, tenant management, pages and SEO, homepage layout, navigation, content, themes, and settings
- `/schools/west-cabarrus`, `/schools/northwest-cabarrus`, `/schools/wootton` — primary branded school tenants
- `/schools/[schoolSlug]/sports`, `/schools/[schoolSlug]/sports/[sportSlug]`, `/schools/[schoolSlug]/schedule`, `/schools/[schoolSlug]/scores`, `/schools/[schoolSlug]/events/[eventId]`, `/schools/[schoolSlug]/news`, `/schools/[schoolSlug]/news/[articleSlug]`, `/schools/[schoolSlug]/coaches`, `/schools/[schoolSlug]/registration`, `/schools/[schoolSlug]/resources`, `/schools/[schoolSlug]/booster-club`, `/schools/[schoolSlug]/sponsors`, `/schools/[schoolSlug]/watch` - shared tenant page templates

The school selector in the athletics utility bar can switch among all configured sample schools. The small “Demo controls” disclosure links to the main public experience routes.

## Tenant setup

`src/lib/data.ts` defines `SchoolConfig`, district and sports records, events, coaches, articles and async mock service methods. Add a school through the `school()` configuration helper and include it in `schools`; the shared route `/schools/[schoolSlug]` resolves the tenant from its slug. Tenant feature flags and theme values drive the shared template. `domain` records the future custom hostname mapping, but the prototype currently resolves local URL slugs only. Production hostname routing can replace `getSchoolBySlug` with a host-to-tenant lookup without duplicating pages.

School colors are scoped with CSS custom properties at the school route layout. The admin demo can add and filter tenants, edit per-tenant page routes and SEO metadata, mark pages indexable or noindex, reorder and configure homepage sections, manage navigation links, edit news/events/announcements/sponsors/advertisements, preview themes, and change site settings. Demo records persist in browser local storage and are scoped to the selected tenant. Draft and publish controls simulate workflow states; there is no backend or live public-site publishing in this prototype.

## Data and API integration

Pages read data through mock async service functions in `src/lib/data.ts`, keeping the service seam separate from UI. Set `NEXT_PUBLIC_API_BASE_URL` and replace these functions with an API client implementation when the future REST service is available. Keep every school-specific record associated with a `schoolId`, and scope all tenant queries by the resolved school ID. No database, secrets, tracking, real ticketing or streaming integrations are included.

## Design and prototype limits

See [Architecture](docs/ARCHITECTURE.md), [Design system](docs/DESIGN-SYSTEM.md), [Tenant configuration](docs/TENANT-CONFIGURATION.md), [API integration](docs/API-INTEGRATION.md) and [Prototype limitations](docs/PROTOTYPE-LIMITATIONS.md). The provided district source lists six complete records; those records are represented as reference data. A seventh Montgomery County record is explicitly marked as a sample. The eight Cabarrus high-school names and addresses were not included in the pasted brief, so the district portal presents the configured Cabarrus demonstration tenants as preview cards rather than claiming a verified full roster. School and event content and partner creative are demo information and must be verified before public use.

The design uses locally generated CSS artwork and typographic marks instead of unlicensed school photography or third-party logo files. These are replaceable visual placeholders, not official marks. Countdown and schedule examples are static demonstration data; no live score feed or countdown ticker is connected.
