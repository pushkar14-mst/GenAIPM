"use client";

import { Sidebar } from "./sidebar";
import { Header } from "./header";
import { useSidebar } from "./sidebar-context";
import { cn } from "@/lib/utils";

interface MainLayoutProps {
  children: React.ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const { collapsed } = useSidebar();

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div
        className={cn(
          "transition-all duration-300 ease-in-out",
          collapsed ? "lg:pl-16" : "lg:pl-64"
        )}
      >
        <Header />
        <main className="flex-1">
          <div className="mx-1 px-4 py-6 lg:px-6">{children}</div>
        </main>
      </div>
    </div>
  );
}
