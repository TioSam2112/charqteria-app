"use client"

import React, { useEffect, useState, useCallback } from 'react'
import { useParams } from 'next/navigation'
import { Session, NoveltyOnSession } from '@/types/globals'
import Image from 'next/image'
import charqteriaLogo from '../../../../assets/logo-charqteria-blanco.png'
import { Share2 } from 'lucide-react'
import { Button } from '@/components/helpers/components/ui/button'
import { useSession } from '@/hooks/useSession'
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/helpers/components/ui/form'
import { Input } from '@/components/helpers/components/ui/input'
import useFetchingNovelties from '@/hooks/useFetchingNovelties'
import { auth } from '@/config/firebase.config'
import { getUserById } from '@/lib/repositories/auth-register'
import { useRouter } from 'next/navigation'
import useFetchingPopulations from '@/hooks/useFetchingPopulations'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

export default function SessionPage() {
  const { id } = useParams()
  const { session, isLoading, error, addNovelty, editNovelty, deleteNovelty } = useSession(id as string)
  const [shareUrl, setShareUrl] = useState('')
  const { novelties: noveltyTypes } = useFetchingNovelties();
  const [formStatus, setFormStatus] = useState<'idle'|'success'|'error'|'loading'>('idle');
  const [formMsg, setFormMsg] = useState('');
  const [editingNovelty, setEditingNovelty] = useState(null);
  const [registrador, setRegistrador] = useState('');
  const [selectedPopulation, setSelectedPopulation] = useState('');
  const [noveltiesByPopulation, setNoveltiesByPopulation] = useState<Record<string, NoveltyOnSession[]>>({});

  const form = useForm({
    defaultValues: {
      client: '',
      population: '',
      noveltyType: '',
      detail: '',
      value: '',
    },
  });

  useEffect(() => {
    setShareUrl(window.location.href)
  }, [])

  // Obtener nombre del registrador
  useEffect(() => {
    const fetchUser = async () => {
      if (auth.currentUser) {
        const userData = await getUserById(auth.currentUser.uid);
        setRegistrador((userData as any).name || '');
      }
    };
    fetchUser();
  }, []);

  // Agrupar novedades por población
  useEffect(() => {
    if (!session) return;
    const grouped: Record<string, any[]> = {};
    session.route.forEach(pop => {
      grouped[pop] = [];
    });
    (session.novelties || []).forEach(nov => {
      if (grouped[nov.population]) grouped[nov.population].push(nov);
    });
    setNoveltiesByPopulation(grouped);
  }, [session]);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      alert('Enlace copiado al portapapeles')
    } catch (err) {
      console.error('Error al copiar:', err)
    }
  }

  // Manejar submit
  const onSubmit = async (data: any) => {
    setFormStatus('loading');
    try {
      const noveltyData = {
        registrador,
        client: data.client,
        population: data.population,
        noveltyType: data.noveltyType,
        detail: data.detail,
        value: Number(data.value),
        createdAt: new Date().toISOString(),
      };
      await addNovelty(noveltyData);
      setFormStatus('success');
      setFormMsg('¡Novedad registrada exitosamente!');
      form.reset();
    } catch (e) {
      setFormStatus('error');
      setFormMsg('Error al registrar la novedad');
    }
    setTimeout(() => setFormStatus('idle'), 2000);
  };

  // Manejar edición
  const handleEdit = (novelty: any) => {
    setEditingNovelty(novelty.id);
    form.setValue('client', novelty.client);
    form.setValue('population', novelty.population);
    form.setValue('noveltyType', novelty.noveltyType);
    form.setValue('detail', novelty.detail);
    form.setValue('value', novelty.value);
  };
  const handleUpdate = async () => {
    if (!editingNovelty) return;
    setFormStatus('loading');
    try {
      await editNovelty(editingNovelty, {
        client: form.getValues('client'),
        population: form.getValues('population'),
        noveltyType: form.getValues('noveltyType'),
        detail: form.getValues('detail'),
        value: Number(form.getValues('value')),
      });
      setFormStatus('success');
      setFormMsg('¡Novedad actualizada!');
      setEditingNovelty(null);
      form.reset();
    } catch (e) {
      setFormStatus('error');
      setFormMsg('Error al actualizar la novedad');
    }
    setTimeout(() => setFormStatus('idle'), 2000);
  };

  // Manejar eliminación
  const handleDelete = async (id: string) => {
    await deleteNovelty(id);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen w-full bg-gradient-to-br from-neutral-950 via-neutral-900 to-black flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  if (error || !session) {
    return (
      <div className="min-h-screen w-full bg-gradient-to-br from-neutral-950 via-neutral-900 to-black flex items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-2xl font-bold mb-2">Sesión no encontrada</h1>
          <p>La sesión que buscas no existe o ha sido eliminada.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-neutral-950 via-neutral-900 to-black relative">
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-yellow-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl"></div>
      </div>

      <header className="top-0 left-0 right-0 z-50 backdrop-blur-xl bg-black/50 border-b border-white/10">
        <div className="container mx-auto px-2 sm:px-4">
          <div className="flex flex-col sm:flex-row items-center justify-between h-auto sm:h-20 gap-4 sm:gap-0 py-3 sm:py-0 overflow-x-auto">
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 w-full sm:w-auto">
              <Image
                src={charqteriaLogo}
                alt="Charqteria Logo"
                className="w-12 h-12 object-contain mb-2 sm:mb-0"
              />
              <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto">
                <div className="flex flex-col items-center min-w-[90px]">
                  <p className="text-neutral-400 text-xs sm:text-sm">Creador</p>
                  <p className="text-white font-medium text-xs sm:text-base">{session.creatorName}</p>
                </div>
                <div className="flex flex-col items-center min-w-[90px]">
                  <p className="text-neutral-400 text-xs sm:text-sm">Vehículo</p>
                  <p className="text-white font-medium text-xs sm:text-base">{session.vehicleName}</p>
                </div>
                <div className="flex flex-col items-center min-w-[90px]">
                  <p className="text-neutral-400 text-xs sm:text-sm">Monto Total</p>
                  <p className="text-white font-medium text-xs sm:text-base">
                    ${new Intl.NumberFormat('es-CL').format(session.amount)}
                  </p>
                </div>
                <div className="flex flex-col items-center min-w-[90px]">
                  <p className="text-neutral-400 text-xs sm:text-sm">Ruta</p>
                  <div className="flex items-center flex-wrap justify-center">
                    {session.route.map((location, index) => (
                      <span key={location} className="text-white font-medium text-xs sm:text-base">
                        {index > 0 && <span className="text-neutral-400 mx-1">→</span>}
                        {location}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <Button
              onClick={handleShare}
              className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-4 py-2 rounded-xl flex items-center gap-2 cursor-pointer w-full sm:w-auto justify-center"
            >
              <Share2 className="w-4 h-4" />
              Compartir Sesión
            </Button>
          </div>
        </div>
      </header>

      <main className="pt-24">
        <div className="container mx-auto px-4">
          {/* Formulario de novedades */}
          <div className="w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl mx-auto mb-8 sm:mb-12">
            <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-6 md:p-8 shadow-2xl">
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">Registrar Novedad</h2>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(editingNovelty ? handleUpdate : onSubmit)} className="space-y-6">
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
                          {session.route.map(pop => (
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
                  <FormField control={form.control} name="value" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-neutral-200 font-medium">Valor</FormLabel>
                      <FormControl>
                        <Input placeholder="Ingrese el valor" type="number" {...field} className="bg-black/50 border-neutral-700 text-white h-12 rounded-xl" />
                      </FormControl>
                      <FormMessage className="text-red-400" />
                    </FormItem>
                  )} />
                  <button type="submit" disabled={formStatus==='loading'} className="w-full h-12 bg-yellow-500 hover:bg-yellow-600 text-black font-bold rounded-xl mt-4">
                    {editingNovelty ? 'Actualizar novedad' : 'Registrar'}
                  </button>
                  {formStatus==='success' && <div className="text-green-400 text-center font-bold">{formMsg}</div>}
                  {formStatus==='error' && <div className="text-red-400 text-center font-bold">{formMsg}</div>}
                </form>
              </Form>
            </div>
          </div>

          {/* Lista de novedades por población */}
          <div className="mt-12">
            <h2 className="text-3xl font-bold text-white text-center mb-8">Novedades por población</h2>
            {session.route.map((pop: string) => (
              <div key={pop} className="mb-10">
                <h3 className="text-xl font-bold text-yellow-500 mb-4">Novedades población {pop}</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  {(noveltiesByPopulation[pop]||[]).length === 0 && (
                    <div className="text-neutral-400">No hay novedades registradas para esta población.</div>
                  )}
                  {(noveltiesByPopulation[pop]||[]).map((nov: NoveltyOnSession) => (
                    <div key={nov.id} className="bg-white/10 border border-white/20 rounded-xl p-3 sm:p-4 md:p-5 shadow-lg flex flex-col gap-1 sm:gap-2 text-xs sm:text-sm">
                      <div><span className="font-bold text-white">Registrador:</span> <span className="text-neutral-200">{nov.registrador}</span></div>
                      <div><span className="font-bold text-white">Cliente:</span> <span className="text-neutral-200">{nov.client}</span></div>
                      <div><span className="font-bold text-white">Novedad:</span> <span className="text-neutral-200">{nov.noveltyType}</span></div>
                      <div><span className="font-bold text-white">Valor:</span> <span className="text-neutral-200">${Number(nov.value).toLocaleString('es-CO')}</span></div>
                      <div><span className="font-bold text-white">Detalle:</span> <span className="text-neutral-200">{nov.detail}</span></div>
                      <div><span className="font-bold text-white">Fecha y hora:</span> <span className="text-neutral-200">{format(new Date(nov.createdAt), "dd/MM/yyyy HH:mm", { locale: es })}</span></div>
                      <div className="flex gap-1 sm:gap-2 mt-1 sm:mt-2">
                        <button onClick={()=>handleEdit(nov)} className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-2 sm:px-4 py-1 sm:py-2 rounded-xl text-xs sm:text-sm">Editar</button>
                        <button onClick={()=>handleDelete(nov.id)} className="bg-red-600 hover:bg-red-700 text-white font-bold px-2 sm:px-4 py-1 sm:py-2 rounded-xl text-xs sm:text-sm">Eliminar</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
