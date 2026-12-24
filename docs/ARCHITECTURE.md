# Architecture

- **App Router:** `src/app` exposes corporate, district and school routes. School pages use one optional catch-all template under `schools/[schoolSlug]`; unknown slugs call `notFound()`.
- **Tenant model:** `src/lib/data.ts` defines the complete `SchoolConfig` type, supporting feature, navigation, homepage, theme, integration and social interfaces. Hostname values are stored for future routing; local demo routing uses slugs.
- **Shared UI:** `src/components/chrome.tsx` holds shared headers, footers and the demo route switcher. `src/components/interactive.tsx` contains client-side directory filters, school switching, scoreboard, notices and schedule filters.
- **Services:** Async mock functions are the data seam for future REST services. Tenant records and related event/article/coach data carry stable IDs.
- **Admin demo:** `/admin` supports school and district filtering, local sample school creation, tenant theme preview, homepage section toggles, reset, draft save and demo publish status. State is stored in browser local storage only.

## Route map

`/`, `/our-districts`, `/districts/[districtSlug]/[state]`, `/schools/[schoolSlug]` and shared internal school routes are public. `/admin` is a browser-local demonstration with no authentication, server persistence or production publishing.

## Future integration

Replace the mock data functions with a typed API client configured by `NEXT_PUBLIC_API_BASE_URL`. Keep the public route and component contracts stable, resolve tenant IDs server-side, validate external content, and enforce tenant isolation in the service/API layer. Production custom domains require DNS and hostname mapping outside this prototype.
