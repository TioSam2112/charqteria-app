import * as z from "zod";

export const vehicleSchema = z.object({
  plate: z.string().min(6, "La placa debe tener al menos 6 caracteres"),
  brand: z.string().min(2, "La marca debe tener al menos 2 caracteres"),
  model: z.string().min(2, "El modelo debe tener al menos 2 caracteres"),
  year: z.number()
    .min(1900, "Año inválido")
    .max(new Date().getFullYear() + 1, "Año inválido"),
  status: z.enum(["active", "maintenance", "inactive"]),
});

export type VehicleFormValues = z.infer<typeof vehicleSchema>;
