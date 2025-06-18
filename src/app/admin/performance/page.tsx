"use client"

import { useEffect, useMemo, useState } from "react"
import { Card } from "@/components/helpers/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/helpers/components/ui/select"
import { Skeleton } from "@/components/helpers/components/ui/skeleton"
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, CartesianGrid } from "recharts"
import useFetchingSessions from "@/hooks/useFetchingSessions"
import useFetchingNovelties from "@/hooks/useFetchingNovelties"
import { User } from "@/types/globals"
import { collection, getDocs } from "firebase/firestore"
import { db } from "@/config/firebase.config"
import { TrendingUp, Users, BarChart3, Filter, Award, Target, AlertCircle } from 'lucide-react'

export default function PerformancePage() {
  const { sessions, error: sessionsError } = useFetchingSessions()
  const { novelties, error: noveltiesError } = useFetchingNovelties()
  const [users, setUsers] = useState<User[]>([])
  const [selectedUser, setSelectedUser] = useState<string>("all")
  const [loadingUsers, setLoadingUsers] = useState(true)

  useEffect(() => {
    const fetchUsers = async () => {
      setLoadingUsers(true)
      const usersSnapshot = await getDocs(collection(db, "users"))
      const usersData = usersSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as User[]
      setUsers(usersData)
      setLoadingUsers(false)
    }
    fetchUsers()
  }, [])

  // Procesar datos para la gráfica
  const data = useMemo(() => {
    if (!sessions || !users) return []
    // Mapeo: usuario -> cantidad de pedidos registrados (sumando novedades de cada sesión)
    const userMap: Record<string, { name: string, pedidos: number }> = {}
    users.forEach(u => {
      userMap[u.id] = { name: u.name, pedidos: 0 }
    })
    sessions.forEach(session => {
      if (session.creatorId && userMap[session.creatorId]) {
        userMap[session.creatorId].pedidos += session.novelties || 0
      }
    })
    let arr = Object.entries(userMap).map(([id, v]) => ({ id, ...v }))
    if (selectedUser !== "all") {
      arr = arr.filter(u => u.id === selectedUser)
    }
    return arr.sort((a, b) => b.pedidos - a.pedidos) // Ordenar por mayor rendimiento
  }, [sessions, users, selectedUser])

  // Calcular estadísticas
  const totalPedidos = data.reduce((sum, user) => sum + user.pedidos, 0)
  const promedioPedidos = data.length > 0 ? Math.round(totalPedidos / data.length) : 0
  const mejorUsuario = data.length > 0 ? data[0] : null

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-neutral-950 via-neutral-900 to-black relative overflow-hidden">
      {/* Elementos decorativos de fondo */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-yellow-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-yellow-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="w-8 h-8 text-yellow-500" />
              <h1 className="text-4xl font-bold text-white">Rendimiento de Usuarios</h1>
            </div>
            <p className="text-neutral-300 text-lg">
              Analiza el desempeño y productividad del equipo de <span className="text-yellow-500">CHARQTERÍA</span>
            </p>
          </div>

          {/* Estadísticas rápidas */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="backdrop-blur-xl bg-white/5 border border-white/10 p-6 shadow-2xl">
              <div className="flex items-center gap-3 mb-2">
                <Target className="w-6 h-6 text-yellow-500" />
                <h3 className="text-white font-semibold">Total Pedidos</h3>
              </div>
              <p className="text-3xl font-bold text-yellow-400">{totalPedidos}</p>
              <p className="text-neutral-400 text-sm">Registrados en total</p>
            </Card>

            <Card className="backdrop-blur-xl bg-white/5 border border-white/10 p-6 shadow-2xl">
              <div className="flex items-center gap-3 mb-2">
                <BarChart3 className="w-6 h-6 text-yellow-500" />
                <h3 className="text-white font-semibold">Promedio</h3>
              </div>
              <p className="text-3xl font-bold text-yellow-400">{promedioPedidos}</p>
              <p className="text-neutral-400 text-sm">Pedidos por usuario</p>
            </Card>

            <Card className="backdrop-blur-xl bg-white/5 border border-white/10 p-6 shadow-2xl">
              <div className="flex items-center gap-3 mb-2">
                <Award className="w-6 h-6 text-yellow-500" />
                <h3 className="text-white font-semibold">Mejor Usuario</h3>
              </div>
              <p className="text-xl font-bold text-yellow-400">{mejorUsuario?.name || "N/A"}</p>
              <p className="text-neutral-400 text-sm">{mejorUsuario?.pedidos || 0} pedidos</p>
            </Card>
          </div>

          {/* Filtros */}
          <Card className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-2xl mb-8">
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
              <div className="flex items-center gap-3">
                <Filter className="w-5 h-5 text-yellow-500" />
                <span className="text-white font-medium">Filtrar por usuario:</span>
              </div>
              <div className="w-full md:w-auto">
                {loadingUsers ? (
                  <Skeleton className="w-48 h-12 rounded-xl bg-white/10" />
                ) : (
                  <Select value={selectedUser} onValueChange={setSelectedUser}>
                    <SelectTrigger className="w-48 bg-black/50 border-neutral-700 text-white h-12 rounded-xl focus:border-yellow-500/50 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300">
                      <SelectValue placeholder="Seleccionar usuario" />
                    </SelectTrigger>
                    <SelectContent className="bg-black/90 border-neutral-700 backdrop-blur-xl">
                      <SelectItem value="all" className="text-white hover:bg-yellow-500/20 focus:bg-yellow-500/20">
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-yellow-500" />
                          Todos los usuarios
                        </div>
                      </SelectItem>
                      {users.map(u => (
                        <SelectItem key={u.id} value={u.id} className="text-white hover:bg-yellow-500/20 focus:bg-yellow-500/20">
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-yellow-500" />
                            {u.name}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              </div>
            </div>
          </Card>

          {/* Gráfico principal */}
          <Card className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 shadow-2xl">
            <div className="flex items-center gap-3 mb-6">
              <BarChart3 className="w-6 h-6 text-yellow-500" />
              <h2 className="text-2xl font-bold text-white">Pedidos Registrados por Usuario</h2>
            </div>
            
            <div className="w-full h-96">
              {sessionsError || noveltiesError ? (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <AlertCircle className="w-16 h-16 text-red-400 mx-auto mb-4" />
                    <p className="text-red-400 text-lg font-medium">Error al cargar los datos</p>
                    <p className="text-neutral-400 text-sm">Por favor, intenta recargar la página</p>
                  </div>
                </div>
              ) : !sessions.length || loadingUsers ? (
                <div className="space-y-4">
                  <Skeleton className="w-full h-8 rounded-xl bg-white/10" />
                  <Skeleton className="w-full h-80 rounded-xl bg-white/10" />
                </div>
              ) : data.length === 0 ? (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <BarChart3 className="w-16 h-16 text-neutral-500 mx-auto mb-4" />
                    <p className="text-neutral-400 text-lg">No hay datos disponibles</p>
                    <p className="text-neutral-500 text-sm">Los datos aparecerán cuando se registren sesiones</p>
                  </div>
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart 
                    data={data} 
                    margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#404040" opacity={0.3} />
                    <XAxis 
                      dataKey="name" 
                      stroke="#d4d4d8" 
                      fontSize={12}
                      angle={-45}
                      textAnchor="end"
                      height={80}
                      interval={0}
                    />
                    <YAxis 
                      stroke="#d4d4d8" 
                      fontSize={12}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        background: 'rgba(0, 0, 0, 0.9)', 
                        border: '1px solid rgba(234, 179, 8, 0.3)',
                        borderRadius: '12px',
                        color: '#fff',
                        backdropFilter: 'blur(10px)'
                      }}
                      labelStyle={{ color: '#eab308' }}
                    />
                    <Legend 
                      wrapperStyle={{ color: '#d4d4d8' }}
                    />
                    <Bar 
                      dataKey="pedidos" 
                      fill="#eab308" 
                      name="Pedidos registrados"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </Card>

          {/* Información adicional */}
          {data.length > 0 && (
            <Card className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 shadow-2xl mt-8">
              <div className="flex items-center gap-3 mb-4">
                <Users className="w-6 h-6 text-yellow-500" />
                <h3 className="text-xl font-bold text-white">Resumen del Equipo</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                  <p className="text-neutral-400 text-sm">Usuarios activos</p>
                  <p className="text-2xl font-bold text-white">{users.length}</p>
                </div>
                <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                  <p className="text-neutral-400 text-sm">Sesiones totales</p>
                  <p className="text-2xl font-bold text-white">{sessions.length}</p>
                </div>
                <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                  <p className="text-neutral-400 text-sm">Tipos de novedad</p>
                  <p className="text-2xl font-bold text-white">{novelties.length}</p>
                </div>
                <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                  <p className="text-neutral-400 text-sm">Eficiencia promedio</p>
                  <p className="text-2xl font-bold text-green-400">
                    {sessions.length > 0 ? Math.round((totalPedidos / sessions.length) * 100) / 100 : 0}%
                  </p>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}