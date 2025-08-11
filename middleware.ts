import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import admin from 'firebase-admin';

if (!admin.apps.length) {
  // Asigna las credenciales a través de la variable FIREBASE_ADMIN_CREDENTIALS (en formato JSON)
  admin.initializeApp({
    credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_ADMIN_CREDENTIALS!))
  });
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  
  // Permitir rutas públicas (login, recursos estáticos, etc.)
  if (
    pathname.startsWith('/login') || 
    pathname.startsWith('/offline') ||
    pathname.startsWith('/api/auth') || 
    /\.(.*)$/.test(pathname) ||
    pathname.startsWith('/public')
  ) {
    return NextResponse.next();
  }
  
  // Verificar si está autenticado y el token es válido
  const token = req.cookies.get('token')?.value;
  if (!token) {
    const loginUrl = new URL('/login', req.url);
    loginUrl.searchParams.set('redirect', req.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }
  try {
    await admin.auth().verifyIdToken(token);
  } catch (error) {
    const loginUrl = new URL('/login', req.url);
    loginUrl.searchParams.set('redirect', req.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|sw\.js|workbox-.*\.js|manifest\.json).*)']
};
