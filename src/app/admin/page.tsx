"use client"

import React, { useEffect, useMemo, useState } from "react"
import { Users, Car, MapPin, TrendingUp, Plus, BarChart3 } from 'lucide-react'
import useFetchingVehicles from "@/hooks/useFetchingVehicles"
import useFetchingPopulations from "@/hooks/useFetchingPopulations"
import useFetchingSessions from "@/hooks/useFetchingSessions"
import useFetchingUsers from "@/hooks/useFetchingUsers"
import Link from "next/link"

function formatTimeFromNow(date: Date | null): string {
  if (!date) return ""
  const diffMs = Date.now() - date.getTime()
  const minutes = Math.floor(diffMs / (1000 * 60))
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)
  if (minutes < 1) return "Hace unos segundos"
  if (minutes < 60) return `Hace ${minutes} min`
  if (hours < 24) return `Hace ${hours} h`
  return `Hace ${days} d`
}

export default function AdminPage() {
  const { users, error: usersError } = useFetchingUsers()
  const { vehicles, error: vehiclesError } = useFetchingVehicles()
  const { populations, error: populationsError } = useFetchingPopulations()
  const { sessions, error: sessionsError } = useFetchingSessions()

  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)

  useEffect(() => {
    // Consideramos la página "actualizada" cuando cualquiera de las colecciones cambia
    setLastUpdated(new Date())
  }, [users.length, vehicles.length, populations.length, sessions.length])

  const usersCount = users.length

  const vehiclesCount = vehicles.length
  const vehiclesInMaintenance = useMemo(
    () => vehicles.filter((v) => v.status === "maintenance").length,
    [vehicles]
  )

  const populationsCount = populations.length

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const newUsersToday = useMemo(() => {
    // Solo cuenta si el documento tiene createdAt interpretable como Date/Timestamp
    return users.reduce((acc, u) => {
      const anyUser: any = u as any
      const created = anyUser?.createdAt?.toDate ? anyUser.createdAt.toDate() : anyUser?.createdAt
      const createdDate = created instanceof Date ? created : null
      if (!createdDate) return acc
      const createdDay = new Date(createdDate)
      createdDay.setHours(0, 0, 0, 0)
      return createdDay.getTime() === today.getTime() ? acc + 1 : acc
    }, 0)
  }, [users])

  const sessionsCompletedToday = useMemo(() => {
    return sessions.filter((s) => {
      const createdDay = new Date(s.createdAt)
      createdDay.setHours(0, 0, 0, 0)
      return s.status === "completed" && createdDay.getTime() === today.getTime()
    }).length
  }, [sessions])

  const vehiclesOnRoute = useMemo(() => {
    const activeSessions = sessions.filter((s) => s.status === "active")
    const uniqueVehicles = new Set(activeSessions.map((s) => s.vehicleName).filter(Boolean))
    return uniqueVehicles.size
  }, [sessions])

  const dbIsActive = !usersError && !vehiclesError && !populationsError && !sessionsError

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-black">
      <div className="responsive-container">
        <div className="dashboard-container">
          <div className="text-center dashboard-section-spacing">
            <h1 className="dashboard-title">
              Panel de Administración
            </h1>
            <p className="dashboard-subtitle">
              Bienvenido al sistema de gestión de <span className="text-yellow-500 font-semibold">CHARQTERÍA</span>
            </p>
          </div>

          <div className="dashboard-stats-grid dashboard-section-spacing">
            {/* Tarjetas de estadísticas */}
            <div className="dashboard-card">
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <div className="flex items-center gap-2 sm:gap-3">
                  <Users className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-500" />
                  <h3 className="text-yellow-400 font-semibold text-sm sm:text-base">Usuarios Activos</h3>
                </div>
                <div className="w-2 h-2 sm:w-3 sm:h-3 bg-yellow-500 rounded-full animate-pulse"></div>
              </div>
              <p className="text-2xl sm:text-3xl font-bold text-white mb-1">{usersCount}</p>
              <p className="text-neutral-400 text-xs sm:text-sm flex items-center gap-1">
                <TrendingUp className="w-3 h-3 text-green-400" />
                +12% este mes
              </p>
            </div>

            <div className="dashboard-card">
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <div className="flex items-center gap-2 sm:gap-3">
                  <Car className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-500" />
                  <h3 className="text-yellow-400 font-semibold text-sm sm:text-base">Vehículos</h3>
                </div>
                <div className="w-2 h-2 sm:w-3 sm:h-3 bg-yellow-500 rounded-full animate-pulse"></div>
              </div>
              <p className="text-2xl sm:text-3xl font-bold text-white mb-1">{vehiclesCount}</p>
              <p className="text-neutral-400 text-xs sm:text-sm">{vehiclesInMaintenance} en mantenimiento</p>
            </div>

            <div className="dashboard-card">
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <div className="flex items-center gap-2 sm:gap-3">
                  <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-500" />
                  <h3 className="text-yellow-400 font-semibold text-sm sm:text-base">Poblaciones</h3>
                </div>
                <div className="w-2 h-2 sm:w-3 sm:h-3 bg-yellow-500 rounded-full animate-pulse"></div>
              </div>
              <p className="text-2xl sm:text-3xl font-bold text-white mb-1">{populationsCount}</p>
              <p className="text-neutral-400 text-xs sm:text-sm">Todas activas</p>
            </div>
          </div>

          <div className="dashboard-card">
            <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
              <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-500" />
              <h2 className="text-xl sm:text-2xl font-bold text-white">Acciones Rápidas</h2>
            </div>
            <div className="quick-action-grid">
              <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-3 sm:py-4 px-4 sm:px-6 rounded-xl transition-all duration-300 text-left group cursor-pointer">
                <div className="flex items-center gap-2 sm:gap-3 mb-1 sm:mb-2">
                  <Plus className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform duration-300" />
                  <Link href="/admin/users" className="font-bold text-sm sm:text-base">Crear Usuario</Link>
                </div>
                <div className="text-xs sm:text-sm opacity-80">Agregar nuevo usuario al sistema</div>
              </button>
              <button className="bg-white/10 hover:bg-white/20 text-white font-semibold py-3 sm:py-4 px-4 sm:px-6 rounded-xl transition-all duration-300 text-left border border-white/20 group cursor-pointer">
                <div className="flex items-center gap-2 sm:gap-3 mb-1 sm:mb-2">
                  <BarChart3 className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform duration-300" />
                  <Link href="/admin/performance" className="font-bold text-sm sm:text-base">Ver Reportes</Link>
                </div>
                <div className="text-xs sm:text-sm opacity-80">Revisar estadísticas del sistema</div>
              </button>
            </div>
          </div>

          {/* Sección adicional de métricas */}
          <div className="mt-8 sm:mt-12 grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            <div className="dashboard-card">
              <h3 className="text-lg sm:text-xl font-bold text-white mb-3 sm:mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-400" />
                Actividad Reciente
              </h3>
              <div className="space-y-2 sm:space-y-3">
                <div className="flex items-center justify-between py-2 border-b border-white/10">
                  <span className="text-neutral-300 text-xs sm:text-sm">Nuevos usuarios registrados</span>
                  <span className="text-yellow-400 font-semibold text-xs sm:text-sm">+{newUsersToday} hoy</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-white/10">
                  <span className="text-neutral-300 text-xs sm:text-sm">Sesiones completadas</span>
                  <span className="text-green-400 font-semibold text-xs sm:text-sm">{sessionsCompletedToday} hoy</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-neutral-300 text-xs sm:text-sm">Vehículos en ruta</span>
                  <span className="text-blue-400 font-semibold text-xs sm:text-sm">{vehiclesOnRoute} activos</span>
                </div>
              </div>
            </div>

            <div className="dashboard-card">
              <h3 className="text-lg sm:text-xl font-bold text-white mb-3 sm:mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-yellow-500" />
                Estado del Sistema
              </h3>
              <div className="space-y-2 sm:space-y-3">
                <div className="flex items-center justify-between py-2 border-b border-white/10">
                  <span className="text-neutral-300 text-xs sm:text-sm">Conexión a base de datos</span>
                  <div className="flex items-center gap-1 sm:gap-2">
                    <div className={`w-2 h-2 rounded-full animate-pulse ${dbIsActive ? "bg-green-400" : "bg-red-400"}`}></div>
                    <span className={`font-semibold text-xs sm:text-sm ${dbIsActive ? "text-green-400" : "text-red-400"}`}>{dbIsActive ? "Activa" : "Inactiva"}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-white/10">
                  <span className="text-neutral-300 text-xs sm:text-sm">Servicios en línea</span>
                  <div className="flex items-center gap-1 sm:gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-green-400 font-semibold text-xs sm:text-sm">100%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-neutral-300 text-xs sm:text-sm">Última actualización</span>
                  <span className="text-neutral-400 font-semibold text-xs sm:text-sm">{formatTimeFromNow(lastUpdated)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}