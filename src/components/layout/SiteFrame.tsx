import TopBar from "@/components/header/TopBar";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";

// Topo, cabeçalho e rodapé do site público (o painel /admin tem o próprio layout)
export default function SiteFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full overflow-x-clip bg-cream font-sans text-ink">
      <TopBar />
      <Header />
      <main id="conteudo">{children}</main>
      <Footer />
    </div>
  );
}
