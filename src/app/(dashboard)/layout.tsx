import { redirect } from "next/navigation";
import Link from "next/link";
import Sidebar from "@/components/sidebar/sidebar";
import { requireUser } from "@/lib/auth";
import AccountMenu from "@/components/sidebar/account-menu";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser().catch((error: unknown) => {
    if (error instanceof Error && error.message === "Unauthorized") redirect("/login");
    throw error;
  });

  return (
    <>

      <header className="fittrack-header justify-between gap-3 md:ml-56 md:justify-end">
        <Sidebar />
        <AccountMenu name={[user.firstName, user.lastName].filter(Boolean).join(" ") || user.email} />
      </header>
      <main className="min-h-screen px-4 py-6 md:ml-56 md:px-8">
        {children}
      </main>
    </>
  );
}
