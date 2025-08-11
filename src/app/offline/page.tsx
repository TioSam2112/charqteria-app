export default function OfflinePage() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-neutral-950 via-neutral-900 to-black flex items-center justify-center p-6">
      <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8 shadow-2xl text-center max-w-md w-full">
        <h1 className="text-2xl font-bold text-white mb-2">Estás sin conexión</h1>
        <p className="text-neutral-300 mb-4">Puedes seguir usando la app con lo que esté en caché. Intenta reconectar para sincronizar.</p>
      </div>
    </div>
  )
}


