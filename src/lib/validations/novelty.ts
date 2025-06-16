import * as z from "zod"

export const noveltyFormSchema = z.object({
  client: z.string().min(1, "El nombre del cliente es requerido"),
  population: z.string().min(1, "La población es requerida"),
  noveltyType: z.string().min(1, "El tipo de novedad es requerido"),
  detail: z.string().min(1, "El detalle es requerido"),
  value: z.number().optional(),
})

export type NoveltyFormValues = z.infer<typeof noveltyFormSchema> 