import Sidebar from "@/components/sidebar/sidebar";
import Navbar from "@/components/navbar/navbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Sidebar />
      <Navbar />

      <main className="ml-56 pt-[73px] min-h-screen p-6">
        {children}
      </main>
    </>
  );
}