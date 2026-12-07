import Link from "next/link";
import AdminHeader from "@/components/admin/AdminHeader";
import { sectionSchemas, textSections } from "@/lib/content/schemas";
import { getSiteContent } from "@/lib/content/store";

const cardClass =
  "flex flex-col gap-2 rounded-[24px] border border-line bg-white p-6 text-ink no-underline transition-colors hover:border-brand";

export default async function AdminHome() {
  const { news, events } = await getSiteContent();

  return (
    <>
      <AdminHeader title="Olá! O que você quer editar?" description="As alterações salvas aqui aparecem no site na mesma hora." />

      <div className="flex flex-col gap-10">
        <section className="flex flex-col gap-4">
          <h2 className="m-0 text-[14px] font-extrabold uppercase tracking-[0.1em] text-muted-2">Publicações</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Link href="/admin/noticias" className={cardClass}>
              <span className="font-display text-[24px] font-semibold">Notícias</span>
              <span className="text-[15px] text-muted">
                {news.length} {news.length === 1 ? "notícia publicada" : "notícias publicadas"} · criar, editar e excluir
              </span>
            </Link>
            <Link href="/admin/eventos" className={cardClass}>
              <span className="font-display text-[24px] font-semibold">Eventos</span>
              <span className="text-[15px] text-muted">
                {events.length} {events.length === 1 ? "evento" : "eventos"} · criar, editar e excluir
              </span>
            </Link>
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="m-0 text-[14px] font-extrabold uppercase tracking-[0.1em] text-muted-2">Textos do site</h2>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {textSections.map((section) => (
              <Link key={section} href={`/admin/textos/${section}`} className={cardClass}>
                <span className="font-display text-[21px] font-semibold">{sectionSchemas[section].title}</span>
                <span className="text-[15px] text-muted">{sectionSchemas[section].description}</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
