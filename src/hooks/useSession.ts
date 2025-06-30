import { useState, useEffect, useCallback, useRef } from "react"
import { useRouter } from "next/navigation"
import { doc, onSnapshot, updateDoc, deleteDoc, arrayUnion } from "firebase/firestore"
import { db } from "@/config/firebase.config"
import { Session, NoveltyOnSession } from "@/types/globals"
import { v4 as uuidv4 } from "uuid"
import { auth } from "@/config/firebase.config"
import {
  addPendingNovelty,
  getPendingNoveltiesBySession,
  deletePendingNovelty,
  cacheSession,
  getCachedSession,
} from "@/lib/indexedDB"

export const useSession = (sessionId: string) => {
  const router = useRouter()
  const [session, setSession] = useState<Session | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)
  const [isOnline, setIsOnline] = useState(true)
  const [isOfflineCache, setIsOfflineCache] = useState(false)
  const [isCompletingSession, setIsCompletingSession] = useState(false)

  const updateSessionStateAndCache = useCallback(
    (sessionData: Session) => {
      setSession(sessionData)
      cacheSession(sessionData)
    },
    [sessionId]
  )

  useEffect(() => {
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)
    window.addEventListener("online", handleOnline)
    window.addEventListener("offline", handleOffline)
    setIsOnline(navigator.onLine)
    return () => {
      window.removeEventListener("online", handleOnline)
      window.removeEventListener("offline", handleOffline)
    }
  }, [])

  useEffect(() => {
    const syncPendingNovelties = async () => {
      if (isOnline && sessionId) {
        const pendingNovelties = await getPendingNoveltiesBySession(sessionId)
        if (pendingNovelties.length > 0) {
          const sessionRef = doc(db, "sessions", sessionId)
          const noveltiesToSync = pendingNovelties.map((n: NoveltyOnSession) => {
            const { isPending, ...rest } = n
            return rest
          })
          await updateDoc(sessionRef, {
            novelties: arrayUnion(...noveltiesToSync),
          })
          for (const novelty of pendingNovelties) {
            await deletePendingNovelty(novelty.id)
          }
        }
      }
    }
    syncPendingNovelties()
  }, [isOnline, sessionId])

  useEffect(() => {
    if (!sessionId) return
    let unsubscribe: () => void = () => {}
    let triedFirestore = false
    let loadedFromCache: boolean = false
    let isLoggingOut = false

    const initializeSession = async () => {
      try {
        const cached = await getCachedSession(sessionId)
        if (cached) {
          setSession(cached)
          setIsOfflineCache(!isOnline)
          loadedFromCache = true
        }
      } catch (e) {
        // No hacer nada, solo fallback
      } finally {
        setIsLoading(false)
      }

      const sessionRef = doc(db, "sessions", sessionId)
      unsubscribe = onSnapshot(
        sessionRef as any,
        async (docSnap: any) => {
          if (isLoggingOut) return // Evitar bucle
          triedFirestore = true
          if (docSnap.exists()) {
            let sessionData = { id: docSnap.id, ...docSnap.data() } as Session
            const pendingNovelties = await getPendingNoveltiesBySession(sessionId)
            if (pendingNovelties.length > 0) {
              const combinedNovelties = [...(sessionData.novelties || [])]
              pendingNovelties.forEach((pn: NoveltyOnSession) => {
                if (!combinedNovelties.some((cn) => cn.id === pn.id)) {
                  combinedNovelties.push(pn)
                }
              })
              sessionData.novelties = combinedNovelties
            }
            setIsOfflineCache(false)
            updateSessionStateAndCache(sessionData)

            if (
              sessionData.status === 'completed' && auth.currentUser
            ) {
              const isCreator = sessionData.creatorId === auth.currentUser?.uid
              const isParticipant = sessionData.participants?.some(p => p.id === auth.currentUser?.uid)
              if ((isCreator || isParticipant) && !isLoggingOut) {
                isLoggingOut = true
                setIsCompletingSession(false)
                await auth.signOut()
                router.push('/')
                unsubscribe()
                return
              }
            }
          } else {
            // Si no hay datos en Firestore pero sí en caché, mantener la caché
            if (loadedFromCache) {
              setIsOfflineCache(true)
            } else {
              setSession(null)
              setIsOfflineCache(false)
            }
          }
          setIsLoading(false)
        },
        (err: Error) => {
          // Si hay error de red y hay caché, mostrar la caché
          if (!isOnline) {
            getCachedSession(sessionId).then((cached) => {
              if (cached) {
                setSession(cached)
                setIsOfflineCache(true)
              } else {
                setSession(null)
                setIsOfflineCache(false)
              }
              setIsLoading(false)
            })
          } else {
            setError(err as Error)
            setSession(null)
            setIsOfflineCache(false)
            setIsLoading(false)
          }
        }
      )
    }
    initializeSession()
    return () => unsubscribe()
  }, [sessionId, updateSessionStateAndCache, isOnline])

  const addNovelty = async (novelty: Omit<NoveltyOnSession, "id">): Promise<{ status: "online" | "offline" }> => {
    if (!sessionId || !session) throw new Error("Session not loaded")
    const newNovelty: NoveltyOnSession = { ...novelty, id: uuidv4() }
    if (isOnline) {
      const sessionRef = doc(db, "sessions", sessionId)
      await updateDoc(sessionRef, {
        novelties: arrayUnion(newNovelty),
      })
      return { status: "online" }
    } else {
      const pendingNovelty = { ...newNovelty, isPending: true, sessionId }
      await addPendingNovelty(pendingNovelty)
      const updatedSession = {
        ...session,
        novelties: [...(session.novelties || []), pendingNovelty],
      }
      updateSessionStateAndCache(updatedSession as Session)
      return { status: "offline" }
    }
  }

  const editNovelty = async (noveltyId: string, data: Partial<NoveltyOnSession>) => {
    if (!isOnline) {
      alert("La edición de novedades no está disponible sin conexión.")
      return
    }
    if (!sessionId || !session) return
    const currentNovelties = session.novelties || []
    const updatedNovelties = currentNovelties.map((nov) =>
      nov.id === noveltyId ? { ...nov, ...data, updatedAt: new Date().toISOString() } : nov
    )
    const sessionRef = doc(db, "sessions", sessionId)
    await updateDoc(sessionRef, { novelties: updatedNovelties })
  }

  const deleteNovelty = async (noveltyId: string) => {
    if (!isOnline) {
      alert("La eliminación de novedades no está disponible sin conexión.")
      return
    }
    if (!sessionId || !session) return
    const currentNovelties = session.novelties || []
    const noveltyToRemove = currentNovelties.find((nov) => nov.id === noveltyId)
    if (!noveltyToRemove) return
    const updatedNovelties = currentNovelties.filter((nov) => nov.id !== noveltyId)
    const sessionRef = doc(db, "sessions", sessionId)
    await updateDoc(sessionRef, { novelties: updatedNovelties })
  }

  // Finalizar sesión y cerrar sesión de usuario
  const completeSession = async () => {
    if (!isOnline) {
      alert("No se puede finalizar la sesión sin conexión.")
      return
    }
    if (!sessionId) return
    setIsCompletingSession(true)
    const sessionRef = doc(db, "sessions", sessionId)
    await updateDoc(sessionRef, {
      status: "completed",
      endTime: new Date(),
    })
    // Ahora el signOut y redirección se harán en el snapshot
  }

  const deleteSession = async () => {
    if (!isOnline) {
      alert("No se puede eliminar la sesión sin conexión.")
      return
    }
    if (!sessionId) return
    const sessionRef = doc(db, "sessions", sessionId)
    await deleteDoc(sessionRef)
  }

  return { session, isLoading, error, addNovelty, editNovelty, deleteNovelty, completeSession, deleteSession, isOfflineCache }
} 