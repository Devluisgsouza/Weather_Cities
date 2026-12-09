// Estado compartilhado entre a página (React) e a cena 3D.
// A cena lê com `lerEstadoCena()` dentro do useFrame (sem re-render a cada quadro);
// componentes React assinam com `useEstadoCena`.
import { useSyncExternalStore } from "react";
import type { TemaClima } from "../clima/conversoes";

export type EstadoCena = {
  tema: TemaClima;
  /** Cidade para onde o globo deve girar; null = rotação livre. */
  alvo: { lat: number; lon: number } | null;
  /** -1 = topo (hero); 0..5 = etapa da jornada; 6 = depois da jornada. */
  etapa: number;
  /** Giro manual acumulado pelo arraste no hero (radianos). */
  giroManual: number;
  movimentoReduzido: boolean;
};

let estado: EstadoCena = {
  tema: "default",
  alvo: null,
  etapa: -1,
  giroManual: 0,
  movimentoReduzido: false,
};

const ouvintes = new Set<() => void>();

export function lerEstadoCena(): EstadoCena {
  return estado;
}

export function atualizarCena(parcial: Partial<EstadoCena>) {
  estado = { ...estado, ...parcial };
  ouvintes.forEach((o) => o());
}

function assinar(ouvinte: () => void) {
  ouvintes.add(ouvinte);
  return () => ouvintes.delete(ouvinte);
}

export function useEstadoCena<T>(seletor: (e: EstadoCena) => T): T {
  return useSyncExternalStore(
    assinar,
    () => seletor(estado),
    () => seletor(estado),
  );
}
