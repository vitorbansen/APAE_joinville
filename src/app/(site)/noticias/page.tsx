import type { Metadata } from "next";
import NewsCard from "@/components/ui/NewsCard";
import PageHeader from "@/components/ui/PageHeader";
import { getSiteContent } from "@/lib/content/store";

export const metadata: Metadata = { title: "Notícias" };

export default async function NoticiasPage() {
  const newsPosts = [...(await getSiteContent()).news].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <PageHeader tag="Acontece na APAE" title="Notícias" />

      <section className="px-6 py-[100px]">
        <div className="container-apae grid gap-7 md:grid-cols-2">
          {newsPosts.map((post) => (
            <NewsCard key={post.slug} post={post} />
          ))}
          {newsPosts.length === 0 && <p className="m-0 text-[17px] text-muted">Nenhuma notícia publicada ainda.</p>}
        </div>
      </section>
    </>
  );
}
