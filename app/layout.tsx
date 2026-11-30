import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'ARA 202 — Aprenda no seu ritmo', description: 'Flashcards inteligentes, revisão espaçada e simulados que explicam seus erros.' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="pt-BR"><body>{children}</body></html>; }
