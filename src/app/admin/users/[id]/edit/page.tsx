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
  FormMessage,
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
  rol: z.enum(["admin", "ruta", "control_cambios"]),
});

export default function EditUserPage({ params }: { params: { id: string } }) {
  const id = React.use(params).id;
  const router = useRouter();
  const { updateUser, getUser } = useRegister();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isInitialLoad, setIsInitialLoad] = useState(true)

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
      if (!isInitialLoad) return;

      try {
        const userData = await getUser(id);
        form.reset({
          username: userData.email,
          password: userData.password,
          rol: userData.rol,
        });
        setIsInitialLoad(false)
      } catch (error: unknown) {
        if (error instanceof Error) {
          setError("Error al cargar usuario: " + error.message);
        } else {
          setError("Error desconocido al cargar usuario");
        }
      }
    };
    loadUser();
  }, [id, form, getUser, isInitialLoad]);

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    setLoading(true);
    setError("");
    try {
      await updateUser(id, data.username, data.password, data.rol);
      router.push("/admin/users");
    } catch (error: unknown) {
      if (error instanceof Error && error.message.includes("vuelve a iniciar sesión")) {
        // Si necesita reautenticación, redirigir al login
        router.push("/login?redirect=/admin/users/" + id + "/edit");
      } else if (error instanceof Error) {
        setError(error.message || "Error al actualizar usuario");
      } else {
        setError("Error desconocido al actualizar usuario");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-black">
      <div className="p-6 max-w-2xl mx-auto">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Editar usuario</h1>
            <p className="text-neutral-400">Modifica la información del usuario</p>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="username"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-neutral-200 font-medium">Correo electrónico</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="correo@ejemplo.com"
                        {...field}
                        className="bg-black/50 border-neutral-700 text-white placeholder:text-neutral-500 h-12 rounded-xl focus:border-yellow-500/50 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300"
                      />
                    </FormControl>
                    <FormMessage className="text-red-400" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-neutral-200 font-medium">Contraseña</FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        placeholder="Contraseña"
                        {...field}
                        className="bg-black/50 border-neutral-700 text-white placeholder:text-neutral-500 h-12 rounded-xl focus:border-yellow-500/50 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300"
                      />
                    </FormControl>
                    <FormMessage className="text-red-400" />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="rol"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-neutral-200 font-medium">Rol del usuario</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger className="bg-black/50 border-neutral-700 text-white h-12 rounded-xl focus:border-yellow-500/50 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300">
                          <SelectValue placeholder="Seleccionar rol" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="bg-black/90 border-neutral-700 backdrop-blur-xl cursor-pointer">
                        <SelectItem value="admin" className="text-white hover:bg-yellow-500/20">Administrador</SelectItem>
                        <SelectItem value="ruta" className="text-white hover:bg-yellow-500/20">Ruta</SelectItem>
                        <SelectItem value="control_cambios" className="text-white hover:bg-yellow-500/20">Control de Cambios</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage className="text-red-400" />
                  </FormItem>
                )}
              />

              <div className="flex gap-4 pt-4">
                <Button
                  type="submit"
                  disabled={loading}
                  className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-3 rounded-xl transition-all duration-300 cursor-pointer"
                >
                  Guardar cambios
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.push("/admin/users")}
                  className="border-white/20 text-black hover:bg-white/10 hover:text-white px-8 py-3 rounded-xl transition-all duration-300 cursor-pointer"
                >
                  Cancelar
                </Button>
              </div>
            </form>
          </Form>

          {error && (
            <div className="mt-6 bg-red-950/30 border border-red-500/30 rounded-xl p-4">
              <p className="text-red-400 text-sm">{error}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
