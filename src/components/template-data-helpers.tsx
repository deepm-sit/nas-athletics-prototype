"use client";

import type { SchoolConfig, SportEvent } from "@/lib/data";

export const SCHOOL_VIDEO_REELS = [
  {
    id: "vid-1",
    sport: "Boys Varsity Football",
    title: "Friday Night Lights: Bulldogs vs. Central Cabarrus",
    date: "12/22/2026",
    video: "/videos/football.mp4",
    poster: "/images/sports/football.jpg",
  },
  {
    id: "vid-2",
    sport: "Boys Varsity Basketball",
    title: "Conference Tip-Off: Bulldogs Home Court Showcase",
    date: "12/18/2026",
    video: "/videos/basketball.mp4",
    poster: "/images/sports/basketball.jpg",
  },
  {
    id: "vid-3",
    sport: "Varsity Track & Field",
    title: "Spring Invitational Relays & Finish Line Highlights",
    date: "12/15/2026",
    video: "/videos/track.mp4",
    poster: "/images/sports/track.jpg",
  },
  {
    id: "vid-4",
    sport: "Girls Varsity Volleyball",
    title: "Packed Gym Playoff Victory & Senior Night",
    date: "12/12/2026",
    video: "/videos/football.mp4",
    poster: "/images/gallery/nano-volleyball.jpg",
  },
];

export const DISTRICT_QUICK_LINKS = [
  { kind: "enroll", title: "Student Enrollment", desc: "New student registration, school assignment & zoning maps." },
  { kind: "portal", title: "Parent & Student Portal", desc: "Access Infinite Campus, NCEdCloud, grades & attendance." },
  { kind: "nutrition", title: "School Nutrition & Menus", desc: "Monthly cafeteria menus, meal accounts & free/reduced forms." },
  { kind: "bus", title: "Bus & Transportation", desc: "Route schedules, stop lookup & daily transportation updates." },
  { kind: "careers", title: "Staff Directory & Careers", desc: "Explore teaching, coaching & district support openings." },
  { kind: "records", title: "Transcripts & Records", desc: "Request official student transcripts & public records." },
];

export const DISTRICT_VIDEOS = [
  { title: "2027 District Showcase & Campus Spirit", tag: "District Spotlight", video: "/videos/football.mp4", poster: "/images/sports/football.jpg", duration: "0:05 · HD" },
  { title: "Student-Athlete Academic & Court Excellence", tag: "Athletics & Academics", video: "/videos/basketball.mp4", poster: "/images/sports/basketball.jpg", duration: "0:05 · HD" },
  { title: "Spring Track, Field & Community Pride", tag: "Campus Life", video: "/videos/track.mp4", poster: "/images/sports/track.jpg", duration: "0:05 · HD" },
];

export const DISTRICT_DEPARTMENTS = [
  { code: "STEM", title: "Curriculum & STEM", desc: "Advanced placement, robotics labs, and 21st-century classroom innovation." },
  { code: "ARTS", title: "Fine Arts & Music", desc: "Award-winning marching bands, choral ensembles, and visual arts showcases." },
  { code: "CTE", title: "Career & Technical Ed", desc: "Industry certifications, engineering pathways, and local apprenticeships." },
  { code: "CARE", title: "Student Support Services", desc: "Dedicated counselors, wellness resources, and family engagement specialists." },
];

export const DISTRICT_NEWS = [
  { category: "Superintendent Update", date: "January 14, 2027", title: "Preparing Future-Ready Students Across Every Campus", summary: "District leadership highlights new STEM labs, literacy initiatives, and expanded student-athlete academic support.", image: "/images/gallery/nano-volleyball.jpg" },
  { category: "Academic Calendar", date: "January 10, 2027", title: "2027 Spring Semester & Testing Schedule Released", summary: "Families can review upcoming teacher workdays, early release dates, and spring athletics registration deadlines.", image: "/images/gallery/nano-tennis.jpg" },
  { category: "District Athletics", date: "January 06, 2027", title: "Winter Conference Championships & Student Recognition", summary: "Celebrating varsity and middle school teams representing our district with sportsmanship and academic excellence.", image: "/images/gallery/nano-baseball.jpg" },
];

export const DISTRICT_ACHIEVEMENTS = [
  { value: "140+", label: "AP & Dual-Enrollment Courses", detail: "College credit pathways on campus" },
  { value: "85+", label: "Varsity & Middle School Teams", detail: "Fall, Winter & Spring competition" },
  { value: "$18.4M", label: "Scholarships Awarded", detail: "Class of 2026 academic & athletic awards" },
  { value: "60+", label: "Community & Booster Partners", detail: "Supporting classrooms and stadiums" },
];

export const DISTRICT_PILLARS = [
  { code: "01", title: "Academic Rigor & STEM", detail: "1:1 student devices, robotics labs, and personalized literacy coaching." },
  { code: "02", title: "Safe & Supportive Campuses", detail: "Dedicated counselors, modern security systems, and whole-child wellness." },
  { code: "03", title: "Championship Extracurriculars", detail: "Competitive athletics, marching bands, JROTC, and visual arts showcases." },
];

export const DISTRICT_GALLERY = [
  { image: "/images/gallery/nano-football.jpg", title: "Friday Night Stadium Action", tag: "Varsity Football" },
  { image: "/images/gallery/nano-baseball.jpg", title: "Spring Diamond Playoffs", tag: "Baseball" },
  { image: "/images/gallery/nano-volleyball.jpg", title: "Packed Home Gymnasiums", tag: "Volleyball" },
  { image: "/images/gallery/nano-tennis.jpg", title: "Conference Court Finals", tag: "Tennis" },
];

export const DISTRICT_EVENTS = [
  { month: "JAN", day: "18", title: "Martin Luther King Jr. Holiday", detail: "No school for students & staff · District offices closed" },
  { month: "JAN", day: "25", title: "Board of Education Regular Meeting", detail: "6:00 PM · District Central Office Boardroom" },
  { month: "FEB", day: "02", title: "Spring Sports & Physicals Deadline", detail: "All High & Middle School Athletics Programs" },
  { month: "FEB", day: "14", title: "Teacher Workday / Early Release", detail: "Check campus bell schedules for dismissal times" },
];

export function SchoolInfoModal({
  title,
  subtitle,
  body,
  onClose,
}: {
  title: string;
  subtitle: string;
  body: string;
  onClose: () => void;
}) {
  return (
    <div className="photo-lightbox-backdrop" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <div className="ticket-modal-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="photo-lightbox-close" onClick={onClose} aria-label="Close modal">×</button>
        <span className="eyebrow">{subtitle}</span>
        <h3>{title}</h3>
        <p>{body}</p>
        <div className="ticket-modal-actions">
          <button type="button" className="button button-primary" onClick={onClose}>Got It</button>
        </div>
      </div>
    </div>
  );
}

export function formatEventShortDate(dateStr: string) {
  return new Date(`${dateStr}T12:00:00`).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

export function getMascotLabel(school: SchoolConfig) {
  return /mascot not supplied/i.test(school.mascot) ? school.shortName : school.mascot;
}

export function getSchoolPartners(school: SchoolConfig) {
  return [
    { name: `${school.shortName} Booster Club`, tier: "Official Athletics Patron", kind: "apparel" as const },
    { name: "Atrium Health Sports Medicine", tier: "Medical & Athletic Training", kind: "medical" as const },
    { name: "Carolina First Credit Union", tier: "Presenting Community Sponsor", kind: "bank" as const },
  ];
}

export function getNextUpcomingEvent(events: SportEvent[]) {
  return events.find((e) => e.status === "upcoming") ?? events[0];
}
