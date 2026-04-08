export function EmptyText({ label = "Conteúdo em elaboração" }: { label?: string }) {
  return <span className="italic text-neutral-400">{label}</span>;
}

export function TextOrEmpty({ value, label }: { value?: string; label?: string }) {
  if (value && value.trim().length > 0) {
    return <p className="whitespace-pre-line text-neutral-700">{value}</p>;
  }
  return <EmptyText label={label} />;
}
