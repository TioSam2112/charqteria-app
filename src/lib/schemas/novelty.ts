import { z } from "zod"

export const noveltyTypeEnum = {
  ADDITION: "Adición a venta",
  NEUTRAL: "Registro informativo",
  DISCOUNT: "Descuento en venta",
} as const

export const noveltySchema = z.object({
  name: z.string().min(1, "El nombre es requerido"),
  type: z.enum([
    noveltyTypeEnum.ADDITION,
    noveltyTypeEnum.NEUTRAL,
    noveltyTypeEnum.DISCOUNT,
  ], {
    required_error: "El tipo de novedad es requerido",
  }),
})

export type NoveltyFormValues = z.infer<typeof noveltySchema> 