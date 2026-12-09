// Quanto de cada efeito a cena mostra (0 a 1), conforme o clima real ou a etapa da jornada.
// Puro — testado em intensidades.test.ts.
import type { TemaClima } from "../clima/conversoes";
import type { EfeitoEtapa } from "../conteudo";

export type Intensidades = {
  calor: number;
  nuvens: number;
  vento: number;
  chuva: number;
  tempestade: number;
  neve: number;
  nevoa: number;
};

export const NENHUM_EFEITO: Intensidades = {
  calor: 0,
  nuvens: 0,
  vento: 0,
  chuva: 0,
  tempestade: 0,
  neve: 0,
  nevoa: 0,
};

const DO_TEMA: Record<TemaClima, Partial<Intensidades>> = {
  clear: {},
  cloud: { nuvens: 1 },
  rain: { nuvens: 0.8, chuva: 1 },
  storm: { nuvens: 1, chuva: 1, tempestade: 1 },
  snow: { nuvens: 0.6, neve: 1 },
  mist: { nevoa: 1, nuvens: 0.3 },
  default: {},
};

const DA_ETAPA: Record<EfeitoEtapa, Partial<Intensidades>> = {
  calor: { calor: 1 },
  nuvens: { nuvens: 1, nevoa: 0.25 },
  vento: { vento: 1 },
  chuva: { nuvens: 0.8, chuva: 1, tempestade: 1 },
  neve: { nuvens: 0.5, neve: 1, nevoa: 0.8 },
  globo: {},
};

/**
 * Na jornada (etapa 0..n-1), a cena demonstra o efeito da etapa;
 * no topo, depois da jornada e na última etapa, mostra o clima real da cidade buscada.
 */
export function intensidadesAlvo(tema: TemaClima, etapa: number, efeitos: EfeitoEtapa[]): Intensidades {
  const efeito = etapa >= 0 && etapa < efeitos.length ? efeitos[etapa] : null;
  const parcial = efeito && efeito !== "globo" ? DA_ETAPA[efeito] : DO_TEMA[tema];
  return { ...NENHUM_EFEITO, ...parcial };
}
