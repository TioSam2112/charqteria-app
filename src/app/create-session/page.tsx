"use client"

import React, { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { auth } from "@/config/firebase.config"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { Form, FormControl, FormField, FormLabel, FormItem, FormMessage } from "@/components/helpers/components/ui/form"
import { Input } from "@/components/helpers/components/ui/input"
import { Button } from "@/components/helpers/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/helpers/components/ui/select"
import { createSessionSchema, type CreateSessionFormValues } from "@/lib/schemas/create-session"
import { getUserById } from "@/lib/repositories/auth-register"
import useFetchingVehicles from "@/hooks/useFetchingVehicles"
import useFetchingPopulations from "@/hooks/useFetchingPopulations"
import { Session } from "@/types/globals"
import useCreateSession from "@/hooks/useCreateSession"
import { formatNumber } from "@/utils"
import Image from "next/image"
import charqteriaLogo from "../../../assets/logo-charqteria-blanco.png"
import { Car, MapPin, DollarSign, User, LogOut } from "lucide-react"
import useActiveSessions from "@/hooks/useActiveSessions"
import usePendingSessions from "@/hooks/usePendingSessions"
import { ActiveSessions } from "@/components/session/ActiveSessions"
import { PendingSessions } from "@/components/session/PendingSessions"

const CreateSessionPage = () => {
  const [amountDisplay, setAmountDisplay] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { vehicles } = useFetchingVehicles();
  const { populations } = useFetchingPopulations();
  const { createSession } = useCreateSession();
  const { activeSessions, isLoading: isLoadingSessions } = useActiveSessions();
  const { pendingSessions, isLoading: isLoadingPending } = usePendingSessions();
  const router = useRouter();

  const form = useForm<CreateSessionFormValues>({
    resolver: zodResolver(createSessionSchema),
    defaultValues: {
      creatorName: "",
      vehicleName: "",
      route: [],
      amount: 0,
    },
  })

  const onFormatInputValueHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, "")
    const formatted = formatNumber(raw)
    setAmountDisplay(formatted)
    const numericValue = Number(raw)
    form.setValue("amount", isNaN(numericValue) ? 0 : numericValue)
  }
  const onSubmit = async (data: CreateSessionFormValues) => {
    try {
      setIsLoading(true);
      const sessionId = await createSession({
        ...data,
        createdAt: new Date(),
        creatorId: auth.currentUser?.uid || '',
        status: 'active',
        participants: []
      } as unknown as Session);
      
      router.push(`/session/${sessionId}`);
    } catch (error) {
      console.error(error);
      setIsLoading(false);
    }
  }

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (user) {
        try {
          const userData = await getUserById(user.uid);
          form.setValue("creatorName", (userData as { id: string; name: string }).name);
        } catch (error) {
          console.error("Error fetching user data:", error);
        }
      } else {
        form.setValue("creatorName", "");
      }
    });

    return () => unsubscribe();
  }, [form]);

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-neutral-950 via-neutral-900 to-black relative overflow-hidden">
      {/* Elementos decorativos de fondo */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-yellow-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-yellow-500/5 rounded-full blur-3xl"></div>
      </div>

      {/* Botón cerrar sesión */}
      <div className="absolute top-4 right-4 z-20">
        <Button
          className="bg-red-600 hover:bg-red-700 text-white font-bold flex items-center gap-2 px-4 py-2 rounded-xl shadow-lg cursor-pointer"
          onClick={async () => { await auth.signOut(); window.location.href = "/"; }}
        >
          <LogOut className="w-4 h-4" />
          Cerrar sesión
        </Button>
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-2xl">
          {/* Logo */}
          <div className="flex justify-center">
            <div className="relative">
              <Image
                src={charqteriaLogo}
                alt="Charqteria Logo"
                className="w-[10rem] h-[10rem] object-contain drop-shadow-xl"
              />
              <div className="absolute inset-0 bg-yellow-500/10 rounded-full blur-xl"></div>
            </div>
          </div>

          {/* Título y subtítulo */}
          <div className="text-center mb-3">
            <h1 className="text-4xl font-bold text-white mb-4">Crear Nueva Sesión</h1>
            <p className="text-neutral-300 text-lg leading-relaxed">
              Completa los datos para iniciar una nueva
              <span className="text-yellow-500"> ruta de trabajo</span>
            </p>
          </div>

          {/* Sesiones Pendientes */}
          {!isLoadingPending && <PendingSessions sessions={pendingSessions} />}

          {/* Sesiones Activas */}
          {!isLoadingSessions && <ActiveSessions sessions={activeSessions} />}

          {/* Formulario */}
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 shadow-2xl">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="creatorName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-neutral-200 font-medium flex items-center gap-2">
                        <User className="w-4 h-4 text-yellow-500" />
                        Nombre del creador
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Ingrese el nombre del creador"
                          disabled
                          {...field}
                          className="bg-black/50 border-neutral-700 text-white placeholder:text-neutral-500 h-12 rounded-xl focus:border-yellow-500/50 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="vehicleName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-neutral-200 font-medium flex items-center gap-2">
                        <Car className="w-4 h-4 text-yellow-500" />
                        Selecciona el vehículo
                      </FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl className="w-full">
                          <SelectTrigger className="bg-black/50 border-neutral-700 text-white h-12 rounded-xl focus:border-yellow-500/50 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300">
                            <SelectValue placeholder="Seleccione un vehículo" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="bg-black/90 border-neutral-700 backdrop-blur-xl">
                          {vehicles.map((vehicle) => (
                            <SelectItem
                              key={vehicle.id}
                              value={`${vehicle.brand} ${vehicle.plate}`}
                              className="text-white hover:bg-yellow-500/20"
                            >
                              {`${vehicle.brand} ${vehicle.plate}`}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage className="text-red-400" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="route"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-neutral-200 font-medium flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-yellow-500" />
                        Seleccione su ruta
                      </FormLabel>
                      <FormControl>
                        <div className="relative">
                          <select
                            multiple
                            {...field}
                            className="w-full rounded-xl border border-neutral-700 bg-black/50 px-4 py-3 text-white h-40 focus:border-yellow-500/50 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300"
                            value={field.value}
                            onChange={(e) => {
                              const selected = Array.from(e.target.selectedOptions).map((option) => option.value)
                              field.onChange(selected)
                            }}
                          >
                            {populations.map((population: { id: string; name: string }) => (
                              <option
                                key={population.id}
                                value={`${population.name}`}
                                className="py-2 px-1 hover:bg-yellow-500/20 cursor-pointer"
                              >
                                {population.name}
                              </option>
                            ))}
                          </select>
                        </div>
                      </FormControl>
                      <p className="text-neutral-400 text-xs mt-1">
                        Mantén presionada la tecla Ctrl para seleccionar múltiples poblaciones
                      </p>
                      <FormMessage className="text-red-400" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="amount"
                  render={({ field }) => {
                    const { onBlur, onChange, value, ...restField } = field
                    return (
                      <FormItem>
                        <FormLabel className="text-neutral-200 font-medium flex items-center gap-2">
                          <DollarSign className="w-4 h-4 text-yellow-500" />
                          Ingrese el monto total de la ruta
                        </FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Input
                              type="text"
                              inputMode="numeric"
                              pattern="[0-9]"
                              placeholder="Ingrese el monto total de la venta"
                              value={amountDisplay}
                              {...restField}
                              onChange={onFormatInputValueHandler}
                              onBlur={onBlur}
                              className="bg-black/50 border-neutral-700 text-white placeholder:text-neutral-500 h-12 rounded-xl pl-12 focus:border-yellow-500/50 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300"
                            />
                            <div className="absolute inset-y-0 left-0 flex items-center pl-4">
                              <span className="text-yellow-500 font-medium">$</span>
                            </div>
                          </div>
                        </FormControl>
                        <FormMessage className="text-red-400" />
                      </FormItem>
                    )
                  }}
                />

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full h-12 bg-yellow-500 hover:bg-yellow-600 text-black font-bold rounded-xl transition-all duration-300 shadow-lg hover:shadow-yellow-500/25 mt-8 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2 justify-center">
                      <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                      <span>Creando sesión...</span>
                    </div>
                  ) : (
                    "Crear sesión"
                  )}
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CreateSessionPage
