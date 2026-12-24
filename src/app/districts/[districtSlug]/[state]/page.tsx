import Link from "next/link";
import { notFound } from "next/navigation";
import { SchoolDirectory } from "@/components/interactive";
import { districts, districtHref, schools } from "@/lib/data";

export const instant = false;

export default async function DistrictPage({
  params,
}: {
  params: Promise<{ districtSlug: string; state: string }>;
}) {
  const { districtSlug, state } = await params;
  const district = districts.find((item) => item.slug === districtSlug);
  if (!district || districtHref(district).split("/").at(-1) !== state) notFound();
  if (district.id !== "dist-cabarrus") notFound();

  const members = schools.filter((item) => item.districtId === district.id);
  const highSchools = members.filter((item) => item.gradeBand === "high").length;
  const middleSchools = members.filter((item) => item.gradeBand === "middle").length;

  return <main id="main-content" className="directory-page district-landing-page">
    <div className="container">
      <div className="breadcrumb"><span>NAS Athletics</span><span>/</span><span>{district.name}</span></div>
      <section className="district-hero">
        <div className="district-seal district-seal-large">CCS</div>
        <div className="district-hero-copy">
          <p className="eyebrow">District athletics zone · North Carolina</p>
          <h1>{district.name}</h1>
          <p>
            {district.city}, {district.state}{" "}
            <span className="dot-separator">·</span> Connected by school spirit.
          </p>
        </div>
        <div className="district-hero-cta">
          <Link
            className="button button-gold"
            href={`${districtHref(district)}/website`}
          >
            Visit website <span>↗</span>
          </Link>
        </div>
      </section>
      <div className="district-stat-row">
        <div><strong>{members.length}</strong><span>School websites</span></div>
        <div><strong>{highSchools}</strong><span>High schools</span></div>
        <div><strong>{middleSchools}</strong><span>Middle schools</span></div>
        <div><strong>{district.athletes.toLocaleString()}</strong><span>Athletes <small>sample data</small></span></div>
      </div>
      <div className="section-heading school-dir-heading"><div><p className="eyebrow">Explore the network</p><h2>Find your<br /><span>home team.</span></h2></div><p>Choose a school to open its athletics website, schedules, stories and media.</p></div>
      <SchoolDirectory schools={members} />
    </div>
  </main>;
}
