import { redirect } from "next/navigation";
import Link from "next/link";
import Sidebar from "@/components/sidebar/sidebar";
import { requireUser } from "@/lib/auth";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser().catch((error: unknown) => {
    if (error instanceof Error && error.message === "Unauthorized") redirect("/login");
    throw error;
  });

  return (
    <>

      <header className="fittrack-header justify-between gap-3 md:ml-56 md:justify-end">
        <Sidebar />
        <Link href="/profile" className="truncate font-medium hover:underline">{user.firstName} {user.lastName}</Link>
      </header>
      <main className="min-h-screen px-4 py-6 md:ml-56 md:px-8">
        {children}
      </main>
    </>
  );
}
