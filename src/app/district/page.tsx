import { districts, schools } from "@/lib/data";
import { ThemeCustomizer } from "@/components/theme-customizer";
import { DistrictTemplateRenderer } from "@/components/district-templates";

export const instant = false;

export const metadata = {
  title: "Cabarrus County Schools | NAS Athletics",
  description: "Cabarrus County Schools district website with live template and color customization.",
};

export default async function DistrictPage() {
  const district =
    districts.find((item) => item.slug === "cabarrus-county-schools") ?? districts[0];
  const members = schools.filter((item) => item.districtId === district.id);

  return (
    <div className="theme-root">
      <ThemeCustomizer scope="district" />
      <DistrictTemplateRenderer district={district} schools={members} />
    </div>
  );
}
