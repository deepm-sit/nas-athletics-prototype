"use client";

import type { NewsArticle, SchoolConfig, SportEvent } from "@/lib/data";
import { useActiveTheme } from "@/components/theme-customizer";
import {
  SchoolSportsBroadcastTemplate,
  SchoolStadiumThunderTemplate,
  SchoolStreetLeagueTemplate,
  SchoolVarsityHeritageTemplate,
  SchoolVelocityTemplate,
} from "@/components/school-templates-a";
import {
  SchoolAthleticEditorialTemplate,
  SchoolChampionshipCultureTemplate,
  SchoolMascotNationTemplate,
  SchoolNeonArenaTemplate,
  SchoolProAthleticsTemplate,
} from "@/components/school-templates-b";

export function SchoolTemplateRenderer({
  school,
  districtName,
  events,
  news,
}: {
  school: SchoolConfig;
  districtName: string;
  events: SportEvent[];
  news: NewsArticle[];
}) {
  const { themeId } = useActiveTheme("school");
  const props = { school, districtName, events, news };

  switch (themeId) {
    case "street-league":
      return <SchoolStreetLeagueTemplate {...props} />;
    case "sports-broadcast":
      return <SchoolSportsBroadcastTemplate {...props} />;
    case "varsity-heritage":
      return <SchoolVarsityHeritageTemplate {...props} />;
    case "velocity":
      return <SchoolVelocityTemplate {...props} />;
    case "mascot-nation":
      return <SchoolMascotNationTemplate {...props} />;
    case "athletic-editorial":
      return <SchoolAthleticEditorialTemplate {...props} />;
    case "neon-arena":
      return <SchoolNeonArenaTemplate {...props} />;
    case "championship-culture":
      return <SchoolChampionshipCultureTemplate {...props} />;
    case "pro-athletics":
      return <SchoolProAthleticsTemplate {...props} />;
    case "stadium-thunder":
    default:
      return <SchoolStadiumThunderTemplate {...props} />;
  }
}
