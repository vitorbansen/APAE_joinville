import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { saveSection } from "@/app/admin/actions";
import AdminHeader from "@/components/admin/AdminHeader";
import SchemaForm from "@/components/admin/SchemaForm";
import { isTextSection, sectionSchemas, textSections } from "@/lib/content/schemas";
import { getSiteContent } from "@/lib/content/store";

export function generateStaticParams() {
  return textSections.map((secao) => ({ secao }));
}

export async function generateMetadata({ params }: PageProps<"/admin/textos/[secao]">): Promise<Metadata> {
  const { secao } = await params;
  return isTextSection(secao) ? { title: sectionSchemas[secao].title } : {};
}

export default async function TextSectionPage({ params }: PageProps<"/admin/textos/[secao]">) {
  const { secao } = await params;
  if (!isTextSection(secao)) notFound();

  const schema = sectionSchemas[secao];
  const content = await getSiteContent();

  return (
    <>
      <AdminHeader title={schema.title} description={schema.description} preview={schema.preview} back={{ href: "/admin", label: "Painel" }} />
      <SchemaForm fields={schema.fields} initial={content[secao]} action={saveSection.bind(null, secao)} />
    </>
  );
}
