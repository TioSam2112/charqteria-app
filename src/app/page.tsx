"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import useLogin from "@/hooks/auth-register";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/helpers/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/helpers/components/ui/form";
import { Input } from "@/components/helpers/components/ui/input";

const formSchema = z.object({
  username: z.string().email(),
  password: z.string().min(6),
});

export default function Home() {
  const router = useRouter();
  const { authenticateAndFetchUserRole } = useLogin();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    setLoading(true);
    setError(""); // Reinicia el error antes de un nuevo intento
    try {
      // Autenticación y validación de rol
      const { rol } = await authenticateAndFetchUserRole(data.username, data.password);
      console.log("Usuario logueado:", data.username);

      // Redirección basada en el rol
      if (rol === "admin") {
        router.push('/admin'); // Redirigir a la página de admin
      } else {
        router.push('/create-session'); // Redirigir a la página de usuario normal
      }
    } catch (error) {
      console.error("Error durante el inicio de sesión:", error);
      setError("Usuario o contraseña incorrectos.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen items-center justify-center">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <FormField
            control={form.control}
            name="username"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Ingrese su nombre de usuario</FormLabel>
                <FormControl>
                  <Input className="w-2xl" placeholder="Nombre de usuario..." {...field} />
                </FormControl>
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Ingrese su contraseña</FormLabel>
                <FormControl>
                  <Input placeholder="Contraseña..." type="password" {...field} />
                </FormControl>
              </FormItem>
            )}
          />
          {error && <p className="text-red-600">{error}</p>} {/* Mensaje de error */}
          {loading && <p>Cargando...</p>} {/* Indicador de carga */}
          <Button className="cursor-pointer" type="submit">Iniciar Sesión</Button>
        </form>
      </Form>
    </div>
  );
}