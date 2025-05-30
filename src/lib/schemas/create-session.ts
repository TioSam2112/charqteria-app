import * as z from "zod";

export const createSessionSchema = z.object({
  creatorName: z.string().min(1, "El nombre del creador es obligatorio"),
  vehicleName: z.string().min(1, "El ID del vehículo es obligatorio"),
  route: z.array(z.string()).min(1, "La ruta es obligatoria"), // actualizado a array de strings
  amount: z.coerce.number({ invalid_type_error: "El monto debe ser un número" }).positive("El monto debe ser mayor a cero"),
});

export type CreateSessionFormValues = z.infer<typeof createSessionSchema>;