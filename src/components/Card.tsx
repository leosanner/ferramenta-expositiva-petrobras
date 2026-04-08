import Link from "next/link";

type Props = {
  href: string;
  title: string;
  subtitle?: string;
  meta?: string;
};

export function Card({ href, title, subtitle, meta }: Props) {
  return (
    <Link
      href={href}
      className="group flex h-full flex-col justify-between rounded-xl border border-neutral-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-500 hover:shadow-md"
    >
      <div>
        <h3 className="text-base font-semibold text-neutral-900 group-hover:text-emerald-700">
          {title}
        </h3>
        {subtitle && (
          <p className="mt-1 line-clamp-2 text-sm text-neutral-600">{subtitle}</p>
        )}
      </div>
      {meta && <p className="mt-4 text-xs text-neutral-500">{meta}</p>}
    </Link>
  );
}
