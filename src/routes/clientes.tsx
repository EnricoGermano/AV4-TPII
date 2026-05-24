import { createFileRoute } from "@tanstack/react-router";
import { Plus, Trash2, UserPlus, X } from "lucide-react";
import { useState } from "react";
import { actions, useStore } from "@/lib/store";
import { TipoDocumento, type TipoDocumentoKey } from "@/lib/tipos";

export const Route = createFileRoute("/clientes")({
  component: ClientesPage,
  head: () => ({ meta: [{ title: "Clientes · Atlantis" }] }),
});

function ClientesPage() {
  const clientes = useStore((s) => s.clientes);
  const [open, setOpen] = useState(false);
  const [titularPara, setTitularPara] = useState<string | undefined>(undefined);

  const titulares = clientes.filter((c) => !c.titularId);

  return (
    <div className="space-y-8">
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-semibold">Clientes</h1>
          <p className="text-muted-foreground text-sm mt-1">
            {clientes.length} cadastrados · {titulares.length} titulares
          </p>
        </div>
        <button
          onClick={() => {
            setTitularPara(undefined);
            setOpen(true);
          }}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          <UserPlus className="h-4 w-4" /> Novo titular
        </button>
      </div>

      {clientes.length === 0 ? (
        <EmptyState onAdd={() => setOpen(true)} />
      ) : (
        <div className="grid gap-3">
          {titulares.map((c) => {
            const deps = clientes.filter((d) => d.titularId === c.id);
            return (
              <div key={c.id} className="rounded-xl border border-border bg-card p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-medium">{c.nome}</p>
                    {c.nomeSocial && c.nomeSocial !== c.nome && (
                      <p className="text-xs text-muted-foreground">Nome social: {c.nomeSocial}</p>
                    )}
                    <p className="text-xs text-muted-foreground mt-1">
                      Nasc. {c.dataNascimento || "—"} · {c.documentos.length} doc(s) · {c.telefones.length} tel.
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setTitularPara(c.id);
                        setOpen(true);
                      }}
                      className="text-xs rounded-md border border-border px-3 py-1.5 hover:bg-secondary"
                    >
                      <Plus className="h-3 w-3 inline mr-1" /> Dependente
                    </button>
                    <button
                      onClick={() => actions.removeCliente(c.id)}
                      className="text-xs rounded-md border border-border px-3 py-1.5 hover:bg-destructive/20 hover:text-destructive"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                </div>
                {deps.length > 0 && (
                  <ul className="mt-4 pl-4 border-l border-border space-y-2">
                    {deps.map((d) => (
                      <li key={d.id} className="flex items-center justify-between text-sm">
                        <span>
                          ↳ {d.nome}
                          <span className="text-muted-foreground text-xs ml-2">dependente</span>
                        </span>
                        <button
                          onClick={() => actions.removeCliente(d.id)}
                          className="text-xs text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      )}

      {open && <ClienteDialog titularId={titularPara} onClose={() => setOpen(false)} />}
    </div>
  );
}

function EmptyState({ onAdd }: { onAdd: () => void }) {
  return (
    <div className="rounded-2xl border border-dashed border-border p-12 text-center">
      <p className="text-sm text-muted-foreground">Nenhum cliente cadastrado ainda.</p>
      <button
        onClick={onAdd}
        className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
      >
        <UserPlus className="h-4 w-4" /> Cadastrar primeiro cliente
      </button>
    </div>
  );
}

function ClienteDialog({ titularId, onClose }: { titularId?: string; onClose: () => void }) {
  const [nome, setNome] = useState("");
  const [nomeSocial, setNomeSocial] = useState("");
  const [dataNascimento, setDataNascimento] = useState("");
  const [docTipo, setDocTipo] = useState<TipoDocumentoKey>("CPF");
  const [docNumero, setDocNumero] = useState("");
  const [ddd, setDdd] = useState("");
  const [telNumero, setTelNumero] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!nome.trim()) return;
    actions.addCliente({
      nome: nome.trim(),
      nomeSocial: nomeSocial.trim() || nome.trim(),
      dataNascimento,
      telefones: ddd && telNumero ? [{ ddd, numero: telNumero }] : [],
      documentos: docNumero
        ? [{ id: crypto.randomUUID(), tipo: docTipo, numero: docNumero, dataExpedicao: new Date().toISOString().slice(0, 10) }]
        : [],
      titularId,
    });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-background/70 backdrop-blur-sm p-4" onClick={onClose}>
      <form
        onClick={(e) => e.stopPropagation()}
        onSubmit={submit}
        className="w-full max-w-lg rounded-2xl border border-border bg-card p-6 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">
            {titularId ? "Novo dependente" : "Novo titular"}
          </h2>
          <button type="button" onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <X className="h-4 w-4" />
          </button>
        </div>

        <Field label="Nome">
          <input value={nome} onChange={(e) => setNome(e.target.value)} className={inputCls} required />
        </Field>
        <Field label="Nome social (opcional)">
          <input value={nomeSocial} onChange={(e) => setNomeSocial(e.target.value)} className={inputCls} />
        </Field>
        <Field label="Data de nascimento">
          <input type="date" value={dataNascimento} onChange={(e) => setDataNascimento(e.target.value)} className={inputCls} />
        </Field>

        <div className="grid grid-cols-3 gap-2">
          <Field label="Documento">
            <select value={docTipo} onChange={(e) => setDocTipo(e.target.value as TipoDocumentoKey)} className={inputCls}>
              {Object.keys(TipoDocumento).map((k) => (
                <option key={k} value={k}>{k}</option>
              ))}
            </select>
          </Field>
          <div className="col-span-2">
            <Field label="Número">
              <input value={docNumero} onChange={(e) => setDocNumero(e.target.value)} className={inputCls} />
            </Field>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2">
          <Field label="DDD">
            <input value={ddd} onChange={(e) => setDdd(e.target.value)} className={inputCls} />
          </Field>
          <div className="col-span-3">
            <Field label="Telefone">
              <input value={telNumero} onChange={(e) => setTelNumero(e.target.value)} className={inputCls} />
            </Field>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button type="button" onClick={onClose} className="rounded-lg px-4 py-2 text-sm hover:bg-secondary">
            Cancelar
          </button>
          <button type="submit" className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
            Cadastrar
          </button>
        </div>
      </form>
    </div>
  );
}

const inputCls =
  "w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs text-muted-foreground">{label}</span>
      <div className="mt-1">{children}</div>
    </label>
  );
}
