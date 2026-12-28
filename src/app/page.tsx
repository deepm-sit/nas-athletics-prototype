import type { Metadata } from "next";
import { WestDavidsonPage } from "@/components/west-davidson/west-davidson-page";

export const metadata: Metadata = {
  title: "West Davidson Dragons Athletics",
  description:
    "Official home of West Davidson High School Dragons Athletics — schedules, live streams, tickets, standings, stats, news, and photo galleries.",
};

export default function Home() {
  return <WestDavidsonPage />;
}
