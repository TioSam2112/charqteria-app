import type React from "react"
import { SidebarProvider, SidebarTrigger } from "@/components/helpers/components/ui/sidebar"
import { AppSidebar } from "./_components/AppSidebar"
import { Menu } from 'lucide-react'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-black">
      <SidebarProvider>
        <AppSidebar />
        <div className="flex-1 min-w-0">
          <div className="admin-layout-header">
            <div className="flex items-center justify-between">
              <SidebarTrigger className="admin-layout-trigger text-yellow-500 hover:text-yellow-400 hover:bg-white/10 rounded-lg p-2 transition-all duration-300 flex items-center gap-2">
                <Menu className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500" />
                <span className="text-xs sm:text-sm font-medium">Menú</span>
              </SidebarTrigger>
            </div>
          </div>
          <main className="admin-layout-main">
            {children}
          </main>
        </div>
      </SidebarProvider>
    </div>
  )
}