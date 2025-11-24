"use client"

import { useForm } from "react-hook-form"
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/helpers/components/ui/form"
import { Input } from "@/components/helpers/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/helpers/components/ui/select"
import { Textarea } from "../helpers/components/ui/textarea"
import type { Novelty, NoveltyOnSession } from "@/types/globals"
import { useEffect, useState, memo, useCallback } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { noveltyFormSchema, type NoveltyFormValues } from "@/lib/validations/novelty"
import { User, Users, MapPin, FileText, MessageSquare, DollarSign } from "lucide-react"
import { formatNumber } from "@/utils"

interface NoveltyFormProps {
  registrador: string
  route: string[]
  noveltyTypes: Novelty[]
  onSubmit: (data: any) => Promise<void>
  onUpdate: (data: any) => Promise<void>
  isEditing: boolean
  editingNovelty: NoveltyOnSession | null
  formStatus: "idle" | "success" | "error" | "loading"
  formMsg: string
}

export const NoveltyForm = memo(({ registrador, route, noveltyTypes, onSubmit, onUpdate, isEditing, editingNovelty, formStatus, formMsg }: NoveltyFormProps) => {

  const form = useForm<NoveltyFormValues>({
    resolver: zodResolver(noveltyFormSchema),
    defaultValues: {
      client: "",
      population: "",
      noveltyType: "",
      detail: "",
      value: 0,
    },
  })

  const [amountDisplay, setAmountDisplay] = useState("");

  useEffect(() => {
    if (editingNovelty) {
      form.setValue("client", editingNovelty.client)
      form.setValue("population", editingNovelty.population)
      form.setValue("noveltyType", editingNovelty.noveltyType)
      form.setValue("detail", editingNovelty.detail)
      form.setValue("value", editingNovelty.value)
      setAmountDisplay(editingNovelty.value ? formatNumber(editingNovelty.value.toString()) : "");
    }
  }, [editingNovelty, form])

  const handleSubmit = useCallback(async (data: NoveltyFormValues) => {
    const formData = {
      ...data,
      value: Number(data.value),
    }

    if (isEditing) {
      await onUpdate(formData)
    } else {
      await onSubmit(formData)
    }
    form.reset()
    setAmountDisplay("")
  }, [isEditing, onUpdate, onSubmit, form])

  // Formateo del input de valor
  const onFormatInputValueHandler = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, "")
    const formatted = formatNumber(raw)
    setAmountDisplay(formatted)
    const numericValue = Number(raw)
    form.setValue("value", isNaN(numericValue) ? 0 : numericValue, { shouldValidate: true })
  }, [form])

  // Fix para móviles: cerrar teclado al interactuar con selects
  const handleSelectOpen = useCallback((open: boolean) => {
    if (open) {
      // Intentar quitar foco de cualquier input activo para cerrar el teclado suavemente
      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }
    }
  }, []);

  return (
    <div className="w-full max-w-2xl mx-auto mb-12">
      <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 shadow-2xl">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
          <FileText className="w-6 h-6 text-yellow-500" />
          {isEditing ? "Editar Novedad" : "Registrar Novedad"}
        </h2>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            <FormItem>
              <FormLabel className="text-neutral-200 font-medium flex items-center gap-2">
                <User className="w-4 h-4 text-yellow-500" />
                Registrador
              </FormLabel>
              <FormControl>
                <Input
                  value={registrador}
                  disabled
                  className="bg-black/50 border-neutral-700 text-white h-12 rounded-xl disabled:opacity-70 disabled:cursor-not-allowed"
                />
              </FormControl>
            </FormItem>

            <FormField
              control={form.control}
              name="client"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-neutral-200 font-medium flex items-center gap-2">
                    <Users className="w-4 h-4 text-yellow-500" />
                    Nombre del cliente
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Ingrese el nombre del cliente"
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
              name="population"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-neutral-200 font-medium flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-yellow-500" />
                    Población
                  </FormLabel>
                  <Select 
                    onValueChange={field.onChange} 
                    value={field.value} 
                    onOpenChange={handleSelectOpen}
                  >
                    <FormControl className="w-full">
                      <SelectTrigger className="bg-black/50 border-neutral-700 text-white h-12 rounded-xl focus:border-yellow-500/50 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300">
                        <SelectValue placeholder="Seleccione una población" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-black/90 border-neutral-700 backdrop-blur-xl">
                      {route.map((pop) => (
                        <SelectItem
                          key={pop}
                          value={pop}
                          className="text-white hover:bg-yellow-500/20 cursor-pointer"
                        >
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-yellow-500" />
                            {pop}
                          </div>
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
              name="noveltyType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-neutral-200 font-medium flex items-center gap-2">
                    <FileText className="w-4 h-4 text-yellow-500" />
                    Tipo de novedad
                  </FormLabel>
                  <Select 
                    onValueChange={field.onChange} 
                    value={field.value}
                    onOpenChange={handleSelectOpen}
                  >
                    <FormControl className="w-full">
                      <SelectTrigger className="bg-black/50 border-neutral-700 text-white h-12 rounded-xl focus:border-yellow-500/50 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300">
                        <SelectValue placeholder="Seleccione una opción" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-black/90 border-neutral-700 backdrop-blur-xl w-full">
                      {noveltyTypes.map((novelty) => (
                        <SelectItem
                          key={novelty.id}
                          value={novelty.name}
                          className="text-white hover:bg-yellow-500/20 cursor-pointer"
                        >
                          <div className="flex items-center gap-2">
                            <FileText className="w-4 h-4 text-yellow-500" />
                            {novelty.name}
                          </div>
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
              name="detail"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-neutral-200 font-medium flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-yellow-500" />
                    Detalles
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Describe la novedad"
                      {...field}
                      className="bg-black/50 border-neutral-700 text-white placeholder:text-neutral-500 h-12 rounded-xl focus:border-yellow-500/50 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300 resize-none"
                    />
                  </FormControl>
                  <FormMessage className="text-red-400" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="value"
              render={({ field }) => {
                const { onBlur, onChange, value, ...restField } = field
                return (
                  <FormItem>
                    <FormLabel className="text-neutral-200 font-medium flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-yellow-500" />
                      Valor
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          type="text"
                          inputMode="numeric"
                          placeholder="Ingrese el valor"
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

            <button
              type="submit"
              disabled={formStatus === "loading"}
              className="w-full h-12 bg-yellow-500 hover:bg-yellow-600 text-black font-bold rounded-xl transition-all duration-300 shadow-lg hover:shadow-yellow-500/25 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {formStatus === "loading" ? (
                <div className="flex items-center gap-2 justify-center">
                  <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                  <span>{isEditing ? "Actualizando..." : "Registrando..."}</span>
                </div>
              ) : isEditing ? (
                "Actualizar novedad"
              ) : (
                "Registrar"
              )}
            </button>

            {formStatus === "success" && (
              <div className="bg-green-950/30 border border-green-500/30 rounded-xl p-4">
                <div className="text-green-400 text-center font-bold">{formMsg}</div>
              </div>
            )}
            {formStatus === "error" && (
              <div className="bg-red-950/30 border border-red-500/30 rounded-xl p-4">
                <div className="text-red-400 text-center font-bold">{formMsg}</div>
              </div>
            )}
          </form>
        </Form>
      </div>
    </div>
  )
})

NoveltyForm.displayName = "NoveltyForm"
