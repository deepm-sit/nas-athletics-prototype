import Link from "next/link";
import type { ReactNode } from "react";
import { athleticsBrandName, districts, type SchoolConfig } from "@/lib/data";
import { MobileMenuButton } from "@/components/school-switch";
import { SportsMenu } from "@/components/sports-menu";
import { getSchoolLogoSrc, TeamCrest } from "@/components/athletics-brand";
import {
  FooterNewsletterForm,
  HeaderSearchButton,
} from "@/components/header-actions";

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      className={`brand ${light ? "brand-light" : ""}`}
      aria-label="NAS Athletics home"
    >
      <span className="brand-mark">
        N<span>A</span>S
      </span>
      <span className="brand-name">
        ATHLETICS<small>THE GAME, CONNECTED.</small>
      </span>
    </Link>
  );
}
export function CorporateHeader() {
  return (
    <header className="corp-header">
      <div className="container corp-nav">
        <Brand />
        <nav aria-label="Main navigation">
          <Link href="/our-districts">Our districts</Link>
          <Link href="/#platform">The platform</Link>
          <Link href="/#partners">Partners</Link>
          <Link href="/#contact">Contact</Link>
          <Link href="/admin">Admin</Link>
        </nav>
        <Link className="button button-gold" href="/our-districts">
          Find your school <span>↗</span>
        </Link>
        <MobileMenuButton target=".corp-header nav" />
      </div>
    </header>
  );
}
export function SchoolHeader({
  school,
  children,
}: {
  school: SchoolConfig;
  children?: ReactNode;
}) {
  const root = `/schools/${school.slug}`;
  const mascotLabel = athleticsBrandName(school);
  const logoSrc = getSchoolLogoSrc(school);
  const utilityLinks = school.navigation.slice(0, 4);
  return (
    <>
      <div className="school-utility-bar">
        <div className="athletics-container school-utility-inner">
          <Link href={root} className="school-utility-name">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M16 3v4M8 3v4M3 10h18" />
            </svg>
            <span>{school.name}</span>
          </Link>
          <div className="school-utility-right">
            <nav
              className="school-utility-links"
              aria-label="School quick links"
            >
              {utilityLinks.map((item) => (
                <Link key={item.href} href={`${root}/${item.href}`}>
                  {item.label}
                </Link>
              ))}
            </nav>
            <div
              className="school-utility-socials"
              aria-label="School social media"
            >
              {school.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      <header className="school-header">
        <div className="athletics-container school-head-inner">
          <Link href={root} className="school-brand">
            {logoSrc ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                className="school-brand-logo-img"
                src={logoSrc}
                alt={`${school.shortName} logo`}
              />
            ) : (
              <TeamCrest school={school} compact />
            )}
            <span>
              <strong>{school.shortName}</strong>
              {mascotLabel !== school.shortName && <small>{mascotLabel} Athletics</small>}
            </span>
          </Link>
          <div className="school-header-right">
            <nav
              id="school-main-navigation"
              aria-label={`${school.shortName} athletics`}
            >
              <Link href={root}>Home</Link>
              <SportsMenu school={school} />
              <Link href={`${root}/schedule`}>Schedules</Link>
              {school.features.news && <Link href={`${root}/news`}>News</Link>}
              <Link href={`${root}/watch`}>Media</Link>
              <Link href={`${root}/resources`}>About</Link>
            </nav>
            <div className="school-ctas">
              <HeaderSearchButton root={root} schoolName={school.shortName} />
              {school.features.tickets &&
                /^https?:\/\//.test(school.integrations.tickets ?? "") && (
                  <a
                    className="button button-small button-tickets"
                    href={school.integrations.tickets}
                  >
                    Tickets
                  </a>
                )}
              <Link
                href={`${root}/watch`}
                className="button button-small button-watch-live"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M6 3v18l15-9Z" />
                </svg>
                <span>Watch Live</span>
              </Link>
              <Link
                href="/admin"
                className="header-icon-btn"
                aria-label="Athletics account and admin"
                title="Account / Admin"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                </svg>
              </Link>
              <MobileMenuButton
                target="#school-main-navigation"
                ariaControls="school-main-navigation"
              />
            </div>
          </div>
        </div>
      </header>
      {children}
    </>
  );
}
export function SchoolFooter({ school }: { school: SchoolConfig }) {
  const root = `/schools/${school.slug}`;
  const mascotLabel = athleticsBrandName(school);
  const district = districts.find((item) => item.id === school.districtId);
  const footerLogoSrc = school.footerLogo ?? getSchoolLogoSrc(school);
  return (
    <footer className="school-footer">
      <div className="athletics-container footer-top">
        <div className="footer-brand-col">
          <Link href={root} className="footer-school-brand">
            {footerLogoSrc ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                className="school-brand-logo-img is-footer"
                src={footerLogoSrc}
                alt={`${school.shortName} logo`}
              />
            ) : (
              <TeamCrest school={school} compact />
            )}
            <div>
              <span className="footer-school-title">{school.shortName}</span>
              {mascotLabel !== school.shortName && <small>{mascotLabel} Athletics</small>}
            </div>
          </Link>
          <p>
            {school.city}, {school.state} ·{" "}
            {district?.name ?? "District Athletics"}
            <br />
            Official collegiate-style athletics home for schedules, live
            streams, rosters, and championship updates.
          </p>
          <div className="footer-contact-line">
            <a href="mailto:athletics@example.edu">athletics@example.edu</a>
          </div>
        </div>
        <div>
          <span className="eyebrow">Quick Links</span>
          <Link href={`${root}/sports`}>Teams &amp; Sports</Link>
          <Link href={`${root}/schedule`}>Schedules &amp; Tickets</Link>
          <Link href={`${root}/scores`}>Results &amp; Standings</Link>
          <Link href={`${root}/watch`}>NFHS Watch Live</Link>
        </div>
        <div>
          <span className="eyebrow">Resources</span>
          <Link href={`${root}/registration`}>DragonFly &amp; Eligibility</Link>
          {school.features.coachDirectory && (
            <Link href={`${root}/coaches`}>Directory &amp; Coaches</Link>
          )}
          <Link href={`${root}/resources`}>Forms &amp; Resources</Link>
          <Link href={`${root}/gallery`}>Photo Galleries</Link>
        </div>
        <div>
          <span className="eyebrow">About</span>
          {school.features.news && (
            <Link href={`${root}/news`}>News &amp; Stories</Link>
          )}
          <Link href={`${root}/sponsors`}>Sponsors &amp; Partners</Link>
          <Link href="/our-districts">District Directory</Link>
          <a href="mailto:athletics@example.edu">Contact Athletics Office</a>
        </div>
        <div className="footer-stay-connected">
          <span className="eyebrow">Stay Connected</span>
          <div className="footer-social-icons" aria-label="Social channels">
            {school.socialLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
            <Link href={root + "/watch"}>NFHS</Link>
          </div>
          <p className="footer-newsletter-copy">
            Get game updates and {mascotLabel} news!
          </p>
          <FooterNewsletterForm mascotLabel={mascotLabel} />
        </div>
      </div>
      <div className="athletics-container footer-bottom">
        <span>© 2026 {school.name} Athletics · All rights reserved</span>
        <span>
          Powered by <Link href="/">NAS Athletics</Link>
        </span>
        <span>
          <a href="/privacy">Privacy</a> ·{" "}
          <a href="/accessibility">Accessibility</a>
        </span>
      </div>
    </footer>
  );
}
