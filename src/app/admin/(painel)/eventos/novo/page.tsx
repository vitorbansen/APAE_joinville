import type { Metadata } from "next";
import { saveEvent } from "@/app/admin/actions";
import AdminHeader from "@/components/admin/AdminHeader";
import SchemaForm from "@/components/admin/SchemaForm";
import { eventFields } from "@/lib/content/schemas";
import { getSiteContent } from "@/lib/content/store";

export const metadata: Metadata = { title: "Novo evento" };

export default async function NewEventPage() {
  const { news } = await getSiteContent();
  const fields = eventFields(news.map((post) => ({ value: post.slug, label: post.title })));

  return (
    <>
      <AdminHeader title="Novo evento" back={{ href: "/admin/eventos", label: "Eventos" }} />
      <SchemaForm
        fields={fields}
        initial={{ place: "APAE de Joinville", sessions: [{ date: "", time: "" }] }}
        action={saveEvent.bind(null, null)}
        submitLabel="Publicar evento"
      />
    </>
  );
}
