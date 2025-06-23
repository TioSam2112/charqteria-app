import React from "react"
import { Users, Car, MapPin, TrendingUp, Plus, BarChart3 } from 'lucide-react'

export default function AdminPage() {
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
              <p className="text-2xl sm:text-3xl font-bold text-white mb-1">24</p>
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
              <p className="text-2xl sm:text-3xl font-bold text-white mb-1">8</p>
              <p className="text-neutral-400 text-xs sm:text-sm">2 en mantenimiento</p>
            </div>

            <div className="dashboard-card">
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <div className="flex items-center gap-2 sm:gap-3">
                  <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-500" />
                  <h3 className="text-yellow-400 font-semibold text-sm sm:text-base">Poblaciones</h3>
                </div>
                <div className="w-2 h-2 sm:w-3 sm:h-3 bg-yellow-500 rounded-full animate-pulse"></div>
              </div>
              <p className="text-2xl sm:text-3xl font-bold text-white mb-1">15</p>
              <p className="text-neutral-400 text-xs sm:text-sm">Todas activas</p>
            </div>
          </div>

          <div className="dashboard-card">
            <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
              <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-500" />
              <h2 className="text-xl sm:text-2xl font-bold text-white">Acciones Rápidas</h2>
            </div>
            <div className="quick-action-grid">
              <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-3 sm:py-4 px-4 sm:px-6 rounded-xl transition-all duration-300 text-left group">
                <div className="flex items-center gap-2 sm:gap-3 mb-1 sm:mb-2">
                  <Plus className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform duration-300" />
                  <div className="font-bold text-sm sm:text-base">Crear Usuario</div>
                </div>
                <div className="text-xs sm:text-sm opacity-80">Agregar nuevo usuario al sistema</div>
              </button>
              <button className="bg-white/10 hover:bg-white/20 text-white font-semibold py-3 sm:py-4 px-4 sm:px-6 rounded-xl transition-all duration-300 text-left border border-white/20 group">
                <div className="flex items-center gap-2 sm:gap-3 mb-1 sm:mb-2">
                  <BarChart3 className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform duration-300" />
                  <div className="font-bold text-sm sm:text-base">Ver Reportes</div>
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
                  <span className="text-yellow-400 font-semibold text-xs sm:text-sm">+3 hoy</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-white/10">
                  <span className="text-neutral-300 text-xs sm:text-sm">Sesiones completadas</span>
                  <span className="text-green-400 font-semibold text-xs sm:text-sm">12 hoy</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-neutral-300 text-xs sm:text-sm">Vehículos en ruta</span>
                  <span className="text-blue-400 font-semibold text-xs sm:text-sm">6 activos</span>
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
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-green-400 font-semibold text-xs sm:text-sm">Activa</span>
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
                  <span className="text-neutral-400 font-semibold text-xs sm:text-sm">Hace 2 min</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}