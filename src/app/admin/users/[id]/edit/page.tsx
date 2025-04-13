"use client";

import React, { useState, useEffect } from "react";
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
  username: z.string().email(),
  password: z.string().min(6),
  rol: z.enum(["admin", "ruta"]),
});

export default function EditUserPage({ params }: { params: { id: string } }) {
  const id = React.use(params).id;
  const router = useRouter();
  const { updateUser, getUser } = useRegister();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      password: "",
      rol: "ruta",
    },
  });

  useEffect(() => {
    const loadUser = async () => {
      try {
        const userData = await getUser(id);
        form.reset({
          username: userData.user,
          password: userData.password,
          rol: userData.rol,
        });
      } catch (error) {
        setError("Error al cargar usuario", error);
      }
    };
    loadUser();
  }, [id, form, getUser]);

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    setLoading(true);
    setError("");
    try {
      await updateUser(id, data.username, data.password, data.rol);
      router.push("/admin/users");
    } catch (error: any) {
      if (error.message.includes("vuelve a iniciar sesión")) {
        // Si necesita reautenticación, redirigir al login
        router.push("/login?redirect=/admin/users/" + id + "/edit");
      } else {
        setError(error.message || "Error al actualizar usuario");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Editar usuario</h1>
      <div className="max-w-md">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="username"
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
                    <Input
                      type="password"
                      placeholder="Contraseña"
                      {...field}
                    />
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
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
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

            {loading && (
              <p className="text-blue-600">Actualizando usuario...</p>
            )}

            <div className="flex gap-4">
              <Button type="submit" disabled={loading}>
                Actualizar Usuario
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => router.push("/admin/users")}
              >
                Cancelar
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
