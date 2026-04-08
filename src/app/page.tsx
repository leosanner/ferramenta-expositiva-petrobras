import Link from "next/link";
import { getAreas, getArtigos, getTecnologias } from "@/lib/data";

export default function Home() {
  const tecnologias = getTecnologias();
  const artigos = getArtigos();
  const areas = getAreas();

  const entries = [
    {
      href: "/tecnologias",
      title: "Tecnologias",
      count: tecnologias.length,
      desc: "Técnicas e ferramentas aplicadas em estudos de AIA — de Random Forest a sensoriamento remoto.",
    },
    {
      href: "/artigos",
      title: "Artigos",
      count: artigos.length,
      desc: "Publicações científicas que demonstram a aplicação dessas tecnologias em contextos reais.",
    },
    {
      href: "/areas",
      title: "Áreas de AIA",
      count: areas.length,
      desc: "Grandes categorias temáticas: análise preditiva, coleta, gestão, interpretação e participação.",
    },
  ];

  return (
    <div className="space-y-12">
      <section className="space-y-4">
        <p className="text-sm font-medium uppercase tracking-wider text-emerald-700">
          Avaliação de Impacto Ambiental
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-neutral-900 sm:text-5xl">
          Tecnologias que apoiam decisões ambientais.
        </h1>
        <p className="max-w-2xl text-lg text-neutral-600">
          Navegue por tecnologias, artigos científicos e áreas temáticas de aplicação em
          estudos de Avaliação de Impacto Ambiental (AIA).
        </p>
      </section>

      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {entries.map((e) => (
          <Link
            key={e.href}
            href={e.href}
            className="group rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-emerald-500 hover:shadow-md"
          >
            <div className="flex items-baseline justify-between">
              <h2 className="text-xl font-semibold text-neutral-900 group-hover:text-emerald-700">
                {e.title}
              </h2>
              <span className="text-2xl font-light text-emerald-700">{e.count}</span>
            </div>
            <p className="mt-3 text-sm text-neutral-600">{e.desc}</p>
            <span className="mt-6 inline-block text-sm font-medium text-emerald-700">
              Explorar →
            </span>
          </Link>
        ))}
      </section>
    </div>
  );
}
