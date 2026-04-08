import Link from "next/link";
import { getAreas, getArtigos, getTecnologias } from "@/lib/data";
import GraphFlow from "@/components/flow/GraphFlow";

export default function Home() {
  const tecnologias = getTecnologias();
  const artigos = getArtigos();
  const areas = getAreas();

  const entries = [
    {
      href: "/tecnologias",
      code: "01",
      title: "Tecnologias",
      count: tecnologias.length,
      desc: "Técnicas e ferramentas aplicadas em estudos de AIA — de Random Forest a sensoriamento remoto.",
      tone: "green" as const,
    },
    {
      href: "/artigos",
      code: "02",
      title: "Artigos",
      count: artigos.length,
      desc: "Publicações científicas que demonstram a aplicação dessas tecnologias em contextos reais.",
      tone: "yellow" as const,
    },
    {
      href: "/areas",
      code: "03",
      title: "Áreas de AIA",
      count: areas.length,
      desc: "Categorias temáticas: análise preditiva, coleta, gestão, interpretação e participação.",
      tone: "blue" as const,
    },
  ];

  const toneStyles = {
    green: {
      card: "bg-[#008545] text-[#f4f1e8] hover:bg-[#00a856]",
      accent: "text-[#ffd400]",
      border: "border-[#0a2a1f]",
    },
    yellow: {
      card: "bg-[#ffd400] text-[#0a2a1f] hover:bg-[#ffe04d]",
      accent: "text-[#008545]",
      border: "border-[#0a2a1f]",
    },
    blue: {
      card: "bg-[#0047a3] text-[#f4f1e8] hover:bg-[#0056c7]",
      accent: "text-[#ffd400]",
      border: "border-[#0a2a1f]",
    },
  };

  return (
    <div className="space-y-20">
      {/* HERO — asymmetric editorial block */}
      <section className="relative overflow-hidden rounded-sm border-2 border-[#0a2a1f] bg-[#008545]">
        {/* yellow diagonal stripe */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-[52rem] rotate-[-12deg] bg-[#ffd400]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-16 top-40 h-10 w-[44rem] rotate-[-12deg] bg-[#0047a3]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-0 h-2 w-full bg-[#ffd400]"
        />

        <div className="relative grid gap-8 px-8 py-14 sm:px-14 sm:py-20 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-8 animate-rise">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-[#ffd400]">
              <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-[#ffd400]" />
              <span>Avaliação de Impacto Ambiental</span>
              <span className="text-[#f4f1e8]/60">· Edição 01</span>
            </div>

            <h1 className="font-display text-[2.75rem] font-light leading-[0.95] tracking-tight text-[#f4f1e8] sm:text-6xl lg:text-7xl">
              Tecnologias que
              <br />
              <span className="italic text-[#ffd400]">apoiam decisões</span>
              <br />
              ambientais.
            </h1>

            <p className="max-w-xl text-lg leading-relaxed text-[#f4f1e8]/85">
              Navegue por <span className="underline decoration-[#ffd400] decoration-2 underline-offset-4">tecnologias</span>,{" "}
              <span className="underline decoration-[#ffd400] decoration-2 underline-offset-4">artigos científicos</span> e{" "}
              <span className="underline decoration-[#ffd400] decoration-2 underline-offset-4">áreas temáticas</span> de aplicação
              em estudos de AIA.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/tecnologias"
                className="group inline-flex items-center gap-2 rounded-sm border-2 border-[#0a2a1f] bg-[#ffd400] px-5 py-3 text-sm font-semibold text-[#0a2a1f] shadow-[4px_4px_0_0_#0a2a1f] transition hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#0a2a1f]"
              >
                Explorar tecnologias
                <span className="transition group-hover:translate-x-1">→</span>
              </Link>
              <Link
                href="/areas"
                className="inline-flex items-center gap-2 rounded-sm border-2 border-[#ffd400] px-5 py-3 text-sm font-semibold text-[#ffd400] transition hover:bg-[#ffd400] hover:text-[#0a2a1f]"
              >
                Ver áreas de AIA
              </Link>
            </div>
          </div>

          {/* stat column */}
          <div className="relative lg:col-span-4">
            <div className="relative z-10 divide-y-2 divide-[#0a2a1f] rounded-sm border-2 border-[#0a2a1f] bg-[#f4f1e8] shadow-[6px_6px_0_0_#0a2a1f]">
              {[
                { label: "Tecnologias", value: tecnologias.length, code: "01" },
                { label: "Artigos", value: artigos.length, code: "02" },
                { label: "Áreas", value: areas.length, code: "03" },
              ].map((s) => (
                <div
                  key={s.code}
                  className="group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-[#ffd400]"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#008545]">
                      /{s.code}
                    </span>
                    <span className="font-mono text-xs uppercase tracking-widest text-[#0a2a1f]">
                      {s.label}
                    </span>
                  </div>
                  <span className="font-display text-5xl font-light leading-none tracking-tight text-[#0a2a1f] tabular-nums">
                    {String(s.value).padStart(2, "0")}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </section>

      {/* GRAPH */}
      <section className="overflow-hidden rounded-sm border-2 border-[#0a2a1f] bg-[#f4f1e8] shadow-[6px_6px_0_0_#0a2a1f]">
        <header className="flex items-end justify-between border-b-2 border-[#0a2a1f] px-8 py-5">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#008545]">
              § Grafo
            </div>
            <h2 className="font-display text-3xl font-light italic">
              Rede de tecnologias, artigos e áreas
            </h2>
          </div>
          <div className="hidden font-mono text-[11px] uppercase tracking-widest text-[#0a2a1f]/60 sm:block">
            {`${tecnologias.length} + ${artigos.length} + ${areas.length} nós`}
          </div>
        </header>
        <div className="h-[560px] w-full">
          <GraphFlow />
        </div>
      </section>

      {/* SECTION LABEL */}
      <div className="flex items-end justify-between border-b-2 border-[#0a2a1f] pb-3">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#008545]">
            § Índice
          </div>
          <h2 className="font-display text-3xl font-light italic sm:text-4xl">
            Três caminhos de exploração
          </h2>
        </div>
        <div className="hidden font-mono text-[11px] uppercase tracking-widest text-[#0a2a1f]/60 sm:block">
          03 coleções
        </div>
      </div>

      {/* CARDS */}
      <section className="grid gap-6 lg:grid-cols-3">
        {entries.map((e, i) => {
          const s = toneStyles[e.tone];
          return (
            <Link
              key={e.href}
              href={e.href}
              style={{ animationDelay: `${i * 120}ms` }}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-sm border-2 ${s.border} p-7 shadow-[6px_6px_0_0_#0a2a1f] transition-all duration-300 hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[10px_10px_0_0_#0a2a1f] animate-rise ${s.card}`}
            >
              <div
                aria-hidden
                className="absolute -right-8 -top-8 font-display text-[10rem] font-light italic leading-none opacity-10"
              >
                {e.count}
              </div>

              <div className="relative space-y-5">
                <div className="flex items-center justify-between">
                  <span className={`font-mono text-[11px] uppercase tracking-widest ${s.accent}`}>
                    /{e.code}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-widest opacity-70">
                    {e.count} itens
                  </span>
                </div>
                <h3 className="font-display text-4xl font-light leading-tight tracking-tight">
                  {e.title}
                </h3>
                <p className="text-sm leading-relaxed opacity-90">{e.desc}</p>
              </div>

              <div className="relative mt-10 flex items-center justify-between border-t border-current/20 pt-4 font-mono text-xs uppercase tracking-widest">
                <span>Explorar</span>
                <span className="text-xl transition-transform group-hover:translate-x-1">→</span>
              </div>
            </Link>
          );
        })}
      </section>

      {/* EDITORIAL FOOTER BLOCK */}
      <section className="relative grid gap-8 rounded-sm border-2 border-[#0a2a1f] bg-[#f4f1e8] p-10 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#008545]">
            § Sobre
          </div>
          <h3 className="mt-2 font-display text-3xl font-light italic leading-tight">
            Uma curadoria viva
            <br />
            para decisões mais verdes.
          </h3>
        </div>
        <div className="space-y-4 text-sm leading-relaxed text-[#0a2a1f]/80 lg:col-span-3">
          <p>
            Esta plataforma expositiva reúne métodos, estudos e áreas de aplicação em
            Avaliação de Impacto Ambiental. O conteúdo é organizado em três eixos
            interligados — explore por tecnologia, pela literatura científica ou pelas
            grandes áreas temáticas.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            {["AIA", "ML", "GIS", "Hidrologia", "Biodiversidade", "Participação"].map((t) => (
              <span
                key={t}
                className="rounded-sm border border-[#0a2a1f] bg-[#ffd400] px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
