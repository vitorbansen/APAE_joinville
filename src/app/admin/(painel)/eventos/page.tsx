import type { Metadata } from "next";
import Link from "next/link";
import AdminHeader from "@/components/admin/AdminHeader";
import { getSiteContent } from "@/lib/content/store";
import { formatDate } from "@/utils/news";

export const metadata: Metadata = { title: "Eventos" };

export default async function AdminEventsList() {
  const firstDate = (dates: string[]) => [...dates].sort()[0] ?? "";
  const events = [...(await getSiteContent()).events].sort((a, b) =>
    firstDate(b.sessions.map((s) => s.date)).localeCompare(firstDate(a.sessions.map((s) => s.date)))
  );

  return (
    <>
      <AdminHeader title="Eventos" preview="/eventos" back={{ href: "/admin", label: "Painel" }}>
        <Link href="/admin/eventos/novo" className="rounded-full bg-brand px-5 py-2.5 text-[15px] font-extrabold text-white no-underline hover:bg-brand-dark">
          + Novo evento
        </Link>
      </AdminHeader>

      <p className="m-0 pb-5 text-[15px] text-muted">
        No site, eventos com data de hoje em diante aparecem como “Próximos”; os demais, como “Realizados”.
      </p>

      {events.length === 0 ? (
        <p className="m-0 text-[16px] text-muted">Nenhum evento ainda.</p>
      ) : (
        <ul className="m-0 flex list-none flex-col gap-3 p-0">
          {events.map((event) => (
            <li key={event.id}>
              <Link
                href={`/admin/eventos/${event.id}`}
                className="flex flex-col gap-1 rounded-[20px] border border-line bg-white p-5 text-ink no-underline transition-colors hover:border-brand"
              >
                <span className="text-[14px] font-bold text-brand-dark">
                  {event.sessions.map((session) => formatDate(session.date)).join(" · ")}
                </span>
                <span className="text-[18px] font-bold leading-snug">{event.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
