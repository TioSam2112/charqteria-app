"use client"

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
} from "@/components/helpers/components/ui/sidebar";
import { Home, UserRoundPlus, Car, BellPlus, History, MapPin, LogOut, BarChart } from 'lucide-react';
import { auth } from "@/config/firebase.config";
import { signOut } from "firebase/auth";
import charqteriaLogo from "../../../../assets/logo-charqteria-blanco.png";

const items = [
  {
    title: "Inicio",
    shortTitle: "Inicio",
    url: "/admin",
    icon: Home,
  },
  {
    title: "Añadir nuevo usuario",
    shortTitle: "Usuarios",
    url: "/admin/users",
    icon: UserRoundPlus,
  },
  {
    title: "Añadir un vehículo",
    shortTitle: "Vehículos",
    url: "/admin/vehicles",
    icon: Car,
  },
  {
    title: "Añadir tipo de novedad",
    shortTitle: "Novedades",
    url: "/admin/novelties",
    icon: BellPlus,
  },
  {
    title: "Añadir nueva población",
    shortTitle: "Poblaciones",
    url: "/admin/populations",
    icon: MapPin,
  },
  {
    title: "Historial de sesiones",
    shortTitle: "Historial",
    url: "/admin/history-sessions",
    icon: History,
  },
  {
    title: "Rendimiento de usuarios",
    shortTitle: "Rendimiento",
    url: "/admin/performance",
    icon: BarChart,
  },
]

export function AppSidebar() {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push("/");
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  return (
    <Sidebar className="responsive-sidebar !bg-black/90 backdrop-blur-xl border-r border-white/10">
      <SidebarHeader className="sidebar-header border-b border-white/10">
        <div className="flex items-center gap-2 sm:gap-3">
          <Image
            src={charqteriaLogo || "/placeholder.svg"}
            alt="Charqteria Logo"
            className="sidebar-logo w-8 h-8 sm:w-10 sm:h-10 object-contain"
          />
          <div className="min-w-0 flex-1">
            <h2 className="text-white font-bold text-base sm:text-lg truncate">CHARQTERÍA</h2>
            <p className="text-yellow-500 text-xs sm:text-sm">Panel Admin</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent className="px-2 sm:px-4">
        <SidebarGroup>
          <SidebarGroupLabel className="text-yellow-400 font-semibold text-xs sm:text-sm px-2">
            Menú de opciones
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    className="text-neutral-300 hover:text-white hover:bg-yellow-500/10 rounded-lg transition-all duration-300 group px-3 py-2 text-sm sm:text-base"
                  >
                    <Link href={item.url} className="flex items-center gap-2 sm:gap-3 min-w-0">
                      <item.icon className="w-4 h-4 sm:w-5 sm:h-5 group-hover:text-yellow-500 transition-colors duration-300 flex-shrink-0" />
                      <span className="sidebar-menu-text truncate">
                        <span className="hidden sm:inline">{item.title}</span>
                        <span className="sm:hidden">{item.shortTitle}</span>
                      </span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        
        {/* Sección de cerrar sesión */}
        <SidebarGroup className="mt-auto">
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  onClick={handleLogout}
                  className="text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-all duration-300 group px-3 py-2 text-sm sm:text-base cursor-pointer"
                >
                  <LogOut className="w-4 h-4 sm:w-5 sm:h-5 group-hover:text-red-300 transition-colors duration-300 flex-shrink-0" />
                  <span className="sidebar-menu-text truncate">
                    <span className="hidden sm:inline">Cerrar sesión</span>
                    <span className="sm:hidden">Salir</span>
                  </span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}