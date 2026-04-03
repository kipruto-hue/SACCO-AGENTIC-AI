"use client";
import { Sidebar, MobileNav } from "@/components/layout/Sidebar";
import { QueryProvider } from "@/lib/query-provider";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <QueryProvider>
      <div className="min-h-screen bg-[#F8F7F2]">
        <Sidebar />
        <MobileNav />
        <main className="md:ml-[240px] pb-20 md:pb-6">
          {children}
        </main>
      </div>
    </QueryProvider>
  );
}
