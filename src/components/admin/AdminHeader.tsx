import Link from "next/link";

// Título das telas do painel, com link opcional para a página do site correspondente
export default function AdminHeader({
  title,
  description,
  preview,
  back,
  children,
}: {
  title: string;
  description?: string;
  preview?: string;
  back?: { href: string; label: string };
  children?: React.ReactNode;
}) {
  return (
    <header className="flex flex-col gap-3 pb-6">
      {back && (
        <Link href={back.href} className="self-start text-[14px] font-bold text-brand-dark no-underline hover:underline">
          ← {back.label}
        </Link>
      )}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="m-0 font-display text-[34px] font-semibold leading-tight">{title}</h1>
        <div className="flex flex-wrap items-center gap-3">
          {children}
          {preview && (
            <a
              href={preview}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-line-strong px-5 py-2.5 text-[15px] font-extrabold text-ink no-underline transition-colors hover:border-brand hover:text-brand-dark"
            >
              Ver no site ↗
            </a>
          )}
        </div>
      </div>
      {description && <p className="m-0 max-w-[720px] text-[16px] text-muted">{description}</p>}
    </header>
  );
}
