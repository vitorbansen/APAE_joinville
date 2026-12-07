"use client";
import { useActionState } from "react";
import { login } from "@/app/admin/actions";

export default function LoginForm() {
  const [state, formAction, pending] = useActionState(login, null);

  return (
    <form action={formAction} className="flex w-full flex-col gap-4">
      <label htmlFor="username" className="text-[15px] font-extrabold">
        Usuário
      </label>
      <input
        id="username"
        name="username"
        type="text"
        autoComplete="username"
        autoCapitalize="none"
        spellCheck={false}
        required
        autoFocus
        className="w-full rounded-xl border border-line-strong bg-white px-4 py-3 text-[16px] focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
      />
      <label htmlFor="password" className="text-[15px] font-extrabold">
        Senha
      </label>
      <input
        id="password"
        name="password"
        type="password"
        autoComplete="current-password"
        required
        className="w-full rounded-xl border border-line-strong bg-white px-4 py-3 text-[16px] focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
      />
      {state && !state.ok && (
        <p role="alert" className="m-0 text-[15px] font-bold text-red-700">
          {state.message}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="mt-2 cursor-pointer rounded-full bg-brand px-7 py-3.5 text-[16px] font-extrabold text-white transition-colors hover:bg-brand-dark disabled:cursor-wait disabled:opacity-60"
      >
        {pending ? "Entrando…" : "Entrar"}
      </button>
    </form>
  );
}
