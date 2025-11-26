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
      <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6">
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
                  className="bg-neutral-800 border-neutral-700 text-white h-12 rounded-lg disabled:opacity-70 disabled:cursor-not-allowed"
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
                      className="bg-neutral-800 border-neutral-700 text-white placeholder:text-neutral-500 h-12 rounded-lg focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-colors duration-200"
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
                      <SelectTrigger className="bg-neutral-800 border-neutral-700 text-white h-12 rounded-lg focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-colors duration-200">
                        <SelectValue placeholder="Seleccione una población" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-neutral-900 border-neutral-700">
                      {route.map((pop) => (
                        <SelectItem
                          key={pop}
                          value={pop}
                          className="text-white hover:bg-neutral-800 cursor-pointer focus:bg-neutral-800 focus:text-white"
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
                      <SelectTrigger className="bg-neutral-800 border-neutral-700 text-white h-12 rounded-lg focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-colors duration-200">
                        <SelectValue placeholder="Seleccione una opción" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-neutral-900 border-neutral-700 w-full">
                      {noveltyTypes.map((novelty) => (
                        <SelectItem
                          key={novelty.id}
                          value={novelty.name}
                          className="text-white hover:bg-neutral-800 cursor-pointer focus:bg-neutral-800 focus:text-white"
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
                      className="bg-neutral-800 border-neutral-700 text-white placeholder:text-neutral-500 h-12 rounded-lg focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-colors duration-200 resize-none"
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
                          className="bg-neutral-800 border-neutral-700 text-white placeholder:text-neutral-500 h-12 rounded-lg pl-12 focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-colors duration-200"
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
              className="w-full h-12 bg-yellow-500 hover:bg-yellow-600 text-black font-bold rounded-lg transition-colors duration-200 shadow-none disabled:opacity-70 disabled:cursor-not-allowed"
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
              <div className="bg-green-900/20 border border-green-800 rounded-lg p-4">
                <div className="text-green-400 text-center font-bold">{formMsg}</div>
              </div>
            )}
            {formStatus === "error" && (
              <div className="bg-red-900/20 border border-red-800 rounded-lg p-4">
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
