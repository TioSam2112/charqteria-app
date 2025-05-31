import React from "react"

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-black">
      <div className="p-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-500 bg-clip-text text-transparent mb-4">
              Panel de Administración
            </h1>
            <p className="text-neutral-300 text-xl">
              Bienvenido al sistema de gestión de <span className="text-yellow-500">CHARQTERÍA</span>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Tarjetas de estadísticas */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-yellow-400 font-semibold">Usuarios Activos</h3>
                <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
              </div>
              <p className="text-3xl font-bold text-white">24</p>
              <p className="text-neutral-400 text-sm">+12% este mes</p>
            </div>

            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-yellow-400 font-semibold">Vehículos</h3>
                <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
              </div>
              <p className="text-3xl font-bold text-white">8</p>
              <p className="text-neutral-400 text-sm">2 en mantenimiento</p>
            </div>

            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-yellow-400 font-semibold">Poblaciones</h3>
                <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
              </div>
              <p className="text-3xl font-bold text-white">15</p>
              <p className="text-neutral-400 text-sm">Todas activas</p>
            </div>
          </div>

          <div className="mt-12 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Acciones Rápidas</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-3 px-6 rounded-xl transition-all duration-300 text-left">
                <div className="font-bold">Crear Usuario</div>
                <div className="text-sm opacity-80">Agregar nuevo usuario al sistema</div>
              </button>
              <button className="bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 text-left border border-white/20">
                <div className="font-bold">Ver Reportes</div>
                <div className="text-sm opacity-80">Revisar estadísticas del sistema</div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
