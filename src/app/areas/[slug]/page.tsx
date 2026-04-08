import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { TextOrEmpty } from "@/components/EmptyText";
import { getAreaBySlug, getAreas } from "@/lib/data";

export function generateStaticParams() {
  return getAreas().map((a) => ({ slug: a.slug }));
}

export default async function AreaDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = getAreaBySlug(slug);
  if (!area) notFound();

  return (
    <article className="space-y-10">
      <Breadcrumb
        items={[
          { href: "/", label: "Início" },
          { href: "/areas", label: "Áreas de AIA" },
          { label: area.nome },
        ]}
      />

      <header className="space-y-3">
        <p className="text-sm font-medium uppercase tracking-wider text-emerald-700">
          Área de AIA
        </p>
        <h1 className="text-4xl font-semibold tracking-tight">{area.nome}</h1>
      </header>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
          Descrição
        </h2>
        <TextOrEmpty value={area.descricao} />
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
          Para o público
        </h2>
        <TextOrEmpty value={area.explicacao_web} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">
          Tecnologias relacionadas ({area.tecnologias.length})
        </h2>
        {area.tecnologias.length === 0 ? (
          <p className="text-sm text-neutral-500">Nenhuma tecnologia listada.</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {area.tecnologias.map((t) => (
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
        <h2 className="text-xl font-semibold">
          Artigos ({area.artigos.length})
        </h2>
        {area.artigos.length === 0 ? (
          <p className="text-sm text-neutral-500">Nenhum artigo associado.</p>
        ) : (
          <ul className="space-y-2">
            {area.artigos.map((a) => (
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
    </article>
  );
}
