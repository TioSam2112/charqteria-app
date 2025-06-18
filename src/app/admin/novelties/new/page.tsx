"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/helpers/components/ui/form"
import { Input } from "@/components/helpers/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/helpers/components/ui/select"
import { Button } from "@/components/helpers/components/ui/button"
import { noveltySchema, type NoveltyFormValues, noveltyTypeEnum } from "@/lib/schemas/novelty"
import useNovelties from "@/hooks/useNovelties"

const NewNoveltyPage = () => {
  const router = useRouter()
  const { createNovelty } = useNovelties()
  const [error, setError] = useState("")

  const form = useForm<NoveltyFormValues>({
    resolver: zodResolver(noveltySchema),
    defaultValues: {
      name: "",
      type: undefined,
    },
  })

  const onSubmit = async (data: NoveltyFormValues) => {
    try {
      await createNovelty(data)
      router.push("/admin/novelties")
    } catch (error: any) {
      setError(error.message)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-black">
      <div className="p-6 max-w-2xl mx-auto">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Crear nueva novedad</h1>
            <p className="text-neutral-400">Agrega un nuevo tipo de novedad al sistema</p>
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
                      <SelectContent className="bg-black/90 border-neutral-700 backdrop-blur-xl">
                        <SelectItem value={noveltyTypeEnum.ADDITION} className="text-white hover:bg-yellow-500/20">
                          {noveltyTypeEnum.ADDITION}
                        </SelectItem>
                        <SelectItem value={noveltyTypeEnum.NEUTRAL} className="text-white hover:bg-yellow-500/20">
                          {noveltyTypeEnum.NEUTRAL}
                        </SelectItem>
                        <SelectItem value={noveltyTypeEnum.DISCOUNT} className="text-white hover:bg-yellow-500/20">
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

              <div className="flex gap-4 pt-4">
                <Button
                  type="submit"
                  className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-3 rounded-xl transition-all duration-300 cursor-pointer"
                >
                  Crear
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
        </div>
      </div>
    </div>
  )
}

export default NewNoveltyPage
