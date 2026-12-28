import {
  articles,
  districts,
  getEventsBySchool,
  getSchoolBySlug,
} from "@/lib/data";
import { SchoolTemplateRenderer } from "@/components/school-templates";

export const instant = false;

export const metadata = {
  title: "Jay M. Robinson Bulldogs Athletics | NAS Athletics",
  description: "Jay M. Robinson High School athletics schedules, scores, teams, live streaming and news.",
};

export default async function SchoolPage() {
  const school = await getSchoolBySlug("jay-m-robinson");
  if (!school) return null;
  const districtName =
    districts.find((d) => d.id === school.districtId)?.name ?? "District Athletics";
  const events = await getEventsBySchool(school.id);
  const news = articles.filter((a) => a.schoolId === school.id);

  return (
    <SchoolTemplateRenderer
      school={school}
      districtName={districtName}
      events={events}
      news={news}
    />
  );
}
