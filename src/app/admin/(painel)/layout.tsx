import Image from "next/image";
import Link from "next/link";
import ApaeLogo from "@/assets/apae_logo.png";
import { logout } from "@/app/admin/actions";
import { sectionSchemas, textSections } from "@/lib/content/schemas";

const linkClass = "block rounded-xl px-3 py-2 text-[15px] font-bold text-ink no-underline transition-colors hover:bg-brand-light hover:text-brand-dark";

export default function PainelLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="mx-auto flex max-w-[1240px] flex-col gap-8 px-4 py-6 sm:px-8 lg:flex-row lg:items-start">
      <aside className="flex flex-col gap-5 rounded-[28px] border border-line bg-white p-5 lg:sticky lg:top-6 lg:w-[250px] lg:shrink-0">
        <Link href="/admin" className="flex items-center gap-3 no-underline">
          <Image src={ApaeLogo} alt="" className="h-12 w-auto" />
          <span className="font-display text-[19px] font-semibold leading-tight text-ink">Painel APAE</span>
        </Link>
        <nav aria-label="Painel" className="flex flex-col gap-4">
          <div className="flex flex-col gap-0.5">
            <span className="px-3 pb-1 text-[12px] font-extrabold uppercase tracking-[0.1em] text-muted-2">Publicações</span>
            <Link href="/admin/noticias" className={linkClass}>
              Notícias
            </Link>
            <Link href="/admin/eventos" className={linkClass}>
              Eventos
            </Link>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="px-3 pb-1 text-[12px] font-extrabold uppercase tracking-[0.1em] text-muted-2">Textos do site</span>
            {textSections.map((section) => (
              <Link key={section} href={`/admin/textos/${section}`} className={linkClass}>
                {sectionSchemas[section].title}
              </Link>
            ))}
          </div>
        </nav>
        <div className="flex flex-col gap-2 border-t border-line pt-4">
          <a href="/" target="_blank" rel="noopener noreferrer" className={linkClass}>
            Ver o site ↗
          </a>
          <form action={logout}>
            <button type="submit" className={`${linkClass} w-full cursor-pointer border-0 bg-transparent text-left`}>
              Sair
            </button>
          </form>
        </div>
      </aside>
      <main id="conteudo" className="min-w-0 flex-1">
        {children}
      </main>
    </div>
  );
}
