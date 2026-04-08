import type { Metadata } from "next";
import Link from "next/link";
import { Fraunces, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
});

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Plataforma AIA — Tecnologias para Avaliação de Impacto Ambiental",
  description:
    "Plataforma expositiva de tecnologias, artigos e áreas de aplicação em Avaliação de Impacto Ambiental (AIA).",
};

const navLinks = [
  { href: "/tecnologias", label: "Tecnologias", code: "01" },
  { href: "/artigos", label: "Artigos", code: "02" },
  { href: "/areas", label: "Áreas de AIA", code: "03" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${fraunces.variable} ${dmSans.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#f4f1e8] text-[#0a2a1f] font-sans selection:bg-[#ffd400] selection:text-[#003a2a]">
        <header className="sticky top-0 z-50 border-b border-petro-green-deep/15 bg-petro-cream/90 backdrop-blur-sm">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-8 text-petro-green-deep">
            <Link href="/" className="flex items-baseline gap-2">
              <span className="font-display text-lg font-medium italic tracking-tight">
                Plataforma
              </span>
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-petro-green-deep/60">
                AIA
              </span>
            </Link>

            <nav aria-label="Principal" className="flex items-center gap-10 font-mono text-[12px] font-bold uppercase tracking-[0.16em]">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="nav-item relative py-1 text-petro-green-deep transition-colors duration-300"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-12">{children}</main>
        <footer className="border-t-2 border-[#0a2a1f] bg-[#008545] text-[#f4f1e8]">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 font-mono text-[11px] uppercase tracking-widest sm:flex-row sm:items-center sm:justify-between">
            <span>Plataforma expositiva · AIA</span>
            <span className="text-[#ffd400]">· tecnologias · artigos · áreas ·</span>
            <span>2026 / BR</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
