import { useSyncExternalStore } from "react";
import type { Acomodacao, Cliente, Hospedagem } from "./tipos";

interface State {
  clientes: Cliente[];
  acomodacoes: Acomodacao[];
  hospedagens: Hospedagem[];
}

const STORAGE_KEY = "atlantis-store-v1";

const seedAcomodacoes = (): Acomodacao[] => [
  { id: crypto.randomUUID(), nome: "SolteiroSimples", camaSolteiro: 1, camaCasal: 0, suite: false, climatizacao: true, garagem: false },
  { id: crypto.randomUUID(), nome: "CasalSimples", camaSolteiro: 0, camaCasal: 1, suite: false, climatizacao: true, garagem: false },
  { id: crypto.randomUUID(), nome: "FamiliaSimples", camaSolteiro: 2, camaCasal: 1, suite: false, climatizacao: true, garagem: true },
  { id: crypto.randomUUID(), nome: "FamiliaMais", camaSolteiro: 5, camaCasal: 1, suite: true, climatizacao: true, garagem: true },
  { id: crypto.randomUUID(), nome: "SolteiroMais", camaSolteiro: 1, camaCasal: 0, suite: false, climatizacao: true, garagem: true },
  { id: crypto.randomUUID(), nome: "FamiliaSuper", camaSolteiro: 6, camaCasal: 2, suite: true, climatizacao: true, garagem: true },
  { id: crypto.randomUUID(), nome: "SuiteGerson", camaSolteiro: 0, camaCasal: 1, suite: true, climatizacao: true, garagem: true },
];

let state: State = { clientes: [], acomodacoes: [], hospedagens: [] };
const listeners = new Set<() => void>();

function load() {
  if (typeof window === "undefined") return;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      state = JSON.parse(raw);
    } else {
      state = { clientes: [], acomodacoes: seedAcomodacoes(), hospedagens: [] };
      persist();
    }
  } catch {
    state = { clientes: [], acomodacoes: seedAcomodacoes(), hospedagens: [] };
  }
}

function persist() {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function emit() {
  persist();
  listeners.forEach((l) => l());
}

let loaded = false;
function ensureLoaded() {
  if (!loaded && typeof window !== "undefined") {
    load();
    loaded = true;
  }
}

export function useStore<T>(selector: (s: State) => T): T {
  ensureLoaded();
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => selector(state),
    () => selector({ clientes: [], acomodacoes: [], hospedagens: [] }),
  );
}

export const actions = {
  addCliente(c: Omit<Cliente, "id" | "dataCadastro">) {
    state = {
      ...state,
      clientes: [...state.clientes, { ...c, id: crypto.randomUUID(), dataCadastro: new Date().toISOString() }],
    };
    emit();
  },
  removeCliente(id: string) {
    state = {
      ...state,
      clientes: state.clientes.filter((c) => c.id !== id && c.titularId !== id),
      hospedagens: state.hospedagens.filter((h) => h.clienteId !== id),
    };
    emit();
  },
  addHospedagem(clienteId: string, acomodacaoId: string) {
    state = {
      ...state,
      hospedagens: [
        ...state.hospedagens,
        { id: crypto.randomUUID(), clienteId, acomodacaoId, dataEntrada: new Date().toISOString() },
      ],
    };
    emit();
  },
  removeHospedagem(id: string) {
    state = { ...state, hospedagens: state.hospedagens.filter((h) => h.id !== id) };
    emit();
  },
};
