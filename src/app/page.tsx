"use client"

import { useState, Suspense, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Image from "next/image"
import { Loader2 } from "lucide-react"
import useLogin from "@/hooks/auth-register"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Button } from "@/components/helpers/components/ui/button"
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/helpers/components/ui/form"
import { Input } from "@/components/helpers/components/ui/input"
import charqteriaLogo from "../../assets/logo-charqteria-blanco.png"
import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogAction, AlertDialogCancel, AlertDialogTitle, AlertDialogDescription } from "@/components/helpers/components/ui/alert-dialog"
import { auth } from "@/config/firebase.config"
import { getUserById } from "@/lib/repositories/auth-register"

const formSchema = z.object({
  username: z.string().email(),
  password: z.string().min(6),
})

function HomeContent() {
  const router = useRouter()
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get('redirectTo');
  const isInvitation = redirectTo?.startsWith('/shared-session/');
  const { authenticateAndFetchUserRole } = useLogin()
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [role, setRole] = useState<string | null>(null)
  const [showDialog, setShowDialog] = useState(false)

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  })

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (user) {
        const userData = await getUserById(user.uid)
        const userRole = userData?.rol || "ruta"
        setRole(userRole)
        
        if (userRole === "admin" || userRole === "control_cambios") {
          setShowDialog(true)
        } else if (userRole === "ruta" && !showDialog) {
          router.push("/create-session")
        }
      }
    })
    return () => unsubscribe()
  }, [router, showDialog])

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    setLoading(true)
    setError("")
    try {
      const { rol, token } = await authenticateAndFetchUserRole(data.username, data.password)
      document.cookie = `token=${token}; path=/;`
      console.log("Usuario logueado:", data.username)

      if (rol === "admin" || rol === "control_cambios") {
        setRole(rol)
        setShowDialog(true)
      } else {
        // Si hay una URL de redirección, usarla
        if (redirectTo) {
          router.push(decodeURIComponent(redirectTo));
        } else {
          router.push("/create-session")
        }
      }
    } catch (error) {
      console.error("Error durante el inicio de sesión:", error)
      setError("Usuario o contraseña incorrectos.")
    } finally {
      setLoading(false)
    }
  }

  const handleGoToAdmin = () => {
    setShowDialog(false)
    router.push("/admin")
  }

  const handleGoToCreateSession = () => {
    setShowDialog(false)
    router.push("/create-session")
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-neutral-950 via-neutral-900 to-black relative overflow-hidden">
      {/* Elementos decorativos de fondo */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-yellow-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-yellow-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="flex justify-center">
            <div className="relative">
              <Image
                src={charqteriaLogo}
                alt="Charqteria Logo"
                className="w-[10rem] h-[10rem] object-contain drop-shadow-xl"
              />
              <div className="absolute inset-0 bg-yellow-500/10 rounded-full blur-xl"></div>
            </div>
          </div>

          {/* Título y subtítulo */}
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold text-white mb-4">¡Bienvenido de nuevo!</h1>
            <p className="text-neutral-300 text-lg leading-relaxed">
              Ingresa tu correo y contraseña para ingresar
              <br />
              <span className="text-yellow-500">a tu espacio de trabajo</span>
            </p>
          </div>

          {/* Formulario */}
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 shadow-2xl">
            {isInvitation && (
              <div className="bg-yellow-900/30 border border-yellow-700/30 rounded-xl p-4 mb-4">
                <p className="text-yellow-400 text-sm font-medium">
                  Te están invitando a una sesión. Inicia sesión para unirte.
                </p>
              </div>
            )}
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-neutral-200 font-medium text-sm">Correo electrónico</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="correo@example.com"
                          {...field}
                          className="bg-black/50 border-neutral-700 text-white placeholder:text-neutral-500 backdrop-blur-sm h-12 rounded-xl focus:bg-black/70 focus:border-yellow-500/50 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-neutral-200 font-medium text-sm">Contraseña</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Ingresa tu contraseña"
                          type="password"
                          {...field}
                          className="bg-black/50 border-neutral-700 text-white placeholder:text-neutral-500 backdrop-blur-sm h-12 rounded-xl focus:bg-black/70 focus:border-yellow-500/50 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                {error && (
                  <div className="bg-red-950/30 border border-red-900/30 rounded-xl p-4 backdrop-blur-sm">
                    <p className="text-red-400 text-sm font-medium">{error}</p>
                  </div>
                )}

                <Button
                  className="w-full h-12 bg-yellow-500 hover:bg-yellow-600 text-black font-bold rounded-xl transition-all duration-300 shadow-lg hover:shadow-yellow-500/25 mt-8"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    "Iniciar Sesión"
                  )}
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>

      {/* AlertDialog para admin y control_cambios */}
      {(role === "admin" || role === "control_cambios") && (
        <AlertDialog open={showDialog}>
          <AlertDialogContent>
            <AlertDialogTitle className="text-lg font-bold mb-2">
              ¿Qué deseas hacer?
            </AlertDialogTitle>
            <AlertDialogDescription className="mb-4">
              {role === "admin" 
                ? "Como administrador puedes ir al panel o crear una sesión para repartir pedidos."
                : "Como control de cambios puedes ir al panel o crear una sesión para repartir pedidos."
              }
            </AlertDialogDescription>
            <div className="flex gap-4 justify-end">
              <AlertDialogAction onClick={handleGoToAdmin}>Ir al panel admin</AlertDialogAction>
              <AlertDialogAction onClick={handleGoToCreateSession}>Crear sesión</AlertDialogAction>
            </div>
          </AlertDialogContent>
        </AlertDialog>
      )}
    </div>
  )
}

export default function Home() {
  return (
    <Suspense fallback={<div className="text-white text-center mt-10">Cargando...</div>}>
      <HomeContent />
    </Suspense>
  )
}
