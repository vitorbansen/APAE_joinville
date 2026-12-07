import type { Metadata } from "next";
import { saveNews } from "@/app/admin/actions";
import AdminHeader from "@/components/admin/AdminHeader";
import SchemaForm from "@/components/admin/SchemaForm";
import { newsFields } from "@/lib/content/schemas";

export const metadata: Metadata = { title: "Nova notícia" };

export default function NewNewsPage() {
  return (
    <>
      <AdminHeader
        title="Nova notícia"
        description="Fotos ainda não podem ser enviadas pelo painel: a notícia aparece com o logo da APAE no lugar da capa."
        back={{ href: "/admin/noticias", label: "Notícias" }}
      />
      <SchemaForm fields={newsFields} initial={{ date: "" }} action={saveNews.bind(null, null)} submitLabel="Publicar notícia" />
    </>
  );
}
