import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { TextOrEmpty } from "@/components/EmptyText";
import { getTecnologiaById, getTecnologias } from "@/lib/data";

export function generateStaticParams() {
  return getTecnologias().map((t) => ({ id: String(t.id) }));
}

export default async function TecnologiaDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const tec = getTecnologiaById(Number(id));
  if (!tec) notFound();

  return (
    <article className="space-y-10">
      <Breadcrumb
        items={[
          { href: "/", label: "Início" },
          { href: "/tecnologias", label: "Tecnologias" },
          { label: tec.nome },
        ]}
      />

      <header className="space-y-3">
        <p className="text-sm font-medium uppercase tracking-wider text-emerald-700">
          Tecnologia
        </p>
        <h1 className="text-4xl font-semibold tracking-tight">{tec.nome}</h1>
      </header>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
          Descrição técnica
        </h2>
        <TextOrEmpty value={tec.descricao} />
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
          Para o público
        </h2>
        <TextOrEmpty value={tec.explicacao_web} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Artigos que utilizam</h2>
        {tec.artigos.length === 0 ? (
          <p className="text-sm text-neutral-500">Nenhum artigo relacionado.</p>
        ) : (
          <ul className="space-y-2">
            {tec.artigos.map((a) => (
              <li key={a.id}>
                <Link
                  href={`/artigos/${a.id}`}
                  className="block rounded-lg border border-neutral-200 bg-white p-4 hover:border-emerald-500"
                >
                  <p className="font-medium text-neutral-900">{a.titulo}</p>
                  <p className="text-sm text-neutral-500">{a.referencia}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Áreas de aplicação</h2>
        {tec.areas.length === 0 ? (
          <p className="text-sm text-neutral-500">Nenhuma área associada.</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {tec.areas.map((a) => (
              <Link
                key={a.slug}
                href={`/areas/${a.slug}`}
                className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm text-emerald-800 hover:bg-emerald-100"
              >
                {a.nome}
              </Link>
            ))}
          </div>
        )}
      </section>
    </article>
  );
}
