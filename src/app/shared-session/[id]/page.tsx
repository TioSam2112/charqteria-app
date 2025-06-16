"use client"

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { auth } from '@/config/firebase.config';
import { SharedSessionPreview } from '@/components/session/SharedSessionPreview';
import React from "react";

export default function SharedSessionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = React.use(params);

  const router = useRouter();

  useEffect(() => {
    // Verificar si el usuario está autenticado
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (!user) {
        // Si no está autenticado, redirigir al login con la URL actual como destino
        const currentPath = `/shared-session/${id}`;
        router.push(`/?redirectTo=${encodeURIComponent(currentPath)}`);
      }
    });

    return () => unsubscribe();
  }, [router, id]);

  return <SharedSessionPreview sessionId={id} />;
} 