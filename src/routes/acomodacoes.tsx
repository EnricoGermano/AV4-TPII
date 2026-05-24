import { createFileRoute } from "@tanstack/react-router";
import { Bed, Car, Snowflake, Star } from "lucide-react";
import { useStore } from "@/lib/store";
import { NomeAcomodacao } from "@/lib/tipos";

export const Route = createFileRoute("/acomodacoes")({
  component: AcomodacoesPage,
  head: () => ({ meta: [{ title: "Acomodações · Atlantis" }] }),
});

function AcomodacoesPage() {
  const acomodacoes = useStore((s) => s.acomodacoes);

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-semibold">Acomodações</h1>
        <p className="text-muted-foreground text-sm mt-1">
          {acomodacoes.length} tipos disponíveis no catálogo.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {acomodacoes.map((a) => (
          <article key={a.id} className="rounded-2xl border border-border bg-card p-6 hover:border-primary/40 transition">
            <div className="flex items-start justify-between gap-2">
              <h2 className="font-semibold leading-snug">{NomeAcomodacao[a.nome]}</h2>
              {a.suite && (
                <span className="inline-flex items-center gap-1 text-xs rounded-full bg-primary/15 text-primary px-2 py-0.5">
                  <Star className="h-3 w-3" /> Suíte
                </span>
              )}
            </div>
            <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
              <Spec icon={<Bed className="h-4 w-4" />} label="Solteiro" value={a.camaSolteiro} />
              <Spec icon={<Bed className="h-4 w-4" />} label="Casal" value={a.camaCasal} />
              <Spec icon={<Snowflake className="h-4 w-4" />} label="Climatização" value={a.climatizacao ? "Sim" : "Não"} />
              <Spec icon={<Car className="h-4 w-4" />} label="Garagem" value={a.garagem ? "Sim" : "Não"} />
            </dl>
          </article>
        ))}
      </div>
    </div>
  );
}

function Spec({ icon, label, value }: { icon: React.ReactNode; label: string; value: React.ReactNode }) {
  return (
    <div className="rounded-lg bg-secondary/40 px-3 py-2">
      <div className="text-xs text-muted-foreground flex items-center gap-1.5">{icon}{label}</div>
      <div className="text-sm font-medium mt-0.5 tabular-nums">{value}</div>
    </div>
  );
}
