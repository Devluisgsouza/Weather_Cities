import type { TemaClima } from "../clima/conversoes";

/** Cor do halo de atmosfera do globo em cada clima (mais clara que o fundo, para brilhar). */
export const COR_ATMOSFERA: Record<TemaClima, string> = {
  clear: "#4fc3f7",
  cloud: "#90a4ae",
  rain: "#5c6bc0",
  storm: "#9c4dcc",
  snow: "#b3e5fc",
  mist: "#b0bec5",
  default: "#4fc3f7",
};

/** Cor dos pontos dos continentes. */
export const COR_PONTOS = "#4fc3f7";
