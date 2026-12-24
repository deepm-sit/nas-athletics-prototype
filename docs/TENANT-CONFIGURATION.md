# Tenant configuration

Add a tenant in `src/lib/data.ts` with a unique ID and slug, district relationship, domain, geographic metadata, theme, feature flags, navigation, homepage sections, integrations and social links. The `school()` helper provides the repeated default structure. Register the resulting `SchoolConfig` in `schools` and add school-scoped records using the same `id` in their `schoolId` field. The shared page template and header/footer resolve it automatically.

Colors are CSS custom properties scoped to `.school-site`; use school-specific values only in configuration, not in shared component rules. The current school switching UI uses local slugs. Production domain support should map normalized hostnames to tenant IDs in the server data layer.
