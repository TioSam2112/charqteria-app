"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/helpers/components/ui/form";
import { Input } from "@/components/helpers/components/ui/input";
import { Button } from "@/components/helpers/components/ui/button";
import { populationSchema, type PopulationFormValues } from "@/lib/schemas/population";
import usePopulations from "@/hooks/usePopulations";

const NewPopulationPage = () => {
  const router = useRouter();
  const { createPopulation } = usePopulations();
  const [error, setError] = useState("");

  const form = useForm<PopulationFormValues>({
    resolver: zodResolver(populationSchema),
    defaultValues: {
      name: "",
    }
  });

  const onSubmit = async (data: PopulationFormValues) => {
    try {
      await createPopulation(data);
      router.push("/admin/populations");
    } catch (error: any) {
      setError(error.message);
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Crear nueva población</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nombre de la población</FormLabel>
                <FormControl>
                  <Input placeholder="Nombre de la población" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit">Crear</Button>
          <Button variant="secondary" onClick={() => router.back()}>
            Cancelar
          </Button>
        </form>
      </Form>
    </div>
  );
}

export default NewPopulationPage;