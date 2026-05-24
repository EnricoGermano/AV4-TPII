import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Building2, Hotel, Users } from "lucide-react";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/")({
  component: Dashboard,
  head: () => ({
    meta: [{ title: "Visão geral · Atlantis" }],
  }),
});

function Dashboard() {
  const clientes = useStore((s) => s.clientes);
  const acomodacoes = useStore((s) => s.acomodacoes);
  const hospedagens = useStore((s) => s.hospedagens);

  const titulares = clientes.filter((c) => !c.titularId).length;
  const dependentes = clientes.length - titulares;

  const stats = [
    { label: "Clientes cadastrados", value: clientes.length, hint: `${titulares} titulares · ${dependentes} dependentes`, to: "/clientes", icon: Users },
    { label: "Acomodações", value: acomodacoes.length, hint: "Catálogo do hotel", to: "/acomodacoes", icon: Building2 },
    { label: "Hospedagens ativas", value: hospedagens.length, hint: "Check-ins registrados", to: "/hospedagens", icon: Hotel },
  ];

  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <p className="text-xs uppercase tracking-[0.2em] text-primary/80">Bem-vindo</p>
        <h1 className="text-4xl md:text-5xl font-semibold">Atlantis</h1>
        <p className="text-muted-foreground max-w-xl">
          O melhor sistema de gestão de clubes, hotéis e resorts. Cadastre clientes,
          organize acomodações e controle hospedagens em um único painel.
        </p>
      </header>

      <section className="grid gap-4 md:grid-cols-3">
        {stats.map(({ label, value, hint, to, icon: Icon }) => (
          <Link
            key={label}
            to={to}
            className="group relative rounded-2xl border border-border bg-card p-6 transition hover:border-primary/40 hover:shadow-[var(--shadow-glow)]"
          >
            <div className="flex items-center justify-between">
              <div className="h-10 w-10 rounded-xl bg-primary/10 grid place-items-center text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition" />
            </div>
            <p className="mt-6 text-4xl font-semibold tabular-nums">{value}</p>
            <p className="mt-1 text-sm font-medium">{label}</p>
            <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
          </Link>
        ))}
      </section>

      <section className="rounded-2xl border border-border bg-card/60 p-6 md:p-8">
        <h2 className="text-lg font-semibold">Começar agora</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Siga o fluxo recomendado para configurar o sistema.
        </p>
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            { n: 1, title: "Cadastre clientes", desc: "Titulares e dependentes com documentos.", to: "/clientes" },
            { n: 2, title: "Revise acomodações", desc: "7 tipos prontos — ajuste conforme o seu hotel.", to: "/acomodacoes" },
            { n: 3, title: "Crie hospedagens", desc: "Associe clientes a acomodações.", to: "/hospedagens" },
          ].map((step) => (
            <Link
              key={step.n}
              to={step.to}
              className="rounded-xl border border-border/60 p-4 hover:border-primary/40 hover:bg-secondary/40 transition"
            >
              <div className="text-xs text-primary font-mono">0{step.n}</div>
              <p className="mt-2 font-medium">{step.title}</p>
              <p className="text-sm text-muted-foreground mt-1">{step.desc}</p>
            </Link>
          ))}
        </ol>
      </section>
    </div>
  );
}
