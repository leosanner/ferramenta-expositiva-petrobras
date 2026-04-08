import { Breadcrumb } from "@/components/Breadcrumb";
import { Card } from "@/components/Card";
import { getTecnologias } from "@/lib/data";

export const metadata = { title: "Tecnologias — Plataforma AIA" };

export default function TecnologiasPage() {
  const tecnologias = getTecnologias();
  return (
    <div>
      <Breadcrumb items={[{ href: "/", label: "Início" }, { label: "Tecnologias" }]} />
      <header className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">Tecnologias</h1>
        <p className="mt-2 text-neutral-600">
          {tecnologias.length} tecnologias mapeadas em estudos de AIA.
        </p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tecnologias.map((t) => (
          <Card
            key={t.id}
            href={`/tecnologias/${t.id}`}
            title={t.nome}
            meta={`${t.artigos.length} artigo(s) · ${t.areas.length} área(s)`}
          />
        ))}
      </div>
    </div>
  );
}
