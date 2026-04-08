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
        <header className="border-b-2 border-[#0a2a1f] bg-[#f4f1e8]">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <Link href="/" className="group flex items-baseline gap-2">
              <span className="font-display text-2xl font-semibold italic tracking-tight">
                Plataforma
              </span>
              <span className="rounded-sm bg-[#008545] px-2 py-0.5 font-mono text-xs font-bold uppercase tracking-widest text-[#ffd400]">
                AIA
              </span>
            </Link>
            <nav className="flex gap-1 text-sm font-medium">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="group flex items-center gap-1.5 rounded-sm border border-transparent px-3 py-1.5 transition hover:border-[#0a2a1f] hover:bg-[#ffd400]"
                >
                  <span className="font-mono text-[10px] text-[#008545] group-hover:text-[#0a2a1f]">
                    /{l.code}
                  </span>
                  <span>{l.label}</span>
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
