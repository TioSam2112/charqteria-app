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
import { Home, UserRoundPlus, Car, BellPlus, History, MapPin, LogOut, BarChart } from "lucide-react";
import { auth } from "@/config/firebase.config";
import { signOut } from "firebase/auth";
import charqteriaLogo from "../../../../assets/logo-charqteria-blanco.png";

const items = [
  {
    title: "Inicio",
    url: "/admin",
    icon: Home,
  },
  {
    title: "Añadir nuevo usuario",
    url: "/admin/users",
    icon: UserRoundPlus,
  },
  {
    title: "Añadir un vehículo",
    url: "/admin/vehicles",
    icon: Car,
  },
  {
    title: "Añadir tipo de novedad",
    url: "/admin/novelties",
    icon: BellPlus,
  },
  {
    title: "Añadir nueva población",
    url: "/admin/populations",
    icon: MapPin,
  },
  {
    title: "Historial de sesiones",
    url: "/admin/history-sessions",
    icon: History,
  },
  {
    title: "Rendimiento de usuarios",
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
    <Sidebar className="!bg-black/90 backdrop-blur-xl border-r border-white/10">
      <SidebarHeader className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <Image
            src={charqteriaLogo}
            alt="Charqteria Logo"
            className="w-10 h-10 object-contain"
          />
          <div>
            <h2 className="text-white font-bold text-lg">CHARQTERÍA</h2>
            <p className="text-yellow-500 text-sm">Panel Admin</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-yellow-400 font-semibold">Menú de opciones</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    className="text-neutral-300 hover:text-white hover:bg-yellow-500/10 rounded-lg transition-all duration-300 group"
                  >
                    <Link href={item.url}>
                      <item.icon className="group-hover:text-yellow-500 transition-colors duration-300" />
                      <span>{item.title}</span>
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
                  className="text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-all duration-300 group"
                >
                  <LogOut className="group-hover:text-red-300 transition-colors duration-300" />
                  <span>Cerrar sesión</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}
