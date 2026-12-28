
"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { CSSProperties, FormEvent } from "react";
import { districts, schools as baseSchools, type SchoolConfig } from "@/lib/data";
import {
  ADMIN_STORAGE_KEY,
  restoreAdminStore,
  createInitialAdminStore,
  createPagesForSchool,
  newManagedSchool,
  SPORTS_MEDIA_OPTIONS,
  type AdminDemoStore,
  type AdminView,
  type ContentKind,
  type LayoutBlock,
  type ManagedContent,
  type ManagedNavigationItem,
  type ManagedPage,
  type PublishState,
  type SchoolMediaOverrides,
} from "@/lib/admin-demo";
import { getSchoolMediaSet } from "@/components/athletics-brand";

const storageKey = ADMIN_STORAGE_KEY;
const workspaceKey = "nas-admin-workspace-v1";
type WorkspaceScope = "Network" | "District" | "School";
type WorkspaceSelection = { scope: WorkspaceScope; id: string };
const views: { label: AdminView; group: string; icon: string; scopes: WorkspaceScope[] }[] = [
  { label: "Dashboard", group: "Overview", icon: "grid", scopes: ["Network", "District", "School"] },
  { label: "Districts", group: "Network", icon: "building", scopes: ["Network"] },
  { label: "Schools", group: "Network", icon: "school", scopes: ["Network", "District"] },
  { label: "Content", group: "Content", icon: "file", scopes: ["School"] },
  { label: "Media library", group: "Content", icon: "image", scopes: ["School"] },
  { label: "Pages & SEO", group: "Website", icon: "layout", scopes: ["School"] },
  { label: "Homepage builder", group: "Website", icon: "panels", scopes: ["School"] },
  { label: "Navigation", group: "Website", icon: "menu", scopes: ["School"] },
  { label: "Themes", group: "Website", icon: "palette", scopes: ["Network", "District", "School"] },
  { label: "Settings", group: "Administration", icon: "settings", scopes: ["Network", "District", "School"] },
];
const contentKinds: ContentKind[] = ["News", "Event", "Announcement", "Sponsor", "Advertisement"];
const publishStates: PublishState[] = ["Draft", "Published", "Scheduled", "Archived"];

function createId(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function slugify(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function AdminIcon({ name }: { name: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const paths: Record<string, React.ReactNode> = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></>,
    chart: <><path d="M4 19V5M4 19h17"/><path d="m7 15 4-4 3 2 5-6"/></>,
    building: <><path d="M3 21h18M5 21V7l7-4 7 4v14"/><path d="M9 21v-5h6v5M9 9h.01M15 9h.01M9 12h.01M15 12h.01"/></>,
    school: <><path d="m3 9 9-5 9 5-9 5-9-5Z"/><path d="M7 11v5c3 2 7 2 10 0v-5M21 9v6"/></>,
    globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></>,
    file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h8"/></>,
    trophy: <><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4ZM7 6H4v2a4 4 0 0 0 4 4M17 6h3v2a4 4 0 0 1-4 4"/></>,
    users: <><circle cx="9" cy="8" r="3"/><path d="M3 20v-1a6 6 0 0 1 12 0v1M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 5v1"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01"/></>,
    activity: <><path d="M3 12h4l3-7 4 14 3-7h4"/></>,
    image: <><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></>,
    layout: <><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 9v12"/></>,
    panels: <><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M9 9h12"/></>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16"/></>,
    palette: <><path d="M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1.7-3.1 1.8 1.8 0 0 1 1.5-2.8H18a3 3 0 0 0 3-3 9 9 0 0 0-9-9Z"/><path d="M7.5 10h.01M11 7h.01M16 9h.01"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="m19 13 2 1-2 4-2-1-2 1v2h-4v-2l-2-1-2 1-2-4 2-1v-2l-2-1 2-4 2 1 2-1V4h4v2l2 1 2-1 2 4-2 1v2Z"/></>,
    megaphone: <><path d="m3 11 18-6v14L3 13v-2Z"/><path d="M7 14 9 21h4l-2-6M3 11v2"/></>,
    handshake: <><path d="m8 12 3 3a2 2 0 0 0 3 0l5-5M3 11l5-5 4 2M21 11l-5-5-4 2M3 11v7h4M21 11v7h-4"/></>,
    target: <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
    help: <><circle cx="12" cy="12" r="9"/><path d="M9.6 9a2.5 2.5 0 1 1 4 2c-1.1.8-1.6 1.2-1.6 2.5M12 17h.01"/></>,
    external: <><path d="M14 3h7v7M21 3l-9 9"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></>,
    more: <><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></>,
    "chevron-down": <path d="m6 9 6 6 6-6"/>,
    "chevron-up": <path d="m6 15 6-6 6 6"/>,
    "chevron-right": <path d="m9 6 6 6-6 6"/>,
    x: <path d="m6 6 12 12M18 6 6 18"/>,
    "arrow-right": <><path d="M4 12h15M13 6l6 6-6 6"/></>,
  };
  return <svg className="admin-icon" viewBox="0 0 24 24" aria-hidden="true" {...common}>{paths[name] ?? paths.layout}</svg>;
}

export function AdminWorkspace() {
  const [store, setStore] = useState<AdminDemoStore>(() => createInitialAdminStore());
  const [ready, setReady] = useState(false);
  const [view, setView] = useState<AdminView>("Dashboard");
  const [selectedSchoolId, setSelectedSchoolId] = useState(baseSchools[0].id);
  const [workspace, setWorkspace] = useState<WorkspaceSelection>({ scope: "Network", id: "network" });
  const [collapsed, setCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [closedGroups, setClosedGroups] = useState<string[]>([]);
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [districtFilter, setDistrictFilter] = useState("All districts");
  const [stateFilter, setStateFilter] = useState("All states");
  const [pageSearch, setPageSearch] = useState("");
  const [pageId, setPageId] = useState("");
  const [contentKind, setContentKind] = useState<ContentKind>("News");
  const [contentSearch, setContentSearch] = useState("");
  const [contentId, setContentId] = useState("");
  const [showCreateSchool, setShowCreateSchool] = useState(false);
  const [showCreatePage, setShowCreatePage] = useState(false);
  const [showCreateSection, setShowCreateSection] = useState(false);
  const [showCreateNav, setShowCreateNav] = useState(false);
  const [showCreateContent, setShowCreateContent] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = localStorage.getItem(storageKey);
        const savedWorkspace = localStorage.getItem(workspaceKey);
        let restoredWorkspace: WorkspaceSelection | undefined;
        if (savedWorkspace) {
          try {
            const parsed = JSON.parse(savedWorkspace) as WorkspaceSelection;
            if (parsed?.scope && parsed?.id) {
              restoredWorkspace = parsed;
              setWorkspace(parsed);
            }
          } catch { /* use the default network workspace */ }
        }
        if (raw) {
          const saved = restoreAdminStore(raw);
          if (Array.isArray(saved.schools) && saved.layouts && saved.pages && saved.navigation && saved.content) {
            setStore(saved);
            const restoredSchoolId = restoredWorkspace?.scope === "School" && saved.schools.some((school) => school.id === restoredWorkspace?.id) ? restoredWorkspace.id : saved.schools[0]?.id;
            if (restoredSchoolId) setSelectedSchoolId(restoredSchoolId);
          }
        }
      } catch {
        setNotice("Could not restore the last demo save. Reset the demo to return to sample data.");
      } finally {
        setReady(true);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(storageKey, JSON.stringify(store));
  }, [ready, store]);

  useEffect(() => {
    if (ready) localStorage.setItem(workspaceKey, JSON.stringify(workspace));
  }, [ready, workspace]);

  const tenant = store.schools.find((school) => school.id === selectedSchoolId) ?? store.schools[0];
  const tenantPages = store.pages.filter((page) => page.schoolId === tenant?.id);
  const activePage = tenantPages.find((page) => page.id === pageId) ?? tenantPages[0];
  const tenantContent = store.content.filter((item) => item.schoolId === tenant?.id && item.kind === contentKind);
  const activeContent = tenantContent.find((item) => item.id === contentId) ?? tenantContent[0];
  const tenantLayout = store.layouts[tenant?.id] ?? [];
  const tenantNavigation = store.navigation.filter((item) => item.schoolId === tenant?.id).sort((a, b) => a.order - b.order);

  const filteredSchools = useMemo(() => store.schools.filter((school) => {
    const q = search.toLowerCase();
    return `${school.name} ${school.mascot} ${school.city}`.toLowerCase().includes(q)
      && (districtFilter === "All districts" || school.districtId === districtFilter)
      && (stateFilter === "All states" || school.state === stateFilter);
  }), [districtFilter, search, stateFilter, store.schools]);
  const scopedFilteredSchools = workspace.scope === "District" ? filteredSchools.filter((school) => school.districtId === workspace.id) : filteredSchools;
  const filteredPages = tenantPages.filter((page) => `${page.name} ${page.slug} ${page.seoTitle}`.toLowerCase().includes(pageSearch.toLowerCase()));
  const filteredContent = tenantContent.filter((item) => `${item.title} ${item.summary}`.toLowerCase().includes(contentSearch.toLowerCase()));

  function updateStore(updater: (current: AdminDemoStore) => AdminDemoStore) {
    setStore(updater);
  }

  function updateTenant(updater: (school: SchoolConfig) => SchoolConfig) {
    if (!tenant) return;
    updateStore((current) => ({ ...current, schools: current.schools.map((school) => school.id === tenant.id ? updater(school) : school) }));
  }

  function selectTenant(id: string) {
    setSelectedSchoolId(id);
    setWorkspace({ scope: "School", id });
    setPageId("");
    setContentId("");
  }

  function selectWorkspace(value: string) {
    if (value === "network") {
      setWorkspace({ scope: "Network", id: "network" });
      setView("Dashboard");
      return;
    }
    if (value.startsWith("district:")) {
      setWorkspace({ scope: "District", id: value.slice("district:".length) });
      setView("Dashboard");
      return;
    }
    const schoolId = value.slice("school:".length);
    setSelectedSchoolId(schoolId);
    setWorkspace({ scope: "School", id: schoolId });
    setView("Dashboard");
    setPageId("");
    setContentId("");
  }

  const activeDistrict = districts.find((district) => district.id === workspace.id) ?? districts[0];
  const workspaceSchools = workspace.scope === "Network"
    ? store.schools
    : workspace.scope === "District"
      ? store.schools.filter((school) => school.districtId === workspace.id)
      : store.schools.filter((school) => school.id === tenant?.id);
  const visibleViews = views.filter((item) => item.scopes.includes(workspace.scope));
  const groupedViews = Array.from(new Set(visibleViews.map((item) => item.group)));

  function resetDemo() {
    localStorage.removeItem(storageKey);
    setStore(createInitialAdminStore());
    setSelectedSchoolId(baseSchools[0].id);
    setPageId("");
    setContentId("");
    setNotice("All tenant, page, menu, layout, and content data reset to the original demo.");
  }

  function saveDraft(message = "Changes saved to this browser.") {
    setNotice(message);
  }

  function publishTenant() {
    if (!tenant) return;
    updateStore((current) => ({ ...current, schoolStatus: { ...current.schoolStatus, [tenant.id]: "Published" } }));
    setNotice(`${tenant.shortName} published and synced to the live website preview.`);
  }

  function createSchool(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const mascot = String(form.get("mascot") ?? "").trim();
    const city = String(form.get("city") ?? "").trim();
    const slug = slugify(name.replace(/ high school$/i, ""));
    if (!name || !mascot || !city || store.schools.some((school) => school.slug === slug)) {
      setNotice("Enter a unique school name, mascot, and city.");
      return;
    }
    const created = newManagedSchool(baseSchools[0], {
      name,
      mascot,
      city,
      districtId: String(form.get("districtId") ?? districts[0].id),
      state: String(form.get("state") ?? "North Carolina"),
      primaryColor: String(form.get("primaryColor") ?? "#a71930"),
      secondaryColor: String(form.get("secondaryColor") ?? "#151515"),
      accentColor: String(form.get("accentColor") ?? "#d2d2d2"),
    });
    updateStore((current) => ({
      ...current,
      schools: [...current.schools, created],
      pages: [...current.pages, ...createPagesForSchool(created)],
      layouts: { ...current.layouts, [created.id]: created.homepageSections.map((block) => ({ id: block.id, label: block.title, heading: block.title, enabled: block.enabled })) },
      navigation: [...current.navigation, ...created.navigation.map((item, index) => ({ id: `${created.id}-nav-${index}`, schoolId: created.id, label: item.label, href: item.href, enabled: !item.feature || created.features[item.feature], order: index + 1 }))],
    }));
    setSelectedSchoolId(created.id);
    setShowCreateSchool(false);
    setView("Schools");
    setNotice(`${created.shortName} added as a local demo tenant.`);
  }

  function editPage(field: keyof ManagedPage, value: string | boolean) {
    if (!activePage) return;
    updateStore((current) => ({ ...current, pages: current.pages.map((page) => page.id === activePage.id ? { ...page, [field]: value } : page) }));
  }

  function createPage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!tenant) return;
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const slug = slugify(String(form.get("slug") || name));
    if (!name || tenantPages.some((page) => page.slug === slug)) {
      setNotice("Enter a page name and a URL slug unique to this school.");
      return;
    }
    const created: ManagedPage = {
      id: createId("page"), schoolId: tenant.id, name, slug,
      seoTitle: String(form.get("seoTitle") || `${name} | ${tenant.shortName}`),
      seoDescription: String(form.get("seoDescription") || `Information about ${name.toLowerCase()} at ${tenant.shortName}.`),
      indexable: form.get("indexable") === "on", status: "Draft",
    };
    updateStore((current) => ({ ...current, pages: [...current.pages, created] }));
    setPageId(created.id);
    setShowCreatePage(false);
    setNotice(`Page "${created.name}" created as a draft.`);
  }

  function setPageStatus(status: PublishState) {
    if (activePage) editPage("status", status);
  }

  function moveLayout(index: number, direction: -1 | 1) {
    if (!tenant) return;
    const target = index + direction;
    if (target < 0 || target >= tenantLayout.length) return;
    const next = [...tenantLayout];
    [next[index], next[target]] = [next[target], next[index]];
    updateStore((current) => ({ ...current, layouts: { ...current.layouts, [tenant.id]: next } }));
  }

  function createLayoutBlock(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!tenant) return;
    const form = new FormData(event.currentTarget);
    const label = String(form.get("label") ?? "").trim();
    if (!label) return;
    const block: LayoutBlock = { id: createId("block"), label, heading: label, enabled: true };
    updateStore((current) => ({ ...current, layouts: { ...current.layouts, [tenant.id]: [...(current.layouts[tenant.id] ?? []), block] } }));
    setShowCreateSection(false);
    setNotice(`${label} section added to the draft layout.`);
  }

  function updateLayout(id: string, field: keyof LayoutBlock, value: string | boolean) {
    if (!tenant) return;
    updateStore((current) => ({ ...current, layouts: { ...current.layouts, [tenant.id]: (current.layouts[tenant.id] ?? []).map((block) => block.id === id ? { ...block, [field]: value } : block) } }));
  }

  function removeLayout(id: string) {
    if (!tenant) return;
    updateStore((current) => ({ ...current, layouts: { ...current.layouts, [tenant.id]: (current.layouts[tenant.id] ?? []).filter((block) => block.id !== id) } }));
  }

  function moveNavigation(index: number, direction: -1 | 1) {
    if (!tenant) return;
    const next = [...tenantNavigation];
    const target = index + direction;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    updateStore((current) => ({ ...current, navigation: [...current.navigation.filter((item) => item.schoolId !== tenant.id), ...next.map((item, order) => ({ ...item, order: order + 1 }))] }));
  }

  function updateNavigation(id: string, field: keyof ManagedNavigationItem, value: string | boolean) {
    updateStore((current) => ({ ...current, navigation: current.navigation.map((item) => item.id === id ? { ...item, [field]: value } : item) }));
  }

  function addNavigation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!tenant) return;
    const form = new FormData(event.currentTarget);
    const label = String(form.get("label") ?? "").trim();
    const href = String(form.get("href") ?? "").trim();
    if (!label || !href) return;
    const item: ManagedNavigationItem = { id: createId("nav"), schoolId: tenant.id, label, href, enabled: true, order: tenantNavigation.length + 1 };
    updateStore((current) => ({ ...current, navigation: [...current.navigation, item] }));
    setShowCreateNav(false);
    setNotice(`${label} added to the school navigation draft.`);
  }

  function createContent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!tenant) return;
    const form = new FormData(event.currentTarget);
    const title = String(form.get("title") ?? "").trim();
    if (!title) return;
    const item: ManagedContent = {
      id: createId("content"), schoolId: tenant.id, kind: String(form.get("kind") ?? "News") as ContentKind,
      title, slug: slugify(title), summary: String(form.get("summary") ?? ""), body: String(form.get("body") ?? ""),
      status: String(form.get("status") ?? "Draft") as PublishState, updatedAt: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
    };
    updateStore((current) => ({ ...current, content: [...current.content, item] }));
    setContentKind(item.kind);
    setContentId(item.id);
    setShowCreateContent(false);
    setNotice(`${item.kind} item created as ${item.status.toLowerCase()}.`);
  }

  function editContent(field: keyof ManagedContent, value: string) {
    if (!activeContent) return;
    updateStore((current) => ({ ...current, content: current.content.map((item) => item.id === activeContent.id ? { ...item, [field]: value } : item) }));
  }

  function removeContent(id: string) {
    updateStore((current) => ({ ...current, content: current.content.filter((item) => item.id !== id) }));
    setContentId("");
    setNotice("Content item removed from this browser's demo data.");
  }

  function updateTheme(key: "primaryColor" | "secondaryColor" | "accentColor", value: string) {
    updateTenant((school) => ({ ...school, theme: { ...school.theme, [key]: value } }));
  }

  function updateMedia(updater: (current: SchoolMediaOverrides) => SchoolMediaOverrides) {
    if (!tenant) return;
    const defaults = getSchoolMediaSet(tenant);
    const currentMedia: SchoolMediaOverrides = store.mediaOverrides?.[tenant.id] ?? {
      heroBackdrop: defaults.heroBackdrop,
      storyImages: [
        defaults.storyImages[0],
        defaults.storyImages[1],
        defaults.storyImages[2],
      ],
      galleryImages: [
        defaults.galleryItems[0].image,
        defaults.galleryItems[1].image,
        defaults.galleryItems[2].image,
      ],
    };
    updateStore((current) => ({
      ...current,
      mediaOverrides: {
        ...(current.mediaOverrides ?? {}),
        [tenant.id]: updater(currentMedia),
      },
    }));
  }

  if (!tenant) return <main className="admin-empty"><h1>No demo school tenants</h1><button onClick={resetDemo}>Restore demo data</button></main>;

  const workspaceOptions = [
    { value: "network", label: "Network - all districts and schools" },
    ...districts.map((district) => ({ value: `district:${district.id}`, label: `District - ${district.name}` })),
    ...store.schools.map((school) => ({ value: `school:${school.id}`, label: `School - ${school.shortName}` })),
  ];
  const workspaceLabel = workspace.scope === "Network" ? "NAS Athletics Network" : workspace.scope === "District" ? activeDistrict.name : tenant.shortName;

  return <main className={`admin-shell ${collapsed ? "sidebar-collapsed" : ""} ${drawerOpen ? "drawer-open" : ""}`}>
    <button className="admin-drawer-scrim" aria-label="Close navigation" onClick={() => setDrawerOpen(false)} />
    <aside className="admin-sidebar">
      <div className="admin-brand-row"><Link className="admin-brand" href="/"><span>NAS</span><small>STUDIO</small></Link><button className="admin-collapse-button" aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} onClick={() => setCollapsed(!collapsed)}><AdminIcon name="menu" /></button></div>
      <WorkspaceSwitcher options={workspaceOptions} value={workspace.scope === "Network" ? "network" : `${workspace.scope.toLowerCase()}:${workspace.id}`} onSelect={selectWorkspace} />
      <div className="admin-sidebar-scroll">{groupedViews.map((group) => <section className="admin-nav-group" key={group}><button className="admin-nav-group-toggle" aria-expanded={!closedGroups.includes(group)} onClick={() => setClosedGroups((current) => current.includes(group) ? current.filter((value) => value !== group) : [...current, group])}><span>{group}</span><AdminIcon name={closedGroups.includes(group) ? "chevron-right" : "chevron-down"} /></button>{!closedGroups.includes(group) && <nav aria-label={`${group} navigation`}>{visibleViews.filter((item) => item.group === group).map((item) => <button key={item.label} title={collapsed ? item.label : undefined} className={view === item.label ? "active" : ""} onClick={() => { setView(item.label); setDrawerOpen(false); }}><AdminIcon name={item.icon} /><span>{item.label}</span></button>)}</nav>}</section>)}</div>
      <div className="admin-profile"><span className="admin-profile-avatar">JD</span><div><strong>Jordan Davis</strong><small>Network administrator</small></div><button aria-label="User menu"><AdminIcon name="more" /></button></div>
    </aside>
    <section className="admin-content">
      <header className="admin-topbar"><div className="admin-header-leading"><button className="admin-mobile-menu" aria-label="Open navigation" onClick={() => setDrawerOpen(true)}><AdminIcon name="menu" /></button><div className="admin-breadcrumbs"><Link href="/">NAS Athletics</Link><span>/</span><strong>{view}</strong></div></div><div className="admin-header-tools"><label className="admin-command-search"><AdminIcon name="search" /><input aria-label="Search admin modules" placeholder="Search admin modules" onKeyDown={(event) => { if (event.key === "Enter") { const result = views.find((item) => item.label.toLowerCase().includes(event.currentTarget.value.toLowerCase())); if (result) setView(result.label); } }} /></label><span className="admin-env-pill"><i />LOCAL PREVIEW</span><button className="admin-header-icon" aria-label="Help and support" onClick={() => setNotice("NAS Studio help and support is represented by this local preview notice.")}><AdminIcon name="help" /></button><button className="admin-header-icon" aria-label="Notifications" onClick={() => setNotice("You are all caught up in this local preview.")}><AdminIcon name="bell" /><i /></button><Link className="admin-preview-link" href={`/schools/${tenant.slug}`}>Preview website <AdminIcon name="external" /></Link><button className="admin-header-avatar-button" aria-label="Open user menu" aria-expanded={profileOpen} onClick={() => setProfileOpen(!profileOpen)}><span className="admin-header-avatar">JD</span></button>{profileOpen && <div className="admin-user-menu"><b>Jordan Davis</b><span>Network administrator</span><small>Local preview user · mock permissions</small><button onClick={() => { setView("Settings"); setProfileOpen(false); }}>Workspace settings</button></div>}</div></header>
      <div className="admin-body">
        <div className="admin-page-heading"><div><p className="eyebrow">{workspace.scope} WORKSPACE · {workspaceLabel}</p><h1>{view === "Dashboard" ? `${workspaceLabel} overview` : view}</h1><p>{view === "Dashboard" ? "A clear view of publishing activity, websites, and what needs attention." : `Manage ${view.toLowerCase()} for ${workspaceLabel}.`}</p></div><div className="admin-heading-actions">{view === "Dashboard" && (workspace.scope === "Network" || workspace.scope === "District") && <button className="button button-primary" onClick={() => { setView("Schools"); setShowCreateSchool(true); }}>+ Add school</button>}{view === "Dashboard" && workspace.scope === "School" && <button className="button button-primary" onClick={() => { setContentKind("News"); setShowCreateContent(true); }}>+ Create content</button>}{view === "Schools" && <button className="button button-primary" onClick={() => setShowCreateSchool(true)}>+ Add school</button>}{view === "Dashboard" && workspace.scope === "School" && <button className="button button-outline-dark" onClick={() => setView("Homepage builder")}>Edit website</button>}</div></div>
        {notice && <div className="admin-notice" role="status">{notice}<button onClick={() => setNotice("")}>Dismiss</button></div>}
        {view === "Dashboard" && <Dashboard store={store} tenant={tenant} scope={workspace.scope} schools={workspaceSchools} setView={setView} setShowCreateSchool={setShowCreateSchool} setContentKind={setContentKind} setContentId={setContentId} setShowCreateContent={setShowCreateContent} />}
        {view === "Schools" && <SchoolsView schools={scopedFilteredSchools} statuses={store.schoolStatus} search={search} setSearch={setSearch} districtFilter={districtFilter} setDistrictFilter={setDistrictFilter} stateFilter={stateFilter} setStateFilter={setStateFilter} onAction={(school, action) => { selectTenant(school.id); if (action === "content") { setContentKind("News"); setView("Content"); } else if (action === "theme") setView("Themes"); else setView("Settings"); }} />}
        {view === "Districts" && <DistrictsView />}
        {view === "Pages & SEO" && <PagesView pages={filteredPages} pageSearch={pageSearch} setPageSearch={setPageSearch} page={activePage} setPageId={setPageId} onEdit={editPage} onCreate={() => setShowCreatePage(true)} onStatus={setPageStatus} />}
        {view === "Homepage builder" && workspace.scope === "School" && <LayoutView blocks={tenantLayout} move={moveLayout} update={updateLayout} remove={removeLayout} onCreate={() => setShowCreateSection(true)} onSave={() => saveDraft(`${tenant.shortName} page layout saved locally.`)} onPublish={publishTenant} school={tenant} />}
        {view === "Navigation" && workspace.scope === "School" && <NavigationView items={tenantNavigation} move={moveNavigation} update={updateNavigation} onCreate={() => setShowCreateNav(true)} onSave={() => saveDraft("Navigation order and links saved locally.")} />}
        {view === "Content" && workspace.scope === "School" && <ContentView kind={contentKind} setKind={(kind) => { setContentKind(kind); setContentId(""); }} items={filteredContent} search={contentSearch} setSearch={setContentSearch} active={activeContent} setContentId={setContentId} edit={editContent} remove={removeContent} onCreate={() => setShowCreateContent(true)} />}
        {view === "Media library" && workspace.scope === "School" && <MediaLibraryView school={tenant} overrides={store.mediaOverrides?.[tenant.id]} onChange={updateMedia} onSave={() => saveDraft(`${tenant.shortName} graphics saved & synced to website.`)} />}
        {view === "Themes" && <ThemeView school={tenant} onColor={updateTheme} onSave={() => saveDraft(`${tenant.shortName} theme saved & synced to website.`)} onPublish={publishTenant} status={store.schoolStatus[tenant.id]} />}
        {view === "Settings" && workspace.scope === "School" && <SettingsView school={tenant} onChange={updateTenant} onSave={() => saveDraft(`${tenant.shortName} site settings saved & synced.`)} />}
        {view === "Settings" && workspace.scope !== "School" && <DemoSettingsView onReset={resetDemo} />}
      </div>
    </section>
    {showCreateSchool && <CreateSchoolDialog defaultDistrictId={workspace.scope === "District" ? workspace.id : districts[0].id} onClose={() => setShowCreateSchool(false)} onSubmit={createSchool} />}
    {showCreatePage && <CreatePageDialog onClose={() => setShowCreatePage(false)} onSubmit={createPage} />}
    {showCreateSection && <CreateSectionDialog onClose={() => setShowCreateSection(false)} onSubmit={createLayoutBlock} />}
    {showCreateNav && <CreateNavigationDialog onClose={() => setShowCreateNav(false)} onSubmit={addNavigation} />}
    {showCreateContent && <CreateContentDialog defaultKind={contentKind} onClose={() => setShowCreateContent(false)} onSubmit={createContent} />}
  </main>;
}

function Dashboard({ store, tenant, scope, schools, setView, setShowCreateSchool, setContentKind, setContentId, setShowCreateContent }: { store: AdminDemoStore; tenant: SchoolConfig; scope: WorkspaceScope; schools: SchoolConfig[]; setView: (view: AdminView) => void; setShowCreateSchool: (open: boolean) => void; setContentKind: (kind: ContentKind) => void; setContentId: (id: string) => void; setShowCreateContent: (open: boolean) => void }) {
  const ids = new Set(schools.map((school) => school.id));
  const pages = store.pages.filter((page) => ids.has(page.schoolId));
  const scopedContent = store.content.filter((item) => ids.has(item.schoolId));
  const publishedSites = schools.filter((school) => store.schoolStatus[school.id] === "Published").length;
  const pending = scopedContent.filter((item) => item.status === "Draft").length;
  const upcomingEvents = scopedContent.filter((item) => item.kind === "Event" && item.status === "Scheduled");
  const events = upcomingEvents.slice(0, 4);
  const recent = [...scopedContent].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 5);
  const sponsors = scopedContent.filter((item) => item.kind === "Sponsor" || item.kind === "Advertisement").length;
  const metrics = scope === "Network" ? [
    ["Total schools", String(schools.length), "Configured tenant websites", "school"],
    ["Districts", String(districts.length), "Across the NAS network", "building"],
    ["Published websites", String(publishedSites), `${Math.max(0, schools.length - publishedSites)} in draft or review`, "globe"],
    ["Upcoming events", String(upcomingEvents.length), "Scheduled demo events", "calendar"],
    ["Sponsor records", String(sponsors), "Sponsors and ad placements", "handshake"],
    ["Content approvals", String(pending), "Draft items awaiting review", "clock"],
  ] as const : [
    [scope === "District" ? "Schools in district" : "Website pages", scope === "District" ? String(schools.length) : String(pages.length), scope === "District" ? "Tenant sites in this scope" : `${pages.filter((page) => page.indexable).length} routes indexable`, "school"],
    ["Published websites", String(publishedSites), "Local demo workflow status", "globe"],
    ["Upcoming events", String(upcomingEvents.length), "Scheduled demo events", "calendar"],
    ["Content approvals", String(pending), "Draft items awaiting review", "clock"],
    ["Partner records", String(sponsors), "Sponsors and ad placements", "handshake"],
    ["Schools in scope", String(schools.length), scope === "School" ? tenant.name : "District tenant sites", "building"],
  ] as const;
  const actions: { label: string; description: string; icon: string; action: () => void }[] = [
    { label: "Add school", description: "Create a tenant website", icon: "school", action: () => setShowCreateSchool(true) },
    { label: "Create news", description: "Write an athletics update", icon: "file", action: () => { setContentKind("News"); setShowCreateContent(true); } },
    { label: "Add event", description: "Schedule a game or activity", icon: "calendar", action: () => { setContentKind("Event"); setShowCreateContent(true); } },
    { label: "Manage graphics", description: "Update hero & gallery photos", icon: "image", action: () => setView("Media library") },
    { label: "Edit homepage", description: "Arrange the home page", icon: "panels", action: () => setView("Homepage builder") },
    { label: "Customize theme", description: "Adjust school branding", icon: "palette", action: () => setView("Themes") },
    { label: "Create advertisement", description: "Add a local placement", icon: "megaphone", action: () => { setContentKind("Advertisement"); setShowCreateContent(true); } },
  ].filter((action) => {
    if (scope === "School") return action.label !== "Add school";
    return action.label === "Add school" || action.label === "Customize theme";
  });
  const tenantMedia = store.mediaOverrides?.[tenant.id] ?? {
    heroBackdrop: getSchoolMediaSet(tenant).heroBackdrop,
  };
  const chartSeries = contentKinds.map((kind) => {
    const all = scopedContent.filter((item) => item.kind === kind);
    const live = all.filter((item) => item.status === "Published" || item.status === "Scheduled").length;
    const draft = all.length - live;
    return { kind, total: all.length, live, draft };
  });
  const chartMax = Math.max(1, ...chartSeries.map((s) => s.total));
  const totalLive = chartSeries.reduce((acc, s) => acc + s.live, 0);
  const totalDraft = chartSeries.reduce((acc, s) => acc + s.draft, 0);
  return <div className="admin-dashboard">
    <section className="admin-kpi-grid" aria-label="Workspace metrics">{metrics.map(([label, value, detail, icon]) => <article className="admin-stat-card" key={label}><span className="admin-stat-icon"><AdminIcon name={icon} /></span><div><span>{label}</span><strong>{value}</strong><small>{detail}</small></div></article>)}</section>
    <div className="admin-content-breakdown" aria-label="Content breakdown by type">
      {contentKinds.map((k) => {
        const count = scopedContent.filter((item) => item.kind === k).length;
        return (
          <button
            key={k}
            type="button"
            className="admin-breakdown-pill"
            onClick={() => { setContentKind(k); setView("Content"); }}
          >
            <span>{k}</span>
            <b>{count}</b>
          </button>
        );
      })}
    </div>
    <div className="admin-dashboard-grid-v2">
      <section className="admin-panel admin-chart-panel">
        <div className="admin-panel-head">
          <div><span className="eyebrow">PUBLISHING ACTIVITY</span><h2>Content activity</h2></div>
          <div className="admin-chart-summary-pills">
            <span><b>{totalLive}</b> Live</span>
            <span className="is-draft"><b>{totalDraft}</b> Draft</span>
          </div>
        </div>
        <div className="admin-bar-chart" role="img" aria-label="Content activity breakdown by type">
          {chartSeries.map((series) => {
            const totalPct = Math.max(8, Math.round((series.total / chartMax) * 100));
            const livePct = series.total ? Math.round((series.live / series.total) * 100) : 0;
            return (
              <button
                key={series.kind}
                type="button"
                className="admin-bar-col"
                onClick={() => { setContentKind(series.kind); setView("Content"); }}
                title={`${series.kind}: ${series.live} live, ${series.draft} draft`}
              >
                <span className="admin-bar-value">{series.total}</span>
                <span className="admin-bar-track">
                  <span className="admin-bar-fill" style={{ height: `${series.total ? totalPct : 4}%` }}>
                    <span className="admin-bar-live" style={{ height: `${livePct}%` }} />
                  </span>
                </span>
                <span className="admin-bar-label">{series.kind}</span>
              </button>
            );
          })}
        </div>
        <div className="admin-chart-legend">
          <span><i />Published &amp; scheduled ({totalLive})</span>
          <span className="is-draft"><i />Drafts ({totalDraft})</span>
          <small>Click any bar to manage items</small>
        </div>
      </section>
      <section className="admin-panel admin-status-panel"><div className="admin-panel-head"><div><span className="eyebrow">TENANT HEALTH</span><h2>Website publishing status</h2></div><button onClick={() => setView("Schools")}>View schools <AdminIcon name="arrow-right" /></button></div><div className="admin-publish-summary"><span className="admin-donut" style={{ "--published": `${schools.length ? Math.round(publishedSites / schools.length * 100) : 0}%` } as React.CSSProperties}><b>{schools.length ? Math.round(publishedSites / schools.length * 100) : 0}%</b></span><div><strong>{publishedSites} published</strong><small>{Math.max(0, schools.length - publishedSites)} drafts or not published</small><small>Synced to live school previews</small></div></div><div className="admin-status-bars"><span><i className="published" style={{ width: `${schools.length ? publishedSites / schools.length * 100 : 0}%` }} /></span></div></section>
      <section className="admin-panel admin-quick-actions-panel"><div className="admin-panel-head"><div><span className="eyebrow">WORKSPACE TOOLS</span><h2>Quick actions</h2></div></div><div className="admin-quick-actions-grid">{actions.map((action) => <button key={action.label} className="admin-quick-action" onClick={action.action}><span><AdminIcon name={action.icon} /></span><b>{action.label}</b><small>{action.description}</small><AdminIcon name="arrow-right" /></button>)}</div></section>
      <section className="admin-panel admin-dashboard-events"><div className="admin-panel-head"><div><span className="eyebrow">SCHEDULE</span><h2>Upcoming events</h2></div><button onClick={() => { setContentKind("Event"); setView("Content"); }}>Open schedule <AdminIcon name="arrow-right" /></button></div>{events.length ? events.map((event) => <article key={event.id}><span className="event-date-icon"><AdminIcon name="calendar" /></span><div><b>{event.title}</b><small>{event.summary}</small></div><span className={`status ${event.status === "Published" ? "status-published" : "status-draft"}`}>{event.status}</span></article>) : <div className="admin-empty-state">No upcoming events in this workspace.</div>}</section>
      <section className="admin-panel admin-dashboard-content"><div className="admin-panel-head"><div><span className="eyebrow">EDITORIAL</span><h2>Recent content</h2></div><button onClick={() => setView("Content")}>Content library <AdminIcon name="arrow-right" /></button></div>{recent.map((item) => <article key={item.id} className="admin-clickable-row" onClick={() => { setContentKind(item.kind); setContentId(item.id); setView("Content"); }}><span className="content-kind-icon"><AdminIcon name={item.kind === "Event" ? "calendar" : "file"} /></span><div><b>{item.title}</b><small>{item.kind} · {item.updatedAt}</small></div><span className={`status ${item.status === "Published" ? "status-published" : "status-draft"}`}>{item.status}</span></article>)}</section>
      <section className="admin-panel admin-dashboard-approvals"><div className="admin-panel-head"><div><span className="eyebrow">REVIEW QUEUE</span><h2>Pending approvals</h2></div><span className="admin-approval-count">{pending}</span></div>{pending ? <><p>{pending} draft items are waiting for an administrator to review.</p><button className="button button-outline-dark" onClick={() => setView("Content")}>Review content</button></> : <div className="admin-empty-state">You are all caught up. New draft content will appear here.</div>}</section>
      <section className="admin-panel admin-dashboard-sponsors"><div className="admin-panel-head"><div><span className="eyebrow">PARTNERSHIPS</span><h2>Sponsor overview</h2></div><button onClick={() => { setContentKind("Sponsor"); setView("Content"); }}>Manage sponsors <AdminIcon name="arrow-right" /></button></div><div className="sponsor-overview-value"><strong>{sponsors}</strong><span>active sponsor and advertising records</span></div><div className="sponsor-mini-list">{scopedContent.filter((item) => item.kind === "Sponsor" || item.kind === "Advertisement").slice(0, 3).map((item) => <div key={item.id}><span><AdminIcon name={item.kind === "Sponsor" ? "handshake" : "megaphone"} /></span><b>{item.title}</b><small>{item.kind}</small></div>)}</div></section>
      <section className="admin-panel admin-dashboard-activity"><div className="admin-panel-head"><div><span className="eyebrow">BRANDING &amp; GRAPHICS</span><h2>{tenant.shortName} live preview</h2></div><Link className="admin-inline-preview-link" href={`/schools/${tenant.slug}`}>Open site <AdminIcon name="external" /></Link></div><div className="admin-brand-sync-card">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={tenantMedia.heroBackdrop} alt={`${tenant.shortName} backdrop`} /><div className="admin-brand-swatches"><span title="Primary"><i style={{ background: tenant.theme.primaryColor }} />Primary</span><span title="Secondary"><i style={{ background: tenant.theme.secondaryColor }} />Secondary</span><span title="Accent"><i style={{ background: tenant.theme.accentColor }} />Accent</span></div></div></section>
    </div>
  </div>;
}

function MediaLibraryView({ school, overrides, onChange, onSave }: { school: SchoolConfig; overrides?: SchoolMediaOverrides; onChange: (updater: (current: SchoolMediaOverrides) => SchoolMediaOverrides) => void; onSave: () => void }) {
  const defaults = getSchoolMediaSet(school);
  const media: SchoolMediaOverrides = overrides ?? {
    heroBackdrop: defaults.heroBackdrop,
    storyImages: [defaults.storyImages[0], defaults.storyImages[1], defaults.storyImages[2]],
    galleryImages: [defaults.galleryItems[0].image, defaults.galleryItems[1].image, defaults.galleryItems[2].image],
  };

  return <section className="admin-panel admin-media-library">
    <div className="admin-panel-head">
      <div><span className="eyebrow">GRAPHIC IMAGES · {school.shortName}</span><h2>Media &amp; Graphics Manager</h2></div>
      <button className="button button-primary" onClick={onSave}>Save graphics</button>
    </div>
    <p className="admin-help">Choose the sports photography and graphic images shown on {school.shortName}&apos;s Hero Banner, News Stories, and Photo Galleries.</p>
    <div className="admin-media-grid">
      <div className="admin-media-card">
        <span className="admin-media-slot">Hero Banner Backdrop</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={media.heroBackdrop} alt={`${school.shortName} hero backdrop`} />
        <label>Select image
          <select value={media.heroBackdrop} onChange={(e) => onChange((m) => ({ ...m, heroBackdrop: e.target.value }))}>
            {SPORTS_MEDIA_OPTIONS.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
          </select>
        </label>
      </div>
      {media.storyImages.map((src, idx) => (
        <div className="admin-media-card" key={`story-${idx}`}>
          <span className="admin-media-slot">Story &amp; News Graphic #{idx + 1}</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={`Story graphic ${idx + 1}`} />
          <label>Select image
            <select
              value={src}
              onChange={(e) =>
                onChange((m) => {
                  const next = [...m.storyImages] as [string, string, string];
                  next[idx] = e.target.value;
                  return { ...m, storyImages: next };
                })
              }
            >
              {SPORTS_MEDIA_OPTIONS.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </select>
          </label>
        </div>
      ))}
      {media.galleryImages.map((src, idx) => (
        <div className="admin-media-card" key={`gallery-${idx}`}>
          <span className="admin-media-slot">Photo Gallery #{idx + 1}</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={`Gallery graphic ${idx + 1}`} />
          <label>Select image
            <select
              value={src}
              onChange={(e) =>
                onChange((m) => {
                  const next = [...m.galleryImages] as [string, string, string];
                  next[idx] = e.target.value;
                  return { ...m, galleryImages: next };
                })
              }
            >
              {SPORTS_MEDIA_OPTIONS.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </select>
          </label>
        </div>
      ))}
    </div>
  </section>;
}

function DemoSettingsView({ onReset }: { onReset: () => void }) {
  return <section className="admin-panel admin-settings-editor"><div className="admin-panel-head"><div><span className="eyebrow">NETWORK ADMINISTRATION</span><h2>Workspace settings</h2></div><span className="admin-env-pill"><i />LOCAL PREVIEW</span></div><p className="admin-help">Reset the browser demo to restore the original network, school, page, menu, layout, and content records.</p><div className="admin-dev-setting"><div><b>Restore sample workspace data</b><small>This replaces locally edited demo records in this browser.</small></div><button className="button button-outline-dark" onClick={onReset}>Reset demo data</button></div><p className="admin-help">Workspace permissions shown in this interface are mock UI only. They do not provide production authorization.</p></section>;
}

function WorkspaceSwitcher({ options, value, onSelect }: { options: { value: string; label: string }[]; value: string; onSelect: (value: string) => void }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const selected = options.find((option) => option.value === value) ?? options[0];
  const matches = options.filter((option) => option.label.toLowerCase().includes(query.toLowerCase()));
  return <div className="admin-workspace-select">
    <span>WORKSPACE</span>
    <button className="admin-workspace-trigger" aria-expanded={open} aria-haspopup="listbox" onClick={() => { setOpen(!open); setQuery(""); }}><span>{selected.label}</span><AdminIcon name={open ? "chevron-down" : "chevron-right"} /></button>
    {open && <div className="admin-workspace-menu"><label><AdminIcon name="search"/><input autoFocus aria-label="Search workspaces" placeholder="Find district or school" value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => { if (event.key === "Escape") setOpen(false); }} /></label><div role="listbox" aria-label="Workspaces">{matches.map((option) => <button role="option" aria-selected={option.value === value} key={option.value} onClick={() => { onSelect(option.value); setOpen(false); setQuery(""); }}><span>{option.label.split(" - ")[0]}</span><b>{option.label.split(" - ").slice(1).join(" - ")}</b></button>)}{!matches.length && <small>No matching workspaces.</small>}</div></div>}
  </div>;
}

function SchoolsView({ schools, statuses, search, setSearch, districtFilter, setDistrictFilter, stateFilter, setStateFilter, onAction }: { schools: SchoolConfig[]; statuses: Record<string, PublishState>; search: string; setSearch: (value: string) => void; districtFilter: string; setDistrictFilter: (value: string) => void; stateFilter: string; setStateFilter: (value: string) => void; onAction: (school: SchoolConfig, action: "content" | "theme" | "settings") => void }) {
  return <section className="admin-panel admin-list-panel">
    <div className="admin-toolbar">
      <label className="searchbox"><span className="search-symbol" aria-hidden="true"/><input aria-label="Search schools" placeholder="Search school, mascot, or city" value={search} onChange={(event) => setSearch(event.target.value)}/></label>
      <select aria-label="Filter by district" value={districtFilter} onChange={(event) => setDistrictFilter(event.target.value)}><option>All districts</option>{districts.map((district) => <option key={district.id} value={district.id}>{district.name}</option>)}</select>
      <select aria-label="Filter by state" value={stateFilter} onChange={(event) => setStateFilter(event.target.value)}><option>All states</option><option>North Carolina</option><option>Maryland</option></select>
    </div>
    <div className="admin-table-wrap"><table><thead><tr><th>Tenant</th><th>District</th><th>Location</th><th>Domain</th><th>Status</th><th>Manage</th></tr></thead><tbody>{schools.map((school) => <tr key={school.id}>
      <td><span className="table-mark" style={{ background: school.theme.primaryColor }}>{school.mascot.slice(0, 1)}</span><b>{school.shortName}</b>{school.demo && <span className="admin-sample-tag">Demo</span>}</td>
      <td>{districts.find((district) => district.id === school.districtId)?.name}</td><td>{school.city}, {school.state}</td><td>{school.domain}</td>
      <td><span className={`status ${statuses[school.id] === "Published" ? "status-published" : "status-draft"}`}>{statuses[school.id] ?? "Configured"}</span></td>
      <td className="admin-row-actions"><Link className="admin-action-button" href={`/schools/${school.slug}`} aria-label={`Preview ${school.shortName} website`}><AdminIcon name="external"/><span>Preview</span></Link><button className="admin-action-button" onClick={() => onAction(school, "content")}><AdminIcon name="file"/><span>Content</span></button><button className="admin-action-button" onClick={() => onAction(school, "theme")}><AdminIcon name="palette"/><span>Theme</span></button><button className="admin-action-button" onClick={() => onAction(school, "settings")}><AdminIcon name="settings"/><span>Settings</span></button></td>
    </tr>)}</tbody></table>{!schools.length && <div className="admin-empty-state">No schools match these filters.</div>}</div>
  </section>;
}

function DistrictsView() {
  return <section className="admin-panel admin-list-panel"><div className="admin-table-wrap"><table><thead><tr><th>District</th><th>Location</th><th>Schools</th><th>Athletes</th><th>Data type</th><th>Page</th></tr></thead><tbody>{districts.map((district) => <tr key={district.id}><td><b>{district.name}</b></td><td>{district.city}, {district.state}</td><td>{district.schools}</td><td>{district.athletes.toLocaleString()}</td><td>{district.demo ? "Sample" : "Reference"}</td><td><Link href={`/districts/${district.slug}/${district.state === "Maryland" ? "md" : "nc"}`}>Open <AdminIcon name="external"/></Link></td></tr>)}</tbody></table></div></section>;
}

function PagesView({ pages, pageSearch, setPageSearch, page, setPageId, onEdit, onCreate, onStatus }: { pages: ManagedPage[]; pageSearch: string; setPageSearch: (value: string) => void; page?: ManagedPage; setPageId: (id: string) => void; onEdit: (field: keyof ManagedPage, value: string | boolean) => void; onCreate: () => void; onStatus: (status: PublishState) => void }) {
  return <div className="admin-pages-layout"><section className="admin-panel admin-page-index"><div className="admin-panel-head"><div><span className="eyebrow">ROUTES AND INDEXING</span><h2>Page index</h2></div><button className="button button-primary" onClick={onCreate}>+ New page</button></div><label className="searchbox"><span className="search-symbol" aria-hidden="true"/><input aria-label="Search pages" placeholder="Search pages and slugs" value={pageSearch} onChange={(event) => setPageSearch(event.target.value)}/></label><div className="admin-page-list">{pages.map((item) => <button key={item.id} className={page?.id === item.id ? "selected" : ""} onClick={() => setPageId(item.id)}><span><b>{item.name}</b><small>/{item.slug || ""}</small></span><span className={item.indexable ? "index-status on" : "index-status"}>{item.indexable ? "INDEX" : "NOINDEX"}</span></button>)}</div></section>{page ? <section className="admin-panel admin-page-editor"><div className="admin-panel-head"><div><span className="eyebrow">PAGE SETTINGS</span><h2>Edit {page.name}</h2></div><span className={`status ${page.status === "Published" ? "status-published" : "status-draft"}`}>{page.status}</span></div><label>Page name<input value={page.name} onChange={(event) => onEdit("name", event.target.value)}/></label><label>URL slug<div className="slug-field"><span>/</span><input value={page.slug} onChange={(event) => onEdit("slug", slugify(event.target.value))}/></div></label><div className="admin-field-note">Canonical preview: <code>{page.slug ? `/${page.slug}` : "/"}</code></div><label>Search title<input value={page.seoTitle} maxLength={70} onChange={(event) => onEdit("seoTitle", event.target.value)}/><small>{page.seoTitle.length}/70 characters</small></label><label>Search description<textarea rows={3} value={page.seoDescription} maxLength={160} onChange={(event) => onEdit("seoDescription", event.target.value)}/><small>{page.seoDescription.length}/160 characters</small></label><label className="admin-check-row"><span><b>Allow search indexing</b><small>When disabled, this page is marked noindex in the demo.</small></span><input type="checkbox" checked={page.indexable} onChange={(event) => onEdit("indexable", event.target.checked)}/></label><div className="admin-editor-actions"><label>Status<select value={page.status} onChange={(event) => onStatus(event.target.value as PublishState)}>{publishStates.map((status) => <option key={status}>{status}</option>)}</select></label><button className="button button-primary" onClick={() => onStatus("Draft")}>Save page draft</button></div></section> : <section className="admin-panel admin-empty-state">No pages match this search.</section>}</div>;
}

function LayoutView({ blocks, move, update, remove, onCreate, onSave, onPublish, school }: { blocks: LayoutBlock[]; move: (index: number, direction: -1 | 1) => void; update: (id: string, field: keyof LayoutBlock, value: string | boolean) => void; remove: (id: string) => void; onCreate: () => void; onSave: () => void; onPublish: () => void; school: SchoolConfig }) {
  return <div className="admin-layout-workbench"><section className="admin-panel admin-layout-editor"><div className="admin-panel-head"><div><span className="eyebrow">STRUCTURED PAGE BUILDER</span><h2>Homepage sections</h2></div><button className="button button-outline-dark" onClick={onCreate}>+ Add section</button></div><p className="admin-help">Reorder sections, change their headings, or hide them from the published layout.</p><div className="layout-block-list">{blocks.map((block, index) => <article className={`layout-block ${block.enabled ? "" : "disabled"}`} key={block.id}><div className="layout-order"><button aria-label={`Move ${block.label} up`} disabled={index === 0} onClick={() => move(index, -1)}><AdminIcon name="chevron-up"/></button><span>{String(index + 1).padStart(2, "0")}</span><button aria-label={`Move ${block.label} down`} disabled={index === blocks.length - 1} onClick={() => move(index, 1)}><AdminIcon name="chevron-down"/></button></div><div className="layout-block-fields"><label>Section name<input value={block.label} onChange={(event) => update(block.id, "label", event.target.value)}/></label><label>Public heading<input value={block.heading} onChange={(event) => update(block.id, "heading", event.target.value)}/></label></div><label className="layout-enabled"><input type="checkbox" checked={block.enabled} onChange={(event) => update(block.id, "enabled", event.target.checked)}/><span>{block.enabled ? "Visible" : "Hidden"}</span></label><button className="admin-icon-button danger" aria-label={`Remove ${block.label}`} onClick={() => remove(block.id)}><AdminIcon name="x"/></button></article>)}</div><div className="admin-editor-actions"><button className="button button-outline-dark" onClick={onSave}>Save layout draft</button><button className="button button-primary" onClick={onPublish}>Publish demo</button></div></section><section className="admin-panel admin-layout-preview"><div className="admin-panel-head"><div><span className="eyebrow">LIVE PREVIEW</span><h2>{school.shortName}</h2></div><span className="admin-demo-pill">DESKTOP</span></div><div className="layout-preview-site" style={{ "--school-primary": school.theme.primaryColor, "--school-secondary": school.theme.secondaryColor } as CSSProperties}><div className="layout-preview-nav"><b>{school.shortName.toUpperCase()}</b><span>SPORTS / SCHEDULE / NEWS</span><i>WATCH</i></div><div className="layout-preview-hero"><span>{school.city.toUpperCase()} | ATHLETICS</span><h2>{school.mascot}<br/>COUNTRY.</h2><button>VIEW SCHEDULE</button></div><div className="layout-preview-body">{blocks.filter((block) => block.enabled).map((block) => <div key={block.id}><small>{block.label.toUpperCase()}</small><strong>{block.heading}</strong></div>)}</div></div></section></div>;
}

function NavigationView({ items, move, update, onCreate, onSave }: { items: ManagedNavigationItem[]; move: (index: number, direction: -1 | 1) => void; update: (id: string, field: keyof ManagedNavigationItem, value: string | boolean) => void; onCreate: () => void; onSave: () => void }) {
  return <section className="admin-panel admin-navigation-editor"><div className="admin-panel-head"><div><span className="eyebrow">MENU INDEX</span><h2>Header navigation</h2></div><button className="button button-outline-dark" onClick={onCreate}>+ Add link</button></div><p className="admin-help">The order here controls the tenant&apos;s primary navigation. Use a relative path such as <code>schedule</code> or an approved external URL.</p><div className="admin-nav-items">{items.map((item, index) => <article key={item.id}><div className="admin-nav-order"><button aria-label={`Move ${item.label} up`} disabled={index === 0} onClick={() => move(index, -1)}><AdminIcon name="chevron-up"/></button><b>{String(index + 1).padStart(2, "0")}</b><button aria-label={`Move ${item.label} down`} disabled={index === items.length - 1} onClick={() => move(index, 1)}><AdminIcon name="chevron-down"/></button></div><label>Label<input value={item.label} onChange={(event) => update(item.id, "label", event.target.value)}/></label><label>Destination<input value={item.href} onChange={(event) => update(item.id, "href", event.target.value)}/></label><label className="admin-check-row"><span>Enabled</span><input type="checkbox" checked={item.enabled} onChange={(event) => update(item.id, "enabled", event.target.checked)}/></label></article>)}</div><button className="button button-primary" onClick={onSave}>Save navigation draft</button></section>;
}

function ContentView({ kind, setKind, items, search, setSearch, active, setContentId, edit, remove, onCreate }: { kind: ContentKind; setKind: (kind: ContentKind) => void; items: ManagedContent[]; search: string; setSearch: (value: string) => void; active?: ManagedContent; setContentId: (id: string) => void; edit: (field: keyof ManagedContent, value: string) => void; remove: (id: string) => void; onCreate: () => void }) {
  return <div className="admin-content-workbench"><section className="admin-panel admin-content-list"><div className="admin-panel-head"><div><span className="eyebrow">CONTENT LIBRARY</span><h2>Manage content</h2></div><button className="button button-primary" onClick={onCreate}>+ Create item</button></div><div className="content-kind-tabs" role="tablist" aria-label="Content type">{contentKinds.map((value) => <button key={value} role="tab" aria-selected={value === kind} onClick={() => setKind(value)}>{value}</button>)}</div><label className="searchbox"><span className="search-symbol" aria-hidden="true"/><input aria-label={`Search ${kind}`} placeholder={`Search ${kind.toLowerCase()}...`} value={search} onChange={(event) => setSearch(event.target.value)}/></label><div className="content-row-list">{items.map((item) => <button key={item.id} className={active?.id === item.id ? "selected" : ""} onClick={() => setContentId(item.id)}><span><b>{item.title}</b><small>{item.updatedAt}</small></span><span className={`status ${item.status === "Published" ? "status-published" : "status-draft"}`}>{item.status}</span></button>)}{!items.length && <div className="admin-empty-state">No {kind.toLowerCase()} entries yet. Create one to begin.</div>}</div></section>{active ? <section className="admin-panel admin-content-editor"><div className="admin-panel-head"><div><span className="eyebrow">{active.kind.toUpperCase()} EDITOR</span><h2>Edit content</h2></div><button className="admin-icon-button danger" aria-label="Delete content" onClick={() => remove(active.id)}><AdminIcon name="x"/></button></div><label>Title<input value={active.title} onChange={(event) => edit("title", event.target.value)}/></label><label>URL slug<div className="slug-field"><span>/</span><input value={active.slug} onChange={(event) => edit("slug", slugify(event.target.value))}/></div></label><label>Summary<textarea rows={3} value={active.summary} onChange={(event) => edit("summary", event.target.value)}/></label><label>Page content<textarea className="content-body-field" rows={8} value={active.body} onChange={(event) => edit("body", event.target.value)}/></label><div className="admin-editor-actions"><label>Publishing status<select value={active.status} onChange={(event) => edit("status", event.target.value)}>{publishStates.map((status) => <option key={status}>{status}</option>)}</select></label><button className="button button-primary" onClick={() => edit("status", "Draft")}>Save draft</button></div></section> : <section className="admin-panel admin-empty-state">Select an item to edit, or create a new {kind.toLowerCase()} entry.</section>}</div>;
}

function ThemeView({ school, onColor, onSave, onPublish, status }: { school: SchoolConfig; onColor: (key: "primaryColor" | "secondaryColor" | "accentColor", value: string) => void; onSave: () => void; onPublish: () => void; status?: PublishState }) {
  return <div className="admin-theme-layout"><section className="admin-panel admin-theme-controls"><div className="admin-panel-head"><div><span className="eyebrow">TENANT BRAND SYSTEM</span><h2>Theme editor</h2></div>{status && <span className="status status-published">{status}</span>}</div><label>Primary color<input aria-label="Primary color" type="color" value={school.theme.primaryColor} onChange={(event) => onColor("primaryColor", event.target.value)}/><code>{school.theme.primaryColor}</code></label><label>Secondary color<input aria-label="Secondary color" type="color" value={school.theme.secondaryColor} onChange={(event) => onColor("secondaryColor", event.target.value)}/><code>{school.theme.secondaryColor}</code></label><label>Accent color<input aria-label="Accent color" type="color" value={school.theme.accentColor} onChange={(event) => onColor("accentColor", event.target.value)}/><code>{school.theme.accentColor}</code></label><div className="admin-editor-actions"><button className="button button-outline-dark" onClick={onSave}>Save theme draft</button><button className="button button-primary" onClick={onPublish}>Publish demo</button></div><p className="admin-help">Colors update immediately and sync to {school.shortName}&apos;s public website in this browser.</p></section><section className="admin-panel admin-brand-preview"><span className="eyebrow">LIVE BRAND PREVIEW</span><div className="brand-preview-card" style={{ "--school-primary": school.theme.primaryColor, "--school-secondary": school.theme.secondaryColor, "--school-accent": school.theme.accentColor } as CSSProperties}><span className="brand-preview-mark">{school.mascot.slice(0, 1)}</span><p>{school.city}, {school.state} | ATHLETICS</p><h2>{school.shortName}<br/><em>{school.mascot}</em></h2><button>VIEW SCHEDULE <AdminIcon name="external"/></button></div></section></div>;
}

function SettingsView({ school, onChange, onSave }: { school: SchoolConfig; onChange: (updater: (school: SchoolConfig) => SchoolConfig) => void; onSave: () => void }) {
  return <section className="admin-panel admin-settings-editor"><div className="admin-panel-head"><div><span className="eyebrow">TENANT CONFIGURATION</span><h2>Site settings</h2></div></div><label>School name<input value={school.name} onChange={(event) => onChange((current) => ({ ...current, name: event.target.value, shortName: event.target.value.replace(/ High School$/, "") }))}/></label><label>Custom domain<input value={school.domain} onChange={(event) => onChange((current) => ({ ...current, domain: event.target.value }))}/></label><label>City<input value={school.city} onChange={(event) => onChange((current) => ({ ...current, city: event.target.value }))}/></label><label>State<select value={school.state} onChange={(event) => onChange((current) => ({ ...current, state: event.target.value }))}><option>North Carolina</option><option>Maryland</option><option>South Carolina</option><option>Virginia</option></select></label><label>Timezone<select value={school.timezone} onChange={(event) => onChange((current) => ({ ...current, timezone: event.target.value }))}><option>America/New_York</option><option>America/Chicago</option><option>America/Denver</option><option>America/Los_Angeles</option></select></label><button className="button button-primary" onClick={onSave}>Save site settings</button></section>;
}

function CreateSchoolDialog({ defaultDistrictId, onClose, onSubmit }: { defaultDistrictId: string; onClose: () => void; onSubmit: (event: FormEvent<HTMLFormElement>) => void }) {
  return <Dialog title="Add a school tenant" eyebrow="TENANT SETUP" onClose={onClose}><form onSubmit={onSubmit}><label>School name<input name="name" required placeholder="Example High School"/></label><div className="admin-form-row"><label>Mascot<input name="mascot" required placeholder="Eagles"/></label><label>City<input name="city" required placeholder="Concord"/></label></div><div className="admin-form-row"><label>District<select name="districtId" defaultValue={defaultDistrictId}>{districts.map((district) => <option key={district.id} value={district.id}>{district.name}</option>)}</select></label><label>State<select name="state"><option>North Carolina</option><option>Maryland</option></select></label></div><div className="admin-form-row admin-form-colors"><label>Primary<input name="primaryColor" type="color" defaultValue="#a71930"/></label><label>Secondary<input name="secondaryColor" type="color" defaultValue="#151515"/></label><label>Accent<input name="accentColor" type="color" defaultValue="#d2d2d2"/></label></div><p>New tenant, navigation, page index, and home layout records are saved locally.</p><DialogActions onClose={onClose} submit="Create tenant"/></form></Dialog>;
}

function CreatePageDialog({ onClose, onSubmit }: { onClose: () => void; onSubmit: (event: FormEvent<HTMLFormElement>) => void }) {
  return <Dialog title="Create a page" eyebrow="PAGE INDEX" onClose={onClose}><form onSubmit={onSubmit}><label>Page name<input name="name" required placeholder="Athletics resources"/></label><label>URL slug<input name="slug" placeholder="resources"/></label><label>Search title<input name="seoTitle" placeholder="Page title shown in search"/></label><label>Search description<textarea name="seoDescription" rows={3} maxLength={160} placeholder="Describe this page in search results"/></label><label className="admin-check-row"><span>Allow search engines to index this page</span><input name="indexable" type="checkbox" defaultChecked/></label><p>New pages are created as drafts and appear in this tenant&apos;s page index.</p><DialogActions onClose={onClose} submit="Create draft page"/></form></Dialog>;
}

function CreateSectionDialog({ onClose, onSubmit }: { onClose: () => void; onSubmit: (event: FormEvent<HTMLFormElement>) => void }) {
  return <Dialog title="Add a homepage section" eyebrow="PAGE LAYOUT" onClose={onClose}><form onSubmit={onSubmit}><label>Section name<input name="label" required placeholder="Photo gallery"/></label><p>Sections use reusable page blocks. Content and layout values save in this browser.</p><DialogActions onClose={onClose} submit="Add section"/></form></Dialog>;
}

function CreateNavigationDialog({ onClose, onSubmit }: { onClose: () => void; onSubmit: (event: FormEvent<HTMLFormElement>) => void }) {
  return <Dialog title="Add navigation link" eyebrow="MENU INDEX" onClose={onClose}><form onSubmit={onSubmit}><label>Menu label<input name="label" required placeholder="Athletics resources"/></label><label>Destination<input name="href" required placeholder="resources or https://example.org"/></label><p>Internal destinations use a relative path. External links should include https://.</p><DialogActions onClose={onClose} submit="Add menu item"/></form></Dialog>;
}

function CreateContentDialog({ defaultKind, onClose, onSubmit }: { defaultKind: ContentKind; onClose: () => void; onSubmit: (event: FormEvent<HTMLFormElement>) => void }) {
  return <Dialog title="Create content" eyebrow="CONTENT LIBRARY" onClose={onClose}><form onSubmit={onSubmit}><label>Content type<select name="kind" defaultValue={defaultKind}>{contentKinds.map((kind) => <option key={kind}>{kind}</option>)}</select></label><label>Title<input name="title" required placeholder="Add an athletics update"/></label><label>Summary<textarea name="summary" rows={2} placeholder="Short preview copy"/></label><label>Content<textarea name="body" rows={5} placeholder="Write the full content here"/></label><label>Publishing status<select name="status"><option>Draft</option><option>Published</option><option>Scheduled</option><option>Archived</option></select></label><p>Changes remain in local browser storage for this demo.</p><DialogActions onClose={onClose} submit="Create content"/></form></Dialog>;
}

function Dialog({ title, eyebrow, onClose, children }: { title: string; eyebrow: string; onClose: () => void; children: React.ReactNode }) {
  return <div className="admin-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}><section className="admin-modal" role="dialog" aria-modal="true" aria-labelledby="admin-dialog-title"><div className="admin-modal-head"><div><span className="eyebrow">{eyebrow}</span><h2 id="admin-dialog-title">{title}</h2></div><button aria-label="Close dialog" onClick={onClose}><AdminIcon name="x"/></button></div>{children}</section></div>;
}

function DialogActions({ onClose, submit }: { onClose: () => void; submit: string }) {
  return <div className="admin-modal-actions"><button type="button" className="button button-outline-dark" onClick={onClose}>Cancel</button><button className="button button-primary">{submit}</button></div>;
}
