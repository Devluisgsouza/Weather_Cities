// Hora local da cidade a partir do deslocamento do fuso que a API informa (segundos em relação ao UTC).
// Calculado no cliente: o servidor da Vercel roda em UTC.

export function horaLocal(agoraMs: number, fusoSegundos: number): string {
  const local = new Date(agoraMs + fusoSegundos * 1000);
  const h = String(local.getUTCHours()).padStart(2, "0");
  const m = String(local.getUTCMinutes()).padStart(2, "0");
  return `${h}:${m}`;
}

/** O ícone do OpenWeatherMap termina em "n" à noite (ex.: "01n"). */
export function ehNoite(icone: string): boolean {
  return icone.endsWith("n");
}
