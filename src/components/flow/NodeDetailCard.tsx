import Link from "next/link";
import type { Node } from "@xyflow/react";

type NodeData = {
  label?: string;
  type?: string;
  fullTitle?: string;
  reference?: string;
  application?: string;
  context?: string;
  articlesCount?: number;
  areasCount?: number;
};

const TYPE_CONFIG = {
  technology: {
    label: "Tecnologia",
    bg: "bg-petro-green",
    text: "text-petro-cream",
  },
  article: {
    label: "Artigo",
    bg: "bg-petro-yellow",
    text: "text-petro-green-deep",
  },
  area: {
    label: "Area",
    bg: "bg-petro-blue",
    text: "text-petro-cream",
  },
} as const;

function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getDetailHref(nodeId: string, nodeType: string): string {
  if (nodeType === "technology") {
    return `/tecnologias/${nodeId.replace("tech_", "")}`;
  }
  if (nodeType === "article") {
    return `/artigos/${nodeId.replace("artigo_", "")}`;
  }
  // area IDs look like "area_análise_preditiva" — strip prefix, then slugify
  const raw = nodeId.replace("area_", "");
  return `/areas/${slugify(raw)}`;
}

export default function NodeDetailCard({
  node,
  onClose,
}: {
  node: Node;
  onClose: () => void;
}) {
  const data = node.data as NodeData;
  const nodeType = data.type ?? "technology";
  const config = TYPE_CONFIG[nodeType as keyof typeof TYPE_CONFIG] ?? TYPE_CONFIG.technology;
  const href = getDetailHref(node.id, nodeType);

  return (
    <div className="absolute right-4 top-4 z-10 w-80 animate-rise rounded-sm border-2 border-petro-green-deep bg-petro-cream shadow-[6px_6px_0_0_#0a2a1f] overflow-hidden">
      {/* Type header bar */}
      <div className={`flex items-center justify-between px-4 py-2.5 ${config.bg} ${config.text}`}>
        <span className="font-mono text-[10px] uppercase tracking-widest">
          {config.label}
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          className="font-mono text-sm leading-none opacity-70 transition hover:opacity-100"
        >
          ✕
        </button>
      </div>

      {/* Content */}
      <div className="space-y-3 p-4">
        {nodeType === "article" && (
          <>
            <h3 className="font-display text-lg font-light leading-snug italic text-petro-green-deep">
              {data.fullTitle ?? data.label}
            </h3>
            {data.reference && (
              <Field label="Referencia" value={data.reference} mono />
            )}
            {data.application && (
              <Field label="Aplicacao" value={data.application} />
            )}
            {data.context && (
              <Field label="Contexto" value={data.context} />
            )}
            {data.areasCount != null && (
              <div className="font-mono text-[10px] uppercase tracking-widest text-petro-green-deep/60">
                {data.areasCount} {data.areasCount === 1 ? "area vinculada" : "areas vinculadas"}
              </div>
            )}
          </>
        )}

        {nodeType === "technology" && (
          <>
            <h3 className="font-display text-2xl font-light text-petro-green-deep">
              {data.label}
            </h3>
            {data.articlesCount != null && (
              <div className="flex items-baseline gap-2">
                <span className="font-display text-4xl font-light tabular-nums text-petro-green-deep">
                  {String(data.articlesCount).padStart(2, "0")}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-petro-green-deep/60">
                  {data.articlesCount === 1 ? "artigo" : "artigos"}
                </span>
              </div>
            )}
          </>
        )}

        {nodeType === "area" && (
          <h3 className="font-display text-2xl font-light text-petro-green-deep">
            {data.label}
          </h3>
        )}
      </div>

      {/* Footer link */}
      <Link
        href={href}
        className="flex items-center justify-between border-t-2 border-petro-green-deep px-4 py-3 font-mono text-[11px] uppercase tracking-widest text-petro-green-deep transition hover:bg-petro-yellow"
      >
        <span>Ver detalhes</span>
        <span>→</span>
      </Link>
    </div>
  );
}

function Field({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="space-y-0.5">
      <div className="font-mono text-[10px] uppercase tracking-widest text-petro-green-deep/50">
        {label}
      </div>
      <div
        className={`text-sm leading-relaxed text-petro-green-deep ${mono ? "font-mono text-xs" : ""}`}
      >
        {value}
      </div>
    </div>
  );
}
