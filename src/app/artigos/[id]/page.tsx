import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { TextOrEmpty } from "@/components/EmptyText";
import { getArtigoById, getArtigos } from "@/lib/data";

export function generateStaticParams() {
  return getArtigos().map((a) => ({ id: String(a.id) }));
}

export default async function ArtigoDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const art = getArtigoById(Number(id));
  if (!art) notFound();

  return (
    <article className="space-y-10">
      <Breadcrumb
        items={[
          { href: "/", label: "Início" },
          { href: "/artigos", label: "Artigos" },
          { label: art.titulo },
        ]}
      />

      <header className="space-y-3">
        <p className="text-sm font-medium uppercase tracking-wider text-emerald-700">
          Artigo
        </p>
        <h1 className="text-3xl font-semibold tracking-tight">{art.titulo}</h1>
        <p className="text-neutral-500">{art.referencia}</p>
      </header>

      <dl className="grid gap-6 rounded-xl border border-neutral-200 bg-white p-6 sm:grid-cols-2">
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Aplicação
          </dt>
          <dd className="mt-1 text-neutral-800">{art.aplicacao || "—"}</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Contexto
          </dt>
          <dd className="mt-1 text-neutral-800">{art.contexto || "—"}</dd>
        </div>
      </dl>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
          Descrição
        </h2>
        <TextOrEmpty value={art.descricao} />
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
          Para o público
        </h2>
        <TextOrEmpty value={art.explicacao_web} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Tecnologias utilizadas</h2>
        {art.tecnologias.length === 0 ? (
          <p className="text-sm text-neutral-500">Nenhuma tecnologia listada.</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {art.tecnologias.map((t) => (
              <Link
                key={t.id}
                href={`/tecnologias/${t.id}`}
                className="rounded-full border border-neutral-200 bg-white px-3 py-1 text-sm text-neutral-800 hover:border-emerald-500 hover:text-emerald-700"
              >
                {t.nome}
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Áreas de AIA</h2>
        {art.areas.length === 0 ? (
          <p className="text-sm text-neutral-500">Nenhuma área associada.</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {art.areas.map((a) => (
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
