import React from "react";
import Link from "next/link";
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/helpers/components/ui/sidebar";
import { Home, UserRoundPlus, Car, BellPlus, History, MapPin } from "lucide-react";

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
    url: "/admin/novelties/new",
    icon: BellPlus,
  },
  {
    title: "Añadir nueva población",
    url: "/admin/populations/new",
    icon: MapPin,
  },
  {
    title: "Historial de sesiones",
    url: "/admin/sessions",
    icon: History,
  },
]
 
export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menú de opciones</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}
