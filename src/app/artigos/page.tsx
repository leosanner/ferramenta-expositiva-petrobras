import { Breadcrumb } from "@/components/Breadcrumb";
import { Card } from "@/components/Card";
import { getArtigos } from "@/lib/data";

export const metadata = { title: "Artigos — Plataforma AIA" };

export default function ArtigosPage() {
  const artigos = getArtigos();
  return (
    <div>
      <Breadcrumb items={[{ href: "/", label: "Início" }, { label: "Artigos" }]} />
      <header className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">Artigos</h1>
        <p className="mt-2 text-neutral-600">
          {artigos.length} publicações científicas referenciadas.
        </p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2">
        {artigos.map((a) => (
          <Card
            key={a.id}
            href={`/artigos/${a.id}`}
            title={a.titulo}
            subtitle={a.aplicacao}
            meta={`${a.referencia} · ${a.tecnologias.length} tecnologia(s)`}
          />
        ))}
      </div>
    </div>
  );
}
