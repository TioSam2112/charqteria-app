"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import useRegister from "@/hooks/useRegister";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/helpers/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/helpers/components/ui/form";
import { Input } from "@/components/helpers/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/helpers/components/ui/select";

const formSchema = z.object({
  name: z.string().min(1, "Nombre es requerido"),
  email: z.string().email(),
  password: z.string().min(6),
  rol: z.enum(["admin", "ruta"]),
});

const CreateNewUserPage = () => {
  const router = useRouter();
  const { registerUser } = useRegister();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rol: "ruta",
    },
  });

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    setLoading(true);
    setError("");
    try {
      await registerUser(data.name, data.email, data.password, data.rol);
      router.push("/admin/users"); // Redirigir a la lista de usuarios después del registro
    } catch (error: any) {
      console.error("Error durante el registro:", error);
      setError(error.message || "Error al registrar usuario");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Crear nuevo usuario</h1>
      <div className="max-w-md">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nombre y apellido</FormLabel>
                  <FormControl>
                    <Input placeholder="Nombre completo" {...field} />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Correo electrónico</FormLabel>
                  <FormControl>
                    <Input placeholder="correo@ejemplo.com" {...field} />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Contraseña</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="Contraseña" {...field} />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="rol"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Rol del usuario</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar rol" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="admin">Administrador</SelectItem>
                      <SelectItem value="ruta">Ruta</SelectItem>
                    </SelectContent>
                  </Select>
                </FormItem>
              )}
            />
            {error && <p className="text-red-600">{error}</p>}
            {loading && <p>Registrando usuario...</p>}
            <Button type="submit" disabled={loading}>
              Registrar Usuario
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default CreateNewUserPage;