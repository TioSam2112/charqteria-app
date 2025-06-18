"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { vehicleSchema, type VehicleFormValues } from "@/lib/schemas/vehicle"
import useVehicle from "@/hooks/useVehicle"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/helpers/components/ui/form"
import { Input } from "@/components/helpers/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/helpers/components/ui/select"
import { Button } from "@/components/helpers/components/ui/button"

export default function NewVehiclePage() {
  const router = useRouter()
  const { createVehicle } = useVehicle()
  const [error, setError] = useState("")

  const form = useForm<VehicleFormValues>({
    resolver: zodResolver(vehicleSchema),
    defaultValues: {
      plate: "",
      brand: "",
      model: "",
      year: new Date().getFullYear(),
      status: "active",
    },
  })

  const onSubmit = async (data: VehicleFormValues) => {
    try {
      await createVehicle(data)
      router.push("/admin/vehicles")
    } catch (error: any) {
      setError(error.message)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-black">
      <div className="p-6 max-w-2xl mx-auto">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Crear nuevo vehículo</h1>
            <p className="text-neutral-400">Agrega un nuevo vehículo a la flota</p>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="plate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-neutral-200 font-medium">Placa</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="ABC123"
                        {...field}
                        className="bg-black/50 border-neutral-700 text-white placeholder:text-neutral-500 h-12 rounded-xl focus:border-yellow-500/50 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300"
                      />
                    </FormControl>
                    <FormMessage className="text-red-400" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="brand"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-neutral-200 font-medium">Marca</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Toyota"
                        {...field}
                        className="bg-black/50 border-neutral-700 text-white placeholder:text-neutral-500 h-12 rounded-xl focus:border-yellow-500/50 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300"
                      />
                    </FormControl>
                    <FormMessage className="text-red-400" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="model"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-neutral-200 font-medium">Modelo</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Corolla"
                        {...field}
                        className="bg-black/50 border-neutral-700 text-white placeholder:text-neutral-500 h-12 rounded-xl focus:border-yellow-500/50 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300"
                      />
                    </FormControl>
                    <FormMessage className="text-red-400" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="year"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-neutral-200 font-medium">Año</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        {...field}
                        onChange={(e) => field.onChange(Number.parseInt(e.target.value))}
                        className="bg-black/50 border-neutral-700 text-white placeholder:text-neutral-500 h-12 rounded-xl focus:border-yellow-500/50 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300"
                      />
                    </FormControl>
                    <FormMessage className="text-red-400" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-neutral-200 font-medium">Estado</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="bg-black/50 border-neutral-700 text-white h-12 rounded-xl focus:border-yellow-500/50 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300">
                          <SelectValue placeholder="Seleccionar estado" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="bg-black/90 border-neutral-700 backdrop-blur-xl">
                        <SelectItem value="active" className="text-white hover:bg-yellow-500/20">
                          Activo
                        </SelectItem>
                        <SelectItem value="maintenance" className="text-white hover:bg-yellow-500/20">
                          En mantenimiento
                        </SelectItem>
                        <SelectItem value="inactive" className="text-white hover:bg-yellow-500/20">
                          Inactivo
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage className="text-red-400" />
                  </FormItem>
                )}
              />

              <div className="flex gap-4 pt-4">
                <Button
                  type="submit"
                  className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-3 rounded-xl transition-all duration-300 cursor-pointer"
                >
                  Crear vehículo
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.back()}
                  className="border-white/20 text-black hover:bg-white/10 hover:text-neutral-400 px-8 py-3 rounded-xl transition-all duration-300 cursor-pointer"
                >
                  Cancelar
                </Button>
              </div>
            </form>
          </Form>

          {error && (
            <div className="mt-6 bg-red-950/30 border border-red-500/30 rounded-xl p-4">
              <p className="text-red-400 text-sm">{error}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
