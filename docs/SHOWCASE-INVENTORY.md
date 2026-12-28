# Mascot Showcase baseline inventory

This inventory records the existing prototype, including demo content and links that do not constitute real integrations. It is a migration checklist, not a claim that the current templates meet it.

## School

Sources: `school-home-v2.tsx`, `chrome.tsx`, `sports-menu.tsx`, `athletics-brand.tsx`, `photo-gallery-lightbox.tsx`, `data.ts` and `school/layout.tsx`.

- Header: school name, crest and mascot; sports menu with All/Fall/Winter/Spring filter, gender groupings and schedule, roster, news and ticket links controlled by features; schedule, news, teams, district, tickets, watch and mobile navigation.
- Hero: backdrop, mascot crest, district-zone link and peer crests, school name, mascot wordmark, links to games, highlights, news and photos, lead story, store/registration, directory, eligibility/forms and sponsorship actions.
- Featured advertising banner and sponsorship call to action.
- Schedule: up to four events with team, sport, opponent, date, time, home/away and venue, plus schedule link.
- Video highlights: event-derived thumbnails, hover video, previous/next controls, selected-event video modal and close control.
- News: feature-gated stories with category, date, title, summary and image.
- Sports by season: counts and sport icons; team shop items and feature-dependent store link.
- Gallery: media-set items and photo lightbox with previous/next and Escape/arrow-key handling.
- Sponsors and partner call to action; social links and image strip.
- Footer: identity, location and district, athletics/program links, contact, social, privacy and accessibility links.
- Theme Studio: per-scope stored template and palette, District/School links and close button.
- Additional available components include schedules/scores filters, tickets modal, coaches, resources and contact (`school-extras-sections.tsx`); these are not mounted by the original Showcase renderer.

## District

Sources: `district-templates.tsx`, `district-hero-slider.tsx`, `data.ts` and `photo-gallery-lightbox.tsx`.

- District branding and navigation to quick links, videos, departments, news/events, photos and schools.
- Announcements ticker and four-slide timed hero with selectable slides, district identity, location, campus and athlete counts and existing demo statistics.
- Achievement strip and featured advertising banner.
- Six quick-link items and descriptions; three district videos with native controls.
- Four departments; mission, three strategic pillars and associated image.
- Three news stories and four calendar entries; four photo highlights with lightbox.
- School directory with names, location, mascot and color; district footer and its navigation.
- Theme Studio with district-scoped storage and mode switching.

## Existing limitations to retain accurately during migration

- The data layer explicitly contains demo events, articles, coaches, placeholder domains and social anchors. Do not treat them as verified live information.
- School event and story links are mapped to section anchors by `schoolHref`; some header/footer links also lead to anchors. The current sport-directory path is not present in the app routes.
- The district quick links currently all lead to `#district-news`, not external service integrations. The district school cards in Showcase are not links.
- Integration URL fields in `SchoolConfig` are empty for the seeded schools. A source search found no DragonFly integration. No destination should be invented.
- The Showcase video carousel changes the indicator state but maps the same event cards on both pages. Ticket reservation controls in the available modal close the modal; they do not complete a transaction.
- The current alternate template branches do not all render this baseline; for example, the Festival district branch omits the ticker, quick links, videos, mission and achievement strip.
- Several existing routes are absent in the current worktree. Preserve the worktree and verify destinations before changing navigation.
