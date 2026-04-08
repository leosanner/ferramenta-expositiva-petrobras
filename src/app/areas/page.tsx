import { Breadcrumb } from "@/components/Breadcrumb";
import { Card } from "@/components/Card";
import { getAreas } from "@/lib/data";

export const metadata = { title: "Áreas de AIA — Plataforma AIA" };

export default function AreasPage() {
  const areas = getAreas();
  return (
    <div>
      <Breadcrumb items={[{ href: "/", label: "Início" }, { label: "Áreas de AIA" }]} />
      <header className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">Áreas de AIA</h1>
        <p className="mt-2 text-neutral-600">
          {areas.length} grandes categorias temáticas de aplicação.
        </p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2">
        {areas.map((a) => (
          <Card
            key={a.slug}
            href={`/areas/${a.slug}`}
            title={a.nome}
            meta={`${a.tecnologias.length} tecnologia(s) · ${a.artigos.length} artigo(s)`}
          />
        ))}
      </div>
    </div>
  );
}
