import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Toaster } from "sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cuentas en Cero | Tracker Financiero",
  description: "Controla tus finanzas y cumple tus metas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50 text-gray-900`}>
        <Toaster position="top-right" richColors />
        <div className="flex h-screen overflow-hidden">

          {/* Sidebar (Desktop) */}
          <aside className="hidden md:flex w-64 flex-col bg-white border-r border-gray-200">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Cuentas en Cero
              </h2>
            </div>
            <nav className="flex-1 overflow-y-auto p-4 space-y-2">
              <Link href="/" className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-xl font-medium transition-colors">
                <span className="text-lg">📊</span> Dashboard
              </Link>
              <Link href="/transacciones" className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-xl font-medium transition-colors">
                <span className="text-lg">💳</span> Transacciones
              </Link>
              <Link href="/categorias" className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-xl font-medium transition-colors">
                <span className="text-lg">🏷️</span> Categorías
              </Link>
              <Link href="/ahorros" className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-xl font-medium transition-colors">
                <span className="text-lg">🎯</span> Plan de Ahorro
              </Link>
            </nav>
          </aside>

          {/* Main Content Area */}
          <div className="flex w-full flex-1 flex-col overflow-hidden">

            {/* Mobile Header */}
            <header className="md:hidden flex items-center justify-between p-4 bg-white border-b border-gray-200">
              <h1 className="text-lg font-bold bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Cuentas en Cero</h1>
              <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
              </button>
            </header>

            {/* Main scrollable view */}
            <main className="flex-1 overflow-y-auto p-4 md:p-8">
              {children}
            </main>

            {/* Mobile Bottom Nav (Optional helper) */}
            <nav className="md:hidden flex justify-around bg-white border-t border-gray-200 p-3 pb-safe">
              <Link href="/" className="flex flex-col items-center text-blue-600">
                <span className="text-xl mb-1">📊</span>
                <span className="text-xs font-medium">Dashboard</span>
              </Link>
              <Link href="/transacciones" className="flex flex-col items-center text-gray-500 hover:text-gray-900">
                <span className="text-xl mb-1">💳</span>
                <span className="text-xs font-medium">Registro</span>
              </Link>
              <Link href="/ahorros" className="flex flex-col items-center text-gray-500 hover:text-gray-900">
                <span className="text-xl mb-1">🎯</span>
                <span className="text-xs font-medium">Metas</span>
              </Link>
            </nav>
          </div>
        </div>
      </body>
    </html>
  );
}
