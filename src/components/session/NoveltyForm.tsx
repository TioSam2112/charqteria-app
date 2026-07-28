"use client"

import { useForm } from "react-hook-form"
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

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors }
  } = useForm<NoveltyFormValues>({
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

  // Efecto para cargar datos al editar
  useEffect(() => {
    if (editingNovelty) {
      setValue("client", editingNovelty.client)
      setValue("population", editingNovelty.population)
      setValue("noveltyType", editingNovelty.noveltyType)
      setValue("detail", editingNovelty.detail)
      setValue("value", editingNovelty.value)
      setAmountDisplay(editingNovelty.value ? formatNumber(editingNovelty.value.toString()) : "");
    }
  }, [editingNovelty, setValue])

  // Efecto para resetear formulario tras éxito o error
  useEffect(() => {
    if ((formStatus === "success" || formStatus === "error") && !isEditing) {
      reset()
      setAmountDisplay("")
    }
  }, [formStatus, isEditing, reset])

  const onFormSubmit = useCallback(async (data: NoveltyFormValues) => {
    const formData = {
      ...data,
      value: Number(data.value),
    }

    if (isEditing) {
      await onUpdate(formData)
    } else {
      await onSubmit(formData)
    }
    // El reset se maneja en el useEffect o optimisticamente en el padre
  }, [isEditing, onUpdate, onSubmit])

  // Formateo del input de valor
  const onFormatInputValueHandler = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, "")
    const formatted = formatNumber(raw)
    setAmountDisplay(formatted)
    const numericValue = Number(raw)
    setValue("value", isNaN(numericValue) ? 0 : numericValue, { shouldValidate: true })
  }, [setValue])

  return (
    <div className="w-full max-w-2xl mx-auto mb-12">
      <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
          <FileText className="w-6 h-6 text-yellow-500" />
          {isEditing ? "Editar Novedad" : "Registrar Novedad"}
        </h2>

        <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
          {/* Registrador (Read Only) */}
          <div className="space-y-2">
            <label className="text-neutral-200 font-medium flex items-center gap-2 text-sm">
              <User className="w-4 h-4 text-yellow-500" />
              Registrador
            </label>
            <input
              value={registrador}
              disabled
              className="w-full bg-neutral-800 border border-neutral-700 text-white h-12 px-3 rounded-lg disabled:opacity-70 disabled:cursor-not-allowed focus:outline-none"
            />
          </div>

          {/* Cliente */}
          <div className="space-y-2">
            <label className="text-neutral-200 font-medium flex items-center gap-2 text-sm">
              <Users className="w-4 h-4 text-yellow-500" />
              Nombre del cliente
            </label>
            <input
              {...register("client")}
              placeholder="Ingrese el nombre del cliente"
              className="w-full bg-neutral-800 border border-neutral-700 text-white placeholder:text-neutral-500 h-12 px-3 rounded-lg focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-colors duration-200 outline-none"
            />
            {errors.client && <p className="text-red-400 text-xs">{errors.client.message}</p>}
          </div>

          {/* Población */}
          <div className="space-y-2">
            <label className="text-neutral-200 font-medium flex items-center gap-2 text-sm">
              <MapPin className="w-4 h-4 text-yellow-500" />
              Población
            </label>
            <div className="relative">
              <select
                {...register("population")}
                className="w-full bg-neutral-800 border border-neutral-700 text-white h-12 px-3 rounded-lg focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-colors duration-200 outline-none appearance-none cursor-pointer"
              >
                <option value="" className="bg-neutral-900 text-neutral-500">Seleccione una población</option>
                {route.map((pop) => (
                  <option key={pop} value={pop} className="bg-neutral-900 text-white">
                    {pop}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <svg className="w-4 h-4 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </div>
            </div>
            {errors.population && <p className="text-red-400 text-xs">{errors.population.message}</p>}
          </div>

          {/* Tipo de Novedad */}
          <div className="space-y-2">
            <label className="text-neutral-200 font-medium flex items-center gap-2 text-sm">
              <FileText className="w-4 h-4 text-yellow-500" />
              Tipo de novedad
            </label>
            <div className="relative">
              <select
                {...register("noveltyType")}
                className="w-full bg-neutral-800 border border-neutral-700 text-white h-12 px-3 rounded-lg focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-colors duration-200 outline-none appearance-none cursor-pointer"
              >
                <option value="" className="bg-neutral-900 text-neutral-500">Seleccione una opción</option>
                {noveltyTypes.map((novelty) => (
                  <option key={novelty.id} value={novelty.name} className="bg-neutral-900 text-white">
                    {novelty.name}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <svg className="w-4 h-4 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </div>
            </div>
            {errors.noveltyType && <p className="text-red-400 text-xs">{errors.noveltyType.message}</p>}
          </div>

          {/* Detalles */}
          <div className="space-y-2">
            <label className="text-neutral-200 font-medium flex items-center gap-2 text-sm">
              <MessageSquare className="w-4 h-4 text-yellow-500" />
              Detalles
            </label>
            <textarea
              {...register("detail")}
              placeholder="Describe la novedad"
              className="w-full bg-neutral-800 border border-neutral-700 text-white placeholder:text-neutral-500 h-24 px-3 py-2 rounded-lg focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-colors duration-200 outline-none resize-none"
            />
            {errors.detail && <p className="text-red-400 text-xs">{errors.detail.message}</p>}
          </div>

          {/* Valor */}
          <div className="space-y-2">
            <label className="text-neutral-200 font-medium flex items-center gap-2 text-sm">
              <DollarSign className="w-4 h-4 text-yellow-500" />
              Valor
            </label>
            <div className="relative">
              <input
                type="text"
                inputMode="numeric"
                placeholder="Ingrese el valor"
                value={amountDisplay}
                onChange={onFormatInputValueHandler}
                className="w-full bg-neutral-800 border border-neutral-700 text-white placeholder:text-neutral-500 h-12 pl-10 pr-3 rounded-lg focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-colors duration-200 outline-none"
              />
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <span className="text-yellow-500 font-medium">$</span>
              </div>
            </div>
            {errors.value && <p className="text-red-400 text-xs">{errors.value.message}</p>}
          </div>

          <button
            type="submit"
            disabled={formStatus === "loading"}
            className="w-full h-12 bg-yellow-500 hover:bg-yellow-600 text-black font-bold rounded-lg transition-colors duration-200 shadow-none disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {formStatus === "loading" ? (
              <>
                <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                <span>{isEditing ? "Actualizando..." : "Registrando..."}</span>
              </>
            ) : isEditing ? (
              "Actualizar novedad"
            ) : (
              "Registrar"
            )}
          </button>

          {formStatus === "success" && (
            <div className="bg-green-900/20 border border-green-800 rounded-lg p-4">
              <div className="text-green-400 text-center font-bold text-sm">{formMsg}</div>
            </div>
          )}
          {formStatus === "error" && (
            <div className="bg-red-900/20 border border-red-800 rounded-lg p-4">
              <div className="text-red-400 text-center font-bold text-sm">{formMsg}</div>
            </div>
          )}
        </form>
      </div>
    </div>
  )
})

NoveltyForm.displayName = "NoveltyForm"
