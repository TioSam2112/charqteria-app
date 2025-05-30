import * as z from "zod";

export const populationSchema = z.object({
  name: z.string().min(2, "El nombre de la población debe tener al menos 2 caracteres")
});

export type PopulationFormValues = z.infer<typeof populationSchema>;