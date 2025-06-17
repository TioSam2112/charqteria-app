"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import type { NoveltyOnSession } from "@/types/globals"
import { useSession } from "@/hooks/useSession"
import { auth } from "@/config/firebase.config"
import { getUserById } from "@/lib/repositories/auth-register"
import useFetchingNovelties from "@/hooks/useFetchingNovelties"
import { SessionHeader } from "@/components/session/SessionHeader"
import { NoveltyForm } from "@/components/session/NoveltyForm"
import { NoveltiesByPopulation } from "@/components/session/NoveltiesByPopulation"
import { SessionSummary } from "@/components/session/SessionSummary"

export default function SessionPage() {
  const { id } = useParams()
  const router = useRouter()
  const { session, isLoading, error, addNovelty, editNovelty, deleteNovelty } = useSession(id as string)
  const [shareUrl, setShareUrl] = useState("")
  const { novelties: noveltyTypes } = useFetchingNovelties()
  const [formStatus, setFormStatus] = useState<"idle" | "success" | "error" | "loading">("idle")
  const [formMsg, setFormMsg] = useState("")
  const [editingNovelty, setEditingNovelty] = useState<NoveltyOnSession | null>(null)
  const [registrador, setRegistrador] = useState("")
  const [noveltiesByPopulation, setNoveltiesByPopulation] = useState<Record<string, NoveltyOnSession[]>>({})

  useEffect(() => {
    // Verificar si el usuario está autenticado
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (!user) {
        // Si no está autenticado, redirigir al login con la URL de preview si no es el creador
        const redirectPath =
          session && session.creatorId !== undefined && auth.currentUser?.uid !== session.creatorId
            ? `/shared-session/${id}`
            : `/session/${id}`
        router.push(`/?redirectTo=${encodeURIComponent(redirectPath)}`)
      }
    })
    return () => unsubscribe()
  }, [router, id, session])

  // Verificar si la sesión está completada
  useEffect(() => {
    if (session?.status === "completed") {
      // Cerrar sesión y redirigir al login
      auth.signOut()
      router.push("/")
    }
  }, [session, router])

  useEffect(() => {
    setShareUrl(window.location.href)
  }, [])

  // Obtener nombre del registrador
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (user) {
        const userData = await getUserById(user.uid)
        setRegistrador((userData as any).name || "")
      } else {
        setRegistrador("")
      }
    })

    return () => unsubscribe()
  }, [])

  // Agrupar novedades por población
  useEffect(() => {
    if (!session) return
    const grouped: Record<string, any[]> = {}
    session.route.forEach((pop) => {
      grouped[pop] = []
    })
    ;(session.novelties || []).forEach((nov) => {
      if (grouped[nov.population]) grouped[nov.population].push(nov)
    })
    setNoveltiesByPopulation(grouped)
  }, [session])

  // Redirigir a la preview si el usuario autenticado no es el creador ni participante
  useEffect(() => {
    if (
      session &&
      auth.currentUser &&
      session.creatorId !== auth.currentUser.uid &&
      !session.participants?.some((p: any) => p.id === auth.currentUser?.uid)
    ) {
      router.push(`/shared-session/${id}`)
    }
  }, [session, id, router])

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      alert("Enlace copiado al portapapeles")
    } catch (err) {
      console.error("Error al copiar:", err)
    }
  }

  // Manejar submit
  const onSubmit = async (data: any) => {
    setFormStatus("loading")
    try {
      const noveltyData = {
        registrador,
        client: data.client,
        population: data.population,
        noveltyType: data.noveltyType,
        detail: data.detail,
        value: Number(data.value),
        createdAt: new Date().toISOString(),
      }
      await addNovelty(noveltyData)
      setFormStatus("success")
      setFormMsg("¡Novedad registrada exitosamente!")
    } catch (e) {
      setFormStatus("error")
      setFormMsg("Error al registrar la novedad")
    }
    setTimeout(() => setFormStatus("idle"), 2000)
  }

  // Manejar edición
  const handleEdit = (novelty: NoveltyOnSession) => {
    setEditingNovelty(novelty)
  }

  const handleUpdate = async (data: any) => {
    if (!editingNovelty) return
    setFormStatus("loading")
    try {
      await editNovelty(editingNovelty.id, {
        ...data,
        value: Number(data.value),
        updatedAt: new Date().toISOString(),
      })
      setFormStatus("success")
      setFormMsg("¡Novedad actualizada exitosamente!")
      setEditingNovelty(null)
    } catch (e) {
      setFormStatus("error")
      setFormMsg("Error al actualizar la novedad")
    }
    setTimeout(() => setFormStatus("idle"), 2000)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen w-full bg-gradient-to-br from-neutral-950 via-neutral-900 to-black flex items-center justify-center">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 border-2 border-yellow-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-white">Cargando sesión...</p>
          </div>
        </div>
      </div>
    )
  }

  if (error || !session) {
    return (
      <div className="min-h-screen w-full bg-gradient-to-br from-neutral-950 via-neutral-900 to-black flex items-center justify-center">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 text-center">
          <h1 className="text-2xl font-bold text-white mb-2">Sesión no encontrada</h1>
          <p className="text-neutral-400">La sesión que buscas no existe o ha sido eliminada.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-neutral-950 via-neutral-900 to-black relative">
      {/* Elementos decorativos de fondo */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-yellow-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl"></div>
      </div>

      <SessionHeader session={session} onShare={handleShare} />

      <main className="pt-24 relative z-10">
        <div className="container mx-auto px-4 h-full">
          <NoveltyForm
            registrador={registrador}
            route={session.route}
            noveltyTypes={noveltyTypes}
            onSubmit={onSubmit}
            onUpdate={handleUpdate}
            isEditing={!!editingNovelty}
            editingNovelty={editingNovelty}
            formStatus={formStatus}
            formMsg={formMsg}
          />

          <NoveltiesByPopulation
            route={session.route}
            noveltiesByPopulation={noveltiesByPopulation}
            onEdit={handleEdit}
            onDelete={deleteNovelty}
          />

          <SessionSummary initialAmount={session.amount} novelties={session.novelties || []} />
        </div>
      </main>
    </div>
  )
}
