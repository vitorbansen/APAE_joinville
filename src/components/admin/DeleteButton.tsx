"use client";

// Botão de excluir com confirmação antes de enviar
export default function DeleteButton({ action, label, confirmText }: { action: () => Promise<void>; label: string; confirmText: string }) {
  return (
    <form
      action={action}
      onSubmit={(event) => {
        if (!window.confirm(confirmText)) event.preventDefault();
      }}
    >
      <button
        type="submit"
        className="cursor-pointer rounded-full border-2 border-red-700/30 bg-white px-5 py-2.5 text-[15px] font-extrabold text-red-700 transition-colors hover:border-red-700 hover:bg-red-50"
      >
        {label}
      </button>
    </form>
  );
}
