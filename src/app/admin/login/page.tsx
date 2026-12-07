import type { Metadata } from "next";
import Image from "next/image";
import ApaeLogo from "@/assets/apae_logo.png";
import LoginForm from "./LoginForm";

export const metadata: Metadata = { title: "Entrar" };

export default function LoginPage() {
  return (
    <main id="conteudo" className="flex min-h-screen items-center justify-center px-6 py-16">
      <div className="flex w-full max-w-[420px] flex-col items-center gap-8 rounded-[32px] border border-line bg-white p-8 shadow-xl sm:p-10">
        <Image src={ApaeLogo} alt="APAE de Joinville" className="h-[90px] w-auto" priority />
        <div className="flex flex-col items-center gap-2 text-center">
          <h1 className="m-0 font-display text-[30px] font-semibold">Painel administrativo</h1>
          <p className="m-0 text-[15px] text-muted">Entre com seu usuário e senha para editar os textos do site.</p>
        </div>
        <LoginForm />
      </div>
    </main>
  );
}
