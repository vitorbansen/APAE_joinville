import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Painel", template: "%s – Painel APAE" },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: LayoutProps<"/admin">) {
  return <div className="min-h-screen bg-cream font-sans text-ink">{children}</div>;
}
