"use client";

import type { District, SchoolConfig } from "@/lib/data";
import { useActiveTheme } from "@/components/theme-customizer";
import {
  DistrictSportsBroadcastTemplate,
  DistrictStadiumThunderTemplate,
  DistrictStreetLeagueTemplate,
  DistrictVarsityHeritageTemplate,
  DistrictVelocityTemplate,
} from "@/components/district-templates-a";
import {
  DistrictAthleticEditorialTemplate,
  DistrictChampionshipCultureTemplate,
  DistrictMascotNationTemplate,
  DistrictNeonArenaTemplate,
  DistrictProAthleticsTemplate,
} from "@/components/district-templates-b";

export function DistrictTemplateRenderer({
  district,
  schools,
}: {
  district: District;
  schools: SchoolConfig[];
}) {
  const { themeId } = useActiveTheme("district");
  const initials = district.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 3)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  const props = { district, schools, initials };

  switch (themeId) {
    case "street-league":
      return <DistrictStreetLeagueTemplate {...props} />;
    case "sports-broadcast":
      return <DistrictSportsBroadcastTemplate {...props} />;
    case "varsity-heritage":
      return <DistrictVarsityHeritageTemplate {...props} />;
    case "velocity":
      return <DistrictVelocityTemplate {...props} />;
    case "mascot-nation":
      return <DistrictMascotNationTemplate {...props} />;
    case "athletic-editorial":
      return <DistrictAthleticEditorialTemplate {...props} />;
    case "neon-arena":
      return <DistrictNeonArenaTemplate {...props} />;
    case "championship-culture":
      return <DistrictChampionshipCultureTemplate {...props} />;
    case "pro-athletics":
      return <DistrictProAthleticsTemplate {...props} />;
    case "stadium-thunder":
    default:
      return <DistrictStadiumThunderTemplate {...props} />;
  }
}
