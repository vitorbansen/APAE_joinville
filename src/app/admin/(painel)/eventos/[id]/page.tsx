import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { deleteEvent, saveEvent } from "@/app/admin/actions";
import AdminHeader from "@/components/admin/AdminHeader";
import DeleteButton from "@/components/admin/DeleteButton";
import SchemaForm from "@/components/admin/SchemaForm";
import { eventFields } from "@/lib/content/schemas";
import { getSiteContent } from "@/lib/content/store";

export const metadata: Metadata = { title: "Editar evento" };

export async function generateStaticParams() {
  return (await getSiteContent()).events.map((event) => ({ id: event.id }));
}

export default async function EditEventPage({ params }: PageProps<"/admin/eventos/[id]">) {
  const { id } = await params;
  const { events, news } = await getSiteContent();
  const event = events.find((item) => item.id === id);
  if (!event) notFound();

  const fields = eventFields(news.map((post) => ({ value: post.slug, label: post.title })));

  return (
    <>
      <AdminHeader title="Editar evento" preview="/eventos" back={{ href: "/admin/eventos", label: "Eventos" }}>
        <DeleteButton action={deleteEvent.bind(null, event.id)} label="Excluir" confirmText={`Excluir o evento “${event.title}”? Isso não pode ser desfeito.`} />
      </AdminHeader>
      <SchemaForm key={event.id} fields={fields} initial={event} action={saveEvent.bind(null, event.id)} />
    </>
  );
}
