import type React from "react"
import { SidebarProvider, SidebarTrigger } from "@/components/helpers/components/ui/sidebar"
import { AppSidebar } from "./_components/AppSidebar"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-black">
      <SidebarProvider>
        <AppSidebar />
        <div className="flex-1">
          <div className="sticky top-0 z-40 bg-black/50 backdrop-blur-xl border-b border-white/10 p-4">
            <SidebarTrigger className="text-yellow-500 hover:text-yellow-400 hover:bg-white/10 rounded-lg p-2 transition-all duration-300" />
          </div>
          <main className="p-6">{children}</main>
        </div>
      </SidebarProvider>
    </div>
  )
}
