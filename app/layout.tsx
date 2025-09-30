import "./globals.css";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mini‑App Clima",
  description: "Clima actual y pronóstico de 3 días",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <header className="border-b border-gray-200 dark:border-gray-800">
          <nav className="container flex items-center justify-between py-3">
            <Link href="/" className="font-semibold">Mini‑App Clima</Link>
            <ul className="flex gap-4 text-sm">
              <li><Link className="hover:underline" href="/">Inicio</Link></li>
              <li><Link className="hover:underline" href="/favoritos">Favoritos</Link></li>
              <li><Link className="hover:underline" href="/sobre">Sobre</Link></li>
            </ul>
          </nav>
        </header>
        <main className="container py-6">{children}</main>
        <footer className="container py-10 text-sm text-gray-500">Hecho con Next.js + Tailwind.</footer>
      </body>
    </html>
  );
}
