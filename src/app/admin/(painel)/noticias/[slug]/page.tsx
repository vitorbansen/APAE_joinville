import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { deleteNews, saveNews } from "@/app/admin/actions";
import AdminHeader from "@/components/admin/AdminHeader";
import DeleteButton from "@/components/admin/DeleteButton";
import SchemaForm from "@/components/admin/SchemaForm";
import { newsFields } from "@/lib/content/schemas";
import { getSiteContent } from "@/lib/content/store";

export const metadata: Metadata = { title: "Editar notícia" };

export async function generateStaticParams() {
  return (await getSiteContent()).news.map((post) => ({ slug: post.slug }));
}

export default async function EditNewsPage({ params }: PageProps<"/admin/noticias/[slug]">) {
  const { slug } = await params;
  const post = (await getSiteContent()).news.find((item) => item.slug === slug);
  if (!post) notFound();

  return (
    <>
      <AdminHeader title="Editar notícia" preview={`/noticias/${post.slug}`} back={{ href: "/admin/noticias", label: "Notícias" }}>
        <DeleteButton action={deleteNews.bind(null, post.slug)} label="Excluir" confirmText={`Excluir a notícia “${post.title}”? Isso não pode ser desfeito.`} />
      </AdminHeader>
      <SchemaForm key={post.slug} fields={newsFields} initial={post} action={saveNews.bind(null, post.slug)} />
    </>
  );
}
