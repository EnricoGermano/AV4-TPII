import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { Building2, Hotel, LayoutDashboard, Users } from "lucide-react";
import type { ComponentType } from "react";

const nav: { to: string; label: string; icon: ComponentType<{ className?: string }> }[] = [
  { to: "/", label: "Visão geral", icon: LayoutDashboard },
  { to: "/clientes", label: "Clientes", icon: Users },
  { to: "/acomodacoes", label: "Acomodações", icon: Building2 },
  { to: "/hospedagens", label: "Hospedagens", icon: Hotel },
  { to: "/gerson", label: "Gerson", icon: Users },
];

export function LayoutPrincipal() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="min-h-screen flex" style={{ background: "var(--gradient-hero), var(--color-background)" }}>
      <aside className="hidden md:flex w-64 flex-col border-r border-sidebar-border bg-sidebar/80 backdrop-blur">
        <div className="px-6 py-7">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-primary/15 grid place-items-center ring-1 ring-primary/30">
              <Hotel className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-base font-semibold tracking-tight">Atlantis</p>
              <p className="text-xs text-muted-foreground">Gestão hoteleira</p>
            </div>
          </div>
        </div>
        <nav className="px-3 flex-1 space-y-1">
          {nav.map((item) => {
            const active = pathname === item.to;
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                  active
                    ? "bg-primary/15 text-primary-foreground text-foreground ring-1 ring-primary/25"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-6 text-xs text-muted-foreground">v1.0 · dados locais</div>
      </aside>

      <div className="flex-1 min-w-0">
        <header className="md:hidden flex items-center gap-2 px-4 py-3 border-b border-sidebar-border bg-sidebar/80 backdrop-blur overflow-x-auto">
          {nav.map((item) => {
            const active = pathname === item.to;
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-2 rounded-md px-3 py-1.5 text-xs whitespace-nowrap ${
                  active ? "bg-primary/20 text-foreground" : "text-muted-foreground"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </Link>
            );
          })}
        </header>
        <main className="px-6 md:px-10 py-8 max-w-7xl mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}