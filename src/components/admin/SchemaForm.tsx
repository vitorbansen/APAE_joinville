"use client";
import { useActionState, useEffect, useId, useState } from "react";
import type { ActionState } from "@/app/admin/actions";
import type { Field } from "@/lib/content/schemas";

type Data = Record<string, unknown>;
type Action = (prev: ActionState, formData: FormData) => Promise<ActionState>;

// Chave estável para itens de lista (só para o React; o servidor descarta o campo _id)
let nextId = 0;
const newId = () => `item-${++nextId}`;

// Converte o conteúdo para o formato de edição: listas de texto viram texto corrido, números viram texto
function toFormValue(field: Field, value: unknown): unknown {
  switch (field.type) {
    case "lines":
      return Array.isArray(value) ? value.join("\n") : String(value ?? "");
    case "paragraphs":
      return Array.isArray(value) ? value.join("\n\n") : String(value ?? "");
    case "number":
      return value === undefined || value === null ? "0" : String(value);
    case "list":
      return (Array.isArray(value) ? value : []).map((item) => ({ ...toForm(field.fields, item), _id: newId() }));
    default:
      return value === undefined || value === null ? "" : String(value);
  }
}

function toForm(fields: Field[], value: unknown): Data {
  const source = (value && typeof value === "object" ? value : {}) as Data;
  return Object.fromEntries(fields.map((field) => [field.key, toFormValue(field, source[field.key])]));
}

const inputClass =
  "w-full rounded-xl border border-line-strong bg-white px-4 py-3 text-[16px] text-ink transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20";

export default function SchemaForm({
  fields,
  initial,
  action,
  submitLabel = "Salvar alterações",
}: {
  fields: Field[];
  initial: unknown;
  action: Action;
  submitLabel?: string;
}) {
  const [data, setData] = useState(() => toForm(fields, initial));
  const [state, formAction, pending] = useActionState(action, null);

  // "Alterações não salvas": compara com a última versão salva com sucesso
  const json = JSON.stringify(data);
  const [savedJson, setSavedJson] = useState(json);
  const [submittedJson, setSubmittedJson] = useState(json);
  const [lastState, setLastState] = useState(state);
  if (state !== lastState) {
    setLastState(state);
    if (state?.ok) setSavedJson(submittedJson);
  }
  const dirty = json !== savedJson;

  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  return (
    <form action={formAction} onSubmit={() => setSubmittedJson(json)} className="flex flex-col gap-6">
      <input type="hidden" name="payload" value={json} />
      <FieldList fields={fields} value={data} onChange={setData} />

      <div className="sticky bottom-0 z-10 -mx-4 flex flex-wrap items-center gap-4 border-t border-line bg-cream/95 px-4 py-4 backdrop-blur sm:-mx-8 sm:px-8">
        <button
          type="submit"
          disabled={pending}
          className="cursor-pointer rounded-full bg-brand px-7 py-3 text-[16px] font-extrabold text-white transition-colors hover:bg-brand-dark disabled:cursor-wait disabled:opacity-60"
        >
          {pending ? "Salvando…" : submitLabel}
        </button>
        <p role="status" className="m-0 text-[15px] font-bold">
          {state && !state.ok ? (
            <span className="text-red-700">{state.message}</span>
          ) : dirty ? (
            <span className="text-muted">Há alterações não salvas.</span>
          ) : (
            state && <span className="text-brand-dark">{state.message}</span>
          )}
        </p>
      </div>
    </form>
  );
}

function FieldList({ fields, value, onChange }: { fields: Field[]; value: Data; onChange: (next: Data) => void }) {
  return (
    <>
      {fields.map((field) =>
        field.type === "keep" ? null : (
          <FieldInput key={field.key} field={field} value={value[field.key]} onChange={(next) => onChange({ ...value, [field.key]: next })} />
        )
      )}
    </>
  );
}

function FieldInput({ field, value, onChange }: { field: Exclude<Field, { type: "keep" }>; value: unknown; onChange: (next: unknown) => void }) {
  const id = useId();
  const help = "help" in field && field.help ? <span className="text-[14px] text-muted">{field.help}</span> : null;

  if (field.type === "list") return <ListField field={field} items={value as Data[]} onChange={onChange} />;

  const text = String(value ?? "");
  let control;
  if (field.type === "select") {
    control = (
      <select id={id} value={text} onChange={(event) => onChange(event.target.value)} className={inputClass}>
        {field.options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    );
  } else if (field.type === "lines" || field.type === "paragraphs" || (field.type === "text" && field.multiline)) {
    control = (
      <textarea
        id={id}
        value={text}
        onChange={(event) => onChange(event.target.value)}
        rows={field.type === "paragraphs" ? 8 : 4}
        className={`${inputClass} field-sizing-content min-h-24 resize-y leading-[1.6]`}
      />
    );
  } else {
    control = (
      <input
        id={id}
        type={field.type === "date" ? "date" : "text"}
        inputMode={field.type === "number" ? "decimal" : undefined}
        value={text}
        onChange={(event) => onChange(event.target.value)}
        required={"required" in field && field.required}
        className={inputClass}
      />
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[15px] font-extrabold text-ink">
        {field.label}
        {"required" in field && field.required && <span className="text-red-700"> *</span>}
      </label>
      {control}
      {help}
    </div>
  );
}

function emptyItem(fields: Field[]): Data {
  return { ...toForm(fields, {}), _id: newId() };
}

function ListField({ field, items, onChange }: { field: Extract<Field, { type: "list" }>; items: Data[]; onChange: (next: Data[]) => void }) {
  const update = (index: number, next: Data) => onChange(items.map((item, current) => (current === index ? next : item)));
  const move = (index: number, step: number) => {
    const target = index + step;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  };

  // Itens só com campos curtos ficam lado a lado
  const compact = field.fields.every((child) => child.type === "keep" || ((child.type === "text" && !child.multiline) || child.type === "number" || child.type === "date"));
  const smallButton =
    "flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-full border border-line-strong bg-white px-3 text-[14px] font-bold text-ink transition-colors hover:border-brand hover:text-brand-dark disabled:cursor-default disabled:opacity-30";

  return (
    <fieldset className="m-0 flex flex-col gap-4 rounded-[22px] border border-line bg-white/60 p-4 sm:p-5">
      <legend className="px-2 text-[16px] font-extrabold text-ink">{field.label}</legend>
      {field.help && <p className="m-0 text-[14px] text-muted">{field.help}</p>}
      {items.length === 0 && <p className="m-0 text-[15px] text-muted">Nenhum item.</p>}
      {items.map((item, index) => (
        <div key={String(item._id)} className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-4">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[14px] font-extrabold uppercase tracking-[0.08em] text-brand-dark">
              {field.itemLabel} {index + 1}
            </span>
            <div className="flex gap-1.5">
              <button type="button" onClick={() => move(index, -1)} disabled={index === 0} aria-label="Mover para cima" className={smallButton}>
                ↑
              </button>
              <button type="button" onClick={() => move(index, 1)} disabled={index === items.length - 1} aria-label="Mover para baixo" className={smallButton}>
                ↓
              </button>
              <button
                type="button"
                onClick={() => onChange(items.filter((_, current) => current !== index))}
                className={`${smallButton} hover:!border-red-700 hover:!text-red-700`}
              >
                Remover
              </button>
            </div>
          </div>
          <div className={compact ? "grid gap-4 sm:grid-cols-[repeat(auto-fit,minmax(160px,1fr))]" : "flex flex-col gap-4"}>
            <FieldList fields={field.fields} value={item} onChange={(next) => update(index, next)} />
          </div>
        </div>
      ))}
      <button
        type="button"
        onClick={() => onChange([...items, emptyItem(field.fields)])}
        className="cursor-pointer self-start rounded-full border-2 border-dashed border-brand px-5 py-2.5 text-[15px] font-extrabold text-brand-dark transition-colors hover:bg-brand-light"
      >
        + Adicionar {field.itemLabel.toLowerCase()}
      </button>
    </fieldset>
  );
}
