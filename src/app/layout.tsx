import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Plataforma AIA — Tecnologias para Avaliação de Impacto Ambiental",
  description:
    "Plataforma expositiva de tecnologias, artigos e áreas de aplicação em Avaliação de Impacto Ambiental (AIA).",
};

const navLinks = [
  { href: "/tecnologias", label: "Tecnologias" },
  { href: "/artigos", label: "Artigos" },
  { href: "/areas", label: "Áreas de AIA" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-neutral-50 text-neutral-900">
        <header className="border-b border-neutral-200 bg-white">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
            <Link href="/" className="text-lg font-semibold tracking-tight">
              Plataforma <span className="text-emerald-700">AIA</span>
            </Link>
            <nav className="flex gap-5 text-sm font-medium text-neutral-600">
              {navLinks.map((l) => (
                <Link key={l.href} href={l.href} className="hover:text-emerald-700">
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">{children}</main>
        <footer className="border-t border-neutral-200 bg-white">
          <div className="mx-auto max-w-6xl px-6 py-6 text-xs text-neutral-500">
            Plataforma expositiva de tecnologias para Avaliação de Impacto Ambiental.
          </div>
        </footer>
      </body>
    </html>
  );
}
