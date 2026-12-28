import { redirect } from "next/navigation";
import { schools } from "@/lib/data";

export default function Home() {
  const defaultSlug = schools[0]?.slug ?? "west-cabarrus";
  redirect(`/schools/${defaultSlug}`);
}
