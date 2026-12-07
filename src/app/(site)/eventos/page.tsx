import type { Metadata } from "next";
import Link from "next/link";
import { cacheLife, cacheTag } from "next/cache";
import { ArrowIcon, ClockIcon, PinIcon } from "@/components/ui/Icons";
import PageHeader from "@/components/ui/PageHeader";
import { CONTENT_TAG, getSiteContent } from "@/lib/content/store";
import type { IEvent } from "@/lib/content/types";
import { dateParts } from "@/utils/news";

export const metadata: Metadata = { title: "Eventos" };

// Data de hoje no fuso de Joinville, no formato AAAA-MM-DD
const todayInBrazil = () => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(new Date());

const lastDate = (event: IEvent) => event.sessions.reduce((last, session) => (session.date > last ? session.date : last), "");
const firstDate = (event: IEvent) => event.sessions.reduce((first, session) => (!first || session.date < first ? session.date : first), "");

export default function EventosPage() {
  return (
    <>
      <PageHeader tag="Agenda" title="Eventos" />
      <EventsList />
    </>
  );
}

// Recalculada a cada hora (para um evento passar de "Próximo" a "Realizado") ou quando o painel salva algo
async function EventsList() {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("hours");

  const { events, news } = await getSiteContent();
  const today = todayInBrazil();
  const upcoming = events.filter((event) => lastDate(event) >= today).sort((a, b) => firstDate(a).localeCompare(firstDate(b)));
  const past = events.filter((event) => lastDate(event) < today).sort((a, b) => lastDate(b).localeCompare(lastDate(a)));
  const newsSlugs = new Set(news.map((post) => post.slug));

  return (
    <section className="px-6 py-[100px]">
      <div className="container-apae flex flex-col gap-8">
        {upcoming.length > 0 && (
          <>
            <h2 className="title-h2 animatedSide">Próximos eventos</h2>
            {upcoming.map((event) => (
              <EventCard key={event.id} event={event} upcoming hasNews={newsSlugs.has(event.newsSlug)} />
            ))}
          </>
        )}
        {past.length > 0 && (
          <>
            <h2 className={`title-h2 animatedSide ${upcoming.length > 0 ? "pt-8" : ""}`}>Eventos realizados</h2>
            {past.map((event) => (
              <EventCard key={event.id} event={event} hasNews={newsSlugs.has(event.newsSlug)} />
            ))}
          </>
        )}
        <p className="animatedSide m-0 text-[17px] text-muted">
          Acompanhe as próximas atividades da APAE pelas nossas{" "}
          <Link href="/noticias" className="font-bold text-brand-dark">
            notícias
          </Link>{" "}
          e redes sociais.
        </p>
      </div>
    </section>
  );
}

function EventCard({ event, upcoming = false, hasNews }: { event: IEvent; upcoming?: boolean; hasNews: boolean }) {
  return (
    <article className="animatedSide grid overflow-hidden rounded-[32px] border border-line bg-white md:grid-cols-[240px_1fr]">
      <div className="flex flex-row flex-wrap justify-center gap-6 bg-sun p-7 md:flex-col md:gap-4">
        {event.sessions.map((session, index) => {
          const { day, month, year } = dateParts(session.date);
          return (
            <time key={index} dateTime={session.date} className="flex flex-col items-center leading-none text-ink">
              <span className="font-display text-[54px] font-semibold">{day}</span>
              <span className="text-[15px] font-extrabold uppercase tracking-[0.12em]">
                {month} {year}
              </span>
            </time>
          );
        })}
      </div>
      <div className="flex flex-col gap-5 p-7 sm:p-9">
        <span
          className={`self-start rounded-full px-4 py-1.5 text-[13px] font-extrabold ${
            upcoming ? "bg-brand-light text-brand-dark" : "bg-line text-muted"
          }`}
        >
          {upcoming ? "Próximo" : "Realizado"}
        </span>
        <h3 className="m-0 font-display text-[30px] font-medium leading-tight">{event.title}</h3>
        {event.description && <p className="prose-apae m-0">{event.description}</p>}
        <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[16px] text-ink">
          {event.place && (
            <li className="flex items-center gap-2.5">
              <PinIcon className="h-5 w-5 shrink-0 text-brand" />
              {event.place}
            </li>
          )}
          {event.sessions.map((session, index) => (
            <li key={index} className="flex items-center gap-2.5">
              <ClockIcon className="h-5 w-5 shrink-0 text-brand" />
              {dateParts(session.date).day}/{session.date.slice(5, 7)}
              {session.time && ` — ${session.time}`}
            </li>
          ))}
        </ul>
        {event.organizers && <p className="m-0 text-[14px] text-muted-2">Promoção: {event.organizers}</p>}
        {hasNews && (
          <Link
            href={`/noticias/${event.newsSlug}`}
            className="flex items-center gap-2 self-start font-extrabold text-brand-dark no-underline hover:underline"
          >
            Ler a notícia
            <ArrowIcon />
          </Link>
        )}
      </div>
    </article>
  );
}
