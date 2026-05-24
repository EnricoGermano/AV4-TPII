import { createFileRoute, Link } from "@tanstack/react-router";
import { Hotel, Trash2, X } from "lucide-react";
import { useState } from "react";
import { actions, useStore } from "@/lib/store";
import { NomeAcomodacao } from "@/lib/tipos";

export const Route = createFileRoute("/hospedagens")({
  component: HospedagensPage,
  head: () => ({ meta: [{ title: "Hospedagens · Atlantis" }] }),
});

function HospedagensPage() {
  const clientes = useStore((s) => s.clientes);
  const acomodacoes = useStore((s) => s.acomodacoes);
  const hospedagens = useStore((s) => s.hospedagens);
  const [open, setOpen] = useState(false);

  const titulares = clientes.filter((c) => !c.titularId);

  return (
    <div className="space-y-8">
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-semibold">Hospedagens</h1>
          <p className="text-muted-foreground text-sm mt-1">
            {hospedagens.length} ativa(s).
          </p>
        </div>
        <button
          disabled={titulares.length === 0 || acomodacoes.length === 0}
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Hotel className="h-4 w-4" /> Nova hospedagem
        </button>
      </div>

      {titulares.length === 0 && (
        <div className="rounded-xl border border-dashed border-border p-6 text-sm text-muted-foreground">
          Cadastre ao menos um <Link to="/clientes" className="text-primary underline">titular</Link> para iniciar uma hospedagem.
        </div>
      )}

      {hospedagens.length > 0 && (
        <div className="rounded-2xl border border-border bg-card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-secondary/40 text-muted-foreground">
              <tr>
                <th className="text-left font-medium px-4 py-3">Cliente</th>
                <th className="text-left font-medium px-4 py-3">Acomodação</th>
                <th className="text-left font-medium px-4 py-3">Entrada</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {hospedagens.map((h) => {
                const cli = clientes.find((c) => c.id === h.clienteId);
                const ac = acomodacoes.find((a) => a.id === h.acomodacaoId);
                return (
                  <tr key={h.id} className="border-t border-border">
                    <td className="px-4 py-3">{cli?.nome ?? "—"}</td>
                    <td className="px-4 py-3">{ac ? NomeAcomodacao[ac.nome] : "—"}</td>
                    <td className="px-4 py-3 text-muted-foreground tabular-nums">
                      {new Date(h.dataEntrada).toLocaleString("pt-BR")}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => actions.removeHospedagem(h.id)}
                        className="text-xs text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {open && <HospedagemDialog onClose={() => setOpen(false)} />}
    </div>
  );
}

function HospedagemDialog({ onClose }: { onClose: () => void }) {
  const clientes = useStore((s) => s.clientes);
  const acomodacoes = useStore((s) => s.acomodacoes);
  const titulares = clientes.filter((c) => !c.titularId);

  const [clienteId, setClienteId] = useState(titulares[0]?.id ?? "");
  const [acomodacaoId, setAcomodacaoId] = useState(acomodacoes[0]?.id ?? "");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!clienteId || !acomodacaoId) return;
    actions.addHospedagem(clienteId, acomodacaoId);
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
          <h2 className="text-lg font-semibold">Nova hospedagem</h2>
          <button type="button" onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <X className="h-4 w-4" />
          </button>
        </div>

        <label className="block">
          <span className="text-xs text-muted-foreground">Cliente titular</span>
          <select value={clienteId} onChange={(e) => setClienteId(e.target.value)} className={inputCls + " mt-1"}>
            {titulares.map((c) => (
              <option key={c.id} value={c.id}>{c.nome}</option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-xs text-muted-foreground">Acomodação</span>
          <select value={acomodacaoId} onChange={(e) => setAcomodacaoId(e.target.value)} className={inputCls + " mt-1"}>
            {acomodacoes.map((a) => (
              <option key={a.id} value={a.id}>{NomeAcomodacao[a.nome]}</option>
            ))}
          </select>
        </label>

        <div className="flex justify-end gap-2 pt-2">
          <button type="button" onClick={onClose} className="rounded-lg px-4 py-2 text-sm hover:bg-secondary">
            Cancelar
          </button>
          <button type="submit" className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
            Confirmar
          </button>
        </div>
      </form>
    </div>
  );
}

const inputCls =
  "w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20";
