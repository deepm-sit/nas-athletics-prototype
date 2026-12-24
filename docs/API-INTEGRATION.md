# Future API integration

The prototype does not require an API. Configure `NEXT_PUBLIC_API_BASE_URL` (for example `http://localhost:4000/api/v1`) when a REST service is available. Replace the async mock service functions in `src/lib/data.ts` with a typed API client module that handles response validation, errors and caching. Keep UI components dependent on service methods rather than importing raw API payloads. Scope every school query by the server-resolved school ID. Never place API secrets in client code.
