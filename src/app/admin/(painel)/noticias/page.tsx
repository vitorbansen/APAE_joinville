import type { Metadata } from "next";
import Link from "next/link";
import AdminHeader from "@/components/admin/AdminHeader";
import { getSiteContent } from "@/lib/content/store";
import { formatDate } from "@/utils/news";

export const metadata: Metadata = { title: "Notícias" };

export default async function AdminNewsList() {
  const news = [...(await getSiteContent()).news].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <AdminHeader title="Notícias" preview="/noticias" back={{ href: "/admin", label: "Painel" }}>
        <Link href="/admin/noticias/nova" className="rounded-full bg-brand px-5 py-2.5 text-[15px] font-extrabold text-white no-underline hover:bg-brand-dark">
          + Nova notícia
        </Link>
      </AdminHeader>

      {news.length === 0 ? (
        <p className="m-0 text-[16px] text-muted">Nenhuma notícia ainda.</p>
      ) : (
        <ul className="m-0 flex list-none flex-col gap-3 p-0">
          {news.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/admin/noticias/${post.slug}`}
                className="flex flex-col gap-1 rounded-[20px] border border-line bg-white p-5 text-ink no-underline transition-colors hover:border-brand"
              >
                <span className="text-[14px] font-bold text-brand-dark">{formatDate(post.date)}</span>
                <span className="text-[18px] font-bold leading-snug">{post.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
