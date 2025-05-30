"use client";

import React, { useEffect, useState } from "react";
import { auth } from "@/config/firebase.config";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  Form,
  FormControl,
  FormField,
  FormLabel,
  FormItem,
} from "@/components/helpers/components/ui/form";
import { Input } from "@/components/helpers/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/helpers/components/ui/select";
import { Button } from "@/components/helpers/components/ui/button";
import {
  createSessionSchema,
  type CreateSessionFormValues,
} from "@/lib/schemas/create-session";
import { getUserById } from "@/lib/repositories/auth-register";
import useFetchingVehicles from "@/hooks/useFetchingVehicles";
import useFetchingPopulations from "@/hooks/useFetchingPopulations";
import { formatNumber } from "@/utils";

const CreateSessionPage = () => {
  const [amountDisplay, setAmountDisplay] = useState("");
  const { vehicles } = useFetchingVehicles();
  const { populations } = useFetchingPopulations();
  const form = useForm<CreateSessionFormValues>({
    resolver: zodResolver(createSessionSchema),
    defaultValues: {
      creatorName: "",
      vehicleName: "",
      route: [],
      amount: 0,
    },
  });

  const onFormatInputValueHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
      // Solo permitir números
      const raw = e.target.value.replace(/\D/g, "");
      const formatted = formatNumber(raw);
      setAmountDisplay(formatted);
      // Actualiza el valor numérico en el formulario
      const numericValue = Number(raw);
      form.setValue("amount", isNaN(numericValue) ? 0 : numericValue);
  };

  useEffect(() => {
    const fetchUserName = async () => {
      if (auth.currentUser) {
        try {
          const userData = await getUserById(auth.currentUser.uid);
          form.setValue(
            "creatorName",
            (userData as { id: string; name: string }).name
          );
        } catch (error) {
          console.error("Error fetching user data:", error);
        }
      }
    };
    fetchUserName();
  }, [form]);

  return (
    <>
      <div className="h-screen">
        <div className="flex items-center justify-center h-full w-full">
          <Form {...form}>
            <form className="space-y-8">
              <FormField
                control={form.control}
                name="creatorName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nombre del creador</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Ingrese el nombre del creador"
                        disabled
                        {...field}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="vehicleName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Selecciona el vehículo</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Seleccione un vehículo" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {vehicles.map((vehicle) => (
                          <SelectItem key={vehicle.id} value={vehicle.id}>
                            {`${vehicle.brand} ${vehicle.model} ${vehicle.plate}`}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="route"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Seleccione su ruta</FormLabel>
                    <FormControl>
                      <Select
                        onValueChange={(value) => field.onChange([value])}
                        defaultValue={field.value[0]}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Seleccione su ruta" />
                        </SelectTrigger>
                        <SelectContent>
                          {populations.map(
                            (population: { id: string; name: string }) => (
                              <SelectItem
                                key={population.id}
                                value={population.id}
                              >
                                {population.name}
                              </SelectItem>
                            )
                          )}
                        </SelectContent>
                      </Select>
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => {
                  const { onBlur, onChange, value, ...restField } = field;
                  return (
                    <FormItem>
                      <FormLabel>Ingrese el monto total de la ruta</FormLabel>
                      <FormControl>
                        <Input
                          type="text"
                          placeholder="Ingrese el monto total de la venta"
                          value={amountDisplay}
                          {...restField}
                          onChange={onFormatInputValueHandler}
                          onBlur={onBlur}
                        />
                      </FormControl>
                    </FormItem>
                  );
                }}
              />
              <Button type="submit">Crear sesión</Button>
            </form>
          </Form>
        </div>
      </div>
    </>
  );
};

export default CreateSessionPage;
