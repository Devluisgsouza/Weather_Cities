// Funções puras de conversão — sem dependência de rede, testadas em conversoes.test.ts.

/** O OpenWeatherMap manda o vento em m/s com units=metric; a tela mostra km/h. */
export function msParaKmh(metrosPorSegundo: number): number {
  return Math.round(metrosPorSegundo * 3.6);
}

export type TemaClima = "clear" | "cloud" | "rain" | "storm" | "snow" | "mist" | "default";

/** Escolhe o tema visual a partir do grupo da condição (weather[0].main). */
export function temaDaCondicao(condicao: string): TemaClima {
  const c = condicao.toLowerCase();

  if (c.includes("clear")) return "clear";
  if (c.includes("cloud")) return "cloud";
  if (c.includes("rain") || c.includes("drizzle")) return "rain";
  if (c.includes("thunder") || c.includes("storm")) return "storm";
  if (c.includes("snow")) return "snow";
  if (c.includes("mist") || c.includes("fog") || c.includes("haze")) return "mist";
  return "default";
}

export type CoresTema = {
  orb1: string;
  orb2: string;
  /** Gradiente do fundo da página. */
  fundo: string;
  /** Cor sólida: fundo do <html> (overscroll) e barra do navegador. */
  solido: string;
};

export const CORES_DO_TEMA: Record<TemaClima, CoresTema> = {
  clear: {
    orb1: "#1565c0",
    orb2: "#0288d1",
    fundo: "linear-gradient(135deg, #0d1b3e 0%, #0a2a5c 50%, #071a3e 100%)",
    solido: "#0a2a5c",
  },
  cloud: {
    orb1: "#37474f",
    orb2: "#546e7a",
    fundo: "linear-gradient(135deg, #1a1f2e 0%, #263238 50%, #1a1f2e 100%)",
    solido: "#263238",
  },
  rain: {
    orb1: "#1a237e",
    orb2: "#283593",
    fundo: "linear-gradient(135deg, #0a0f1e 0%, #0d1b3e 50%, #0a0f1e 100%)",
    solido: "#0d1b3e",
  },
  storm: {
    orb1: "#1a0033",
    orb2: "#4a148c",
    fundo: "linear-gradient(135deg, #050510 0%, #0f0520 50%, #050510 100%)",
    solido: "#0f0520",
  },
  snow: {
    orb1: "#4fc3f7",
    orb2: "#b3e5fc",
    fundo: "linear-gradient(135deg, #1a2a3a 0%, #1e3a4a 50%, #1a2a3a 100%)",
    solido: "#1e3a4a",
  },
  mist: {
    orb1: "#455a64",
    orb2: "#607d8b",
    fundo: "linear-gradient(135deg, #1a1f26 0%, #243040 50%, #1a1f26 100%)",
    solido: "#243040",
  },
  default: {
    orb1: "#1565c0",
    orb2: "#0288d1",
    fundo: "linear-gradient(135deg, #0a0f1e 0%, #0d1829 50%, #0a0f1e 100%)",
    solido: "#0a0f1e",
  },
};
