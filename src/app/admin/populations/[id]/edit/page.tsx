"use client"

import React, { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/helpers/components/ui/form"
import { Input } from "@/components/helpers/components/ui/input"
import { Button } from "@/components/helpers/components/ui/button"
import { populationSchema, type PopulationFormValues } from "@/lib/schemas/population"
import usePopulations from "@/hooks/usePopulations"

const EditPopulationPage = ({ params }: { params: { id: string } }) => {
  const id = React.use(params).id;
  const router = useRouter()
  const { updatePopulation, getPopulation } = usePopulations()
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [isInitialLoad, setIsInitialLoad] = useState(true)

  const form = useForm<PopulationFormValues>({
    resolver: zodResolver(populationSchema),
    defaultValues: {
      name: "",
    },
  })

  useEffect(() => {
    const loadPopulation = async () => {
      if (!isInitialLoad) return;
      
      try {
        const populationData = await getPopulation(id)
        form.reset({
          name: populationData.name,
        })
        setIsInitialLoad(false)
      } catch (error: unknown) {
        if (error instanceof Error) {
          setError("Error al cargar la población: " + error.message)
        } else {
          setError("Error desconocido al cargar la población")
        }
      }
    }
    loadPopulation()
  }, [id, getPopulation, isInitialLoad])

  const onSubmit = async (data: PopulationFormValues) => {
    setLoading(true)
    setError("")
    try {
      await updatePopulation(id, data)
      router.push("/admin/populations")
    } catch (error: unknown) {
      if (error instanceof Error) {
        setError(error.message || "Error al actualizar la población")
      } else {
        setError("Error desconocido al actualizar la población")
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-black">
      <div className="p-6 max-w-2xl mx-auto">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Editar población</h1>
            <p className="text-neutral-400">Modifica los datos de la población</p>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-neutral-200 font-medium">Nombre de la población</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Nombre de la población"
                        {...field}
                        className="bg-black/50 border-neutral-700 text-white placeholder:text-neutral-500 h-12 rounded-xl focus:border-yellow-500/50 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300"
                      />
                    </FormControl>
                    <FormMessage className="text-red-400" />
                  </FormItem>
                )}
              />

              {error && (
                <div className="bg-red-950/30 border border-red-500/30 rounded-xl p-4">
                  <p className="text-red-400 text-sm">{error}</p>
                </div>
              )}

              {loading && (
                <div className="bg-blue-950/30 border border-blue-500/30 rounded-xl p-4">
                  <p className="text-blue-400 text-sm">Actualizando población...</p>
                </div>
              )}

              <div className="flex gap-4 pt-4">
                <Button
                  type="submit"
                  disabled={loading}
                  className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-3 rounded-xl transition-all duration-300 cursor-pointer"
                >
                  Actualizar
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.push("/admin/populations")}
                  className="border-white/20 text-black hover:bg-white/10 hover:text-neutral-400 px-8 py-3 rounded-xl transition-all duration-300 cursor-pointer"
                >
                  Cancelar
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </div>
  )
}

export default EditPopulationPage