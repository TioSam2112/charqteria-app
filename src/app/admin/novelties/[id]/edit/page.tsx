"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/helpers/components/ui/form"
import { Input } from "@/components/helpers/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/helpers/components/ui/select"
import { Button } from "@/components/helpers/components/ui/button"
import { noveltySchema, type NoveltyFormValues, noveltyTypeEnum } from "@/lib/schemas/novelty"
import useNovelties from "@/hooks/useNovelties"

const EditNoveltyPage = ({ params }: { params: { id: string } }) => {
  const router = useRouter()
  const { updateNovelty, getNovelty } = useNovelties()
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [isInitialLoad, setIsInitialLoad] = useState(true)

  const form = useForm<NoveltyFormValues>({
    resolver: zodResolver(noveltySchema),
    defaultValues: {
      name: "",
      type: undefined,
    },
  })

  useEffect(() => {
    const loadNovelty = async () => {
      if (!isInitialLoad) return;
      
      try {
        const noveltyData = await getNovelty(params.id)
        form.reset({
          name: noveltyData.name,
          type: noveltyData.type,
        })
        setIsInitialLoad(false)
      } catch (error: any) {
        setError("Error al cargar la novedad: " + error.message)
      }
    }
    loadNovelty()
  }, [params.id, getNovelty, isInitialLoad])

  const onSubmit = async (data: NoveltyFormValues) => {
    setLoading(true)
    setError("")
    try {
      await updateNovelty(params.id, data)
      router.push("/admin/novelties")
    } catch (error: any) {
      setError(error.message || "Error al actualizar la novedad")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-black">
      <div className="p-6 max-w-2xl mx-auto">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Editar novedad</h1>
            <p className="text-neutral-400">Modifica los datos de la novedad</p>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-neutral-200 font-medium">Nombre de la novedad</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Nombre de la novedad"
                        {...field}
                        className="bg-black/50 border-neutral-700 text-white placeholder:text-neutral-500 h-12 rounded-xl focus:border-yellow-500/50 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300"
                      />
                    </FormControl>
                    <FormMessage className="text-red-400" />
                  </FormItem>
                )}
              />

              <FormField
                name="type"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-neutral-200 font-medium">Tipo de novedad</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="bg-black/50 border-neutral-700 text-white h-12 rounded-xl focus:border-yellow-500/50 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300">
                          <SelectValue placeholder="Selecciona un tipo de novedad" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="bg-black/90 border-white/10">
                        <SelectItem value={noveltyTypeEnum.EXTRA_ROUTE_CASH}>
                          {noveltyTypeEnum.EXTRA_ROUTE_CASH}
                        </SelectItem>
                        <SelectItem value={noveltyTypeEnum.EXTRA_ROUTE_TRANSFER}>
                          {noveltyTypeEnum.EXTRA_ROUTE_TRANSFER}
                        </SelectItem>
                        <SelectItem value={noveltyTypeEnum.DISCOUNT}>
                          {noveltyTypeEnum.DISCOUNT}
                        </SelectItem>
                      </SelectContent>
                    </Select>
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
                  <p className="text-blue-400 text-sm">Actualizando novedad...</p>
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
                  onClick={() => router.push("/admin/novelties")}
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

export default EditNoveltyPage
