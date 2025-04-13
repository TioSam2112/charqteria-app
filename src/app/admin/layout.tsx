import React from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/helpers/components/ui/sidebar";
import { AppSidebar } from "./_components/AppSidebar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
        <AppSidebar />
        <SidebarTrigger />
        <main className="flex-1 p-4">
          {children}
        </main>
    </SidebarProvider>
  );
}