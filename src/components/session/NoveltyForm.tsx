import { useForm } from "react-hook-form"
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/helpers/components/ui/form'
import { Input } from '@/components/helpers/components/ui/input'
import { Novelty, NoveltyOnSession } from '@/types/globals'
import { useEffect } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { noveltyFormSchema, type NoveltyFormValues } from "@/lib/validations/novelty"

interface NoveltyFormProps {
  registrador: string
  route: string[]
  noveltyTypes: Novelty[]
  onSubmit: (data: any) => Promise<void>
  onUpdate: (data: any) => Promise<void>
  isEditing: boolean
  editingNovelty: NoveltyOnSession | null
  formStatus: 'idle'|'success'|'error'|'loading'
  formMsg: string
}

export const NoveltyForm = ({
  registrador,
  route,
  noveltyTypes,
  onSubmit,
  onUpdate,
  isEditing,
  editingNovelty,
  formStatus,
  formMsg
}: NoveltyFormProps) => {
  const form = useForm<NoveltyFormValues>({
    resolver: zodResolver(noveltyFormSchema),
    defaultValues: {
      client: '',
      population: '',
      noveltyType: '',
      detail: '',
      value: undefined,
    },
  });

  useEffect(() => {
    if (editingNovelty) {
      form.setValue('client', editingNovelty.client);
      form.setValue('population', editingNovelty.population);
      form.setValue('noveltyType', editingNovelty.noveltyType);
      form.setValue('detail', editingNovelty.detail);
      form.setValue('value', editingNovelty.value);
    }
  }, [editingNovelty, form]);

  const handleSubmit = async (data: NoveltyFormValues) => {
    const formData = {
      ...data,
      value: Number(data.value)
    };
    
    if (isEditing) {
      await onUpdate(formData);
    } else {
      await onSubmit(formData);
    }
    form.reset();
  };

  return (
    <div className="w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl mx-auto mb-8 sm:mb-12">
      <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl">
        <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">Registrar Novedad</h2>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            <FormItem>
              <FormLabel className="text-neutral-200 font-medium">Registrador</FormLabel>
              <FormControl>
                <Input value={registrador} disabled className="bg-black/50 border-neutral-700 text-white h-12 rounded-xl" />
              </FormControl>
            </FormItem>
            <FormField control={form.control} name="client" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-neutral-200 font-medium">Nombre del cliente</FormLabel>
                <FormControl>
                  <Input placeholder="Ingrese el nombre del cliente" {...field} className="bg-black/50 border-neutral-700 text-white h-12 rounded-xl" />
                </FormControl>
                <FormMessage className="text-red-400" />
              </FormItem>
            )} />
            <FormField control={form.control} name="population" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-neutral-200 font-medium">Población</FormLabel>
                <FormControl>
                  <select {...field} className="w-full rounded-xl border border-neutral-700 bg-black/50 px-4 py-3 text-white h-12">
                    <option value="">Seleccione una población</option>
                    {route.map(pop => (
                      <option key={pop} value={pop}>{pop}</option>
                    ))}
                  </select>
                </FormControl>
                <FormMessage className="text-red-400" />
              </FormItem>
            )} />
            <FormField control={form.control} name="noveltyType" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-neutral-200 font-medium">Tipo de novedad</FormLabel>
                <FormControl>
                  <select {...field} className="w-full rounded-xl border border-neutral-700 bg-black/50 px-4 py-3 text-white h-12">
                    <option value="">Seleccione una opción</option>
                    {noveltyTypes.map(n => (
                      <option key={n.id} value={n.name}>{n.name}</option>
                    ))}
                  </select>
                </FormControl>
                <FormMessage className="text-red-400" />
              </FormItem>
            )} />
            <FormField control={form.control} name="detail" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-neutral-200 font-medium">Detalles</FormLabel>
                <FormControl>
                  <Input placeholder="Describe la novedad" {...field} className="bg-black/50 border-neutral-700 text-white h-12 rounded-xl" />
                </FormControl>
                <FormMessage className="text-red-400" />
              </FormItem>
            )} />
            <FormField
              control={form.control}
              name="value"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-neutral-200 font-medium">Valor</FormLabel>
                  <FormControl>
                    <Input
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      placeholder="Ingrese el valor"
                      {...field}
                      value={field.value || ''}
                      onChange={(e) => {
                        const value = e.target.value.replace(/[^0-9]/g, '');
                        field.onChange(value ? Number(value) : undefined);
                      }}
                      className="bg-black/50 border-neutral-700 text-white placeholder:text-neutral-500"
                    />
                  </FormControl>
                  <FormMessage className="text-red-400" />
                </FormItem>
              )}
            />
            <button type="submit" disabled={formStatus==='loading'} className="w-full h-12 bg-yellow-500 hover:bg-yellow-600 text-black font-bold rounded-xl mt-4">
              {isEditing ? 'Actualizar novedad' : 'Registrar'}
            </button>
            {formStatus==='success' && <div className="text-green-400 text-center font-bold">{formMsg}</div>}
            {formStatus==='error' && <div className="text-red-400 text-center font-bold">{formMsg}</div>}
          </form>
        </Form>
      </div>
    </div>
  )
} 