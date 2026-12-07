// Conteúdo que ainda não é editável pelo painel (depende de arquivos: logos e PDFs).
// Os demais textos ficam em src/lib/content e são editados em /admin.
import Catarinense from "@/assets/parceiros/logositecatarinense.jpg";
import Docol from "@/assets/parceiros/logositedocol.jpg";
import Tigre from "@/assets/parceiros/logositetigre.jpg";

// Parceiros
export const partners = [
  { name: "Drogaria Catarinense", href: "https://www.drogariacatarinense.com.br/", logo: Catarinense },
  { name: "Docol", href: "https://www.docol.com.br/", logo: Docol },
  { name: "Tigre", href: "https://www.tigre.com.br/", logo: Tigre },
];

// Transparência — PDFs copiados para public/transparencia
const doc = (file: string) => `/transparencia/${file}`;

export const transparencyGroups = [
  {
    title: "Documentos",
    items: [{ label: "Estatuto APAE Joinville", href: doc("Estatuto-Atualizado.pdf") }],
  },
  {
    title: "Prestações de Contas",
    items: [
      { label: "RC 150 Nº 007-2021", href: doc("Prestacao-de-contas-RC-150-no-007-2021.pdf") },
      { label: "Doações Diversas", href: doc("Prestacao-de-Contas-Doacoes-Diversas.pdf") },
      { label: "TC 022.2022.PMJ – Educação", href: doc("Prestacao-de-Contas-TC-022.2022.PMJ-Educacao.pdf") },
      { label: "TC 147.2021.PMJ – SUAS", href: doc("Prestacao-de-Contas-TC-147.2021.PMJ-SUAS.pdf") },
      { label: "TF 2022TR000750 – Construção", href: doc("Prestacao-de-Contas-TF-2022TR000750-Construcao.pdf") },
      { label: "Educação Nº 022-2022", href: doc("Prestacao-de-contas-Educacao-no-022-2022.pdf") },
      { label: "Fundo Social", href: doc("Prestacao-de-Contas-Fundo-Social.pdf") },
      { label: "TC 007.2021.PMJ – SUAS", href: doc("Prestacao-de-Contas-TC-007.2021.PMJ-SUAS.pdf") },
      { label: "TC 045.2018.PMJ – Centro Dia", href: doc("Prestacao-de-Contas-TC-045.2018.PMJ-Centro-Dia-.pdf") },
      { label: "TF 2020TR000760 – MRD", href: doc("Prestacao-de-Contas-TF-2020TR000760-MRD.pdf") },
      { label: "RC 200 Nº 147-2021", href: doc("Prestacao-de-contas-RC-200-no-147-2021.pdf") },
      { label: "CELESC", href: doc("Prestacao-de-Contas-Convenio-CELESC.pdf") },
      { label: "PRONAS", href: doc("Prestacao-de-Contas-PRONAS.pdf") },
      { label: "TC 027.2019.PMJ", href: doc("Prestacao-de-Contas-TC-027.2019.PMJ-Programa-de-Habilitacao-e-Reabilitacao.pdf") },
      { label: "TC 025.2020.PMJ – PediaSuit", href: doc("Prestacao-de-Contas-TC-025.2020.PMJ-PediaSuit-.pdf") },
    ],
  },
  {
    title: "Prestações de Contas de Eventos",
    items: [{ label: "Feijoada da APAE 2024", href: doc("Prestacao-de-Contas-Feijoada-2024.pdf") }],
  },
  {
    title: "Balancetes",
    items: [{ label: "2020-2021", href: doc("DOCUMENTO-PARA-CERTIFICAR-5.pdf") }],
  },
  {
    title: "Eleições APAE/2022",
    items: [{ label: "Edital de Convocação", href: doc("Edital-2022.pdf") }],
  },
];
