import Link from "next/link";
import type { ReactNode } from "react";
import { districts, type SchoolConfig } from "@/lib/data";
import { MobileMenuButton, SchoolSwitch } from "@/components/school-switch";
import { SportsMenu } from "@/components/sports-menu";
import { TeamCrest } from "@/components/athletics-brand";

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
  const hasMascot = !/mascot not supplied/i.test(school.mascot);
  const mascotLabel = hasMascot ? school.mascot : school.shortName;
  return (
    <>
      <header className="school-header">
        <div className="container school-head-inner">
          <Link href={root} className="school-brand">
            <TeamCrest school={school} compact />
            <span>
              <strong>{school.shortName}</strong>
              <small>{mascotLabel} Athletics</small>
            </span>
          </Link>
          <nav aria-label={`${school.shortName} athletics`}>
            <SportsMenu school={school} />
            <Link href={`${root}/schedule`}>Schedule</Link>
            {school.features.news && <Link href={`${root}/news`}>News</Link>}
            {school.features.coachDirectory && <Link href={`${root}/coaches`}>Coaches</Link>}
            <Link href={`${root}/resources`}>More <span className="nav-chevron" aria-hidden="true" /></Link>
          </nav>
          <div className="school-ctas">
            <Link
              href={`${root}/schedule`}
              className="button button-small button-outline"
            >
              Tickets
            </Link>
            <Link
              href={`${root}/watch`}
              className="button button-small button-primary"
            >
              Watch <span>↗</span>
            </Link>
            <SchoolSwitch current={school.slug} />
            <MobileMenuButton target=".school-header nav" />
          </div>
        </div>
      </header>
      {children}
    </>
  );
}
export function SchoolFooter({ school }: { school: SchoolConfig }) {
  const root = `/schools/${school.slug}`;
  const mascotLabel = /mascot not supplied/i.test(school.mascot) ? school.shortName : school.mascot;
  const district = districts.find((item) => item.id === school.districtId);
  return (
    <footer className="school-footer">
      <div className="container footer-top">
        <div className="footer-brand-col">
          <Link href={root} className="footer-school-brand">
            <TeamCrest school={school} compact />
            <div>
              <span className="footer-school-title">
                {school.shortName}
              </span>
              <small>{mascotLabel} Athletics</small>
            </div>
          </Link>
          <p>
            {school.city}, {school.state} · {district?.name ?? "District Athletics"}
            <br />
            Official home for schedules, live streams, rosters, and athletics news.
          </p>
        </div>
        <div>
          <span className="eyebrow">Athletics</span>
          <Link href={`${root}/sports`}>All Sports</Link>
          <Link href={`${root}/schedule`}>Schedules &amp; Scores</Link>
          <Link href={`${root}/watch`}>Highlights &amp; Watch</Link>
          {school.features.news && <Link href={`${root}/news`}>News &amp; Stories</Link>}
        </div>
        <div>
          <span className="eyebrow">Programs &amp; Info</span>
          {school.features.coachDirectory && <Link href={`${root}/coaches`}>Coaches &amp; Staff</Link>}
          {school.features.registration && <Link href={`${root}/registration`}>Sports Registration</Link>}
          <Link href={`${root}/sponsors`}>Sponsors &amp; Partners</Link>
          <Link href={`${root}/resources`}>Photos &amp; Resources</Link>
        </div>
        <div>
          <span className="eyebrow">Connect</span>
          <a href="mailto:athletics@example.edu">Athletics Office</a>
          <Link href="/our-districts">Find Another School</Link>
          {school.socialLinks.map((social) => (
            <a key={social.label} href={social.href}>
              {social.label} ↗
            </a>
          ))}
        </div>
      </div>
      <div className="container footer-bottom">
        <span>
          © 2026 {school.shortName} Athletics · All rights reserved
        </span>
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
