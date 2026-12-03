import { cookies } from "next/headers";
import { Settings } from "@/components/settings";

export default async function SettingsPage() {
  const theme = (await cookies()).get("fittrack-theme")?.value;
  return <Settings initialTheme={theme === "light" ? "light" : "dark"} />;
}
