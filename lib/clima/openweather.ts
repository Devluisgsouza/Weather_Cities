import "server-only";
import { z } from "zod";
import { msParaKmh } from "./conversoes";
import type { Clima, CodigoErroClima } from "./tipos";

// Só os campos que usamos; o resto da resposta é ignorado.
const respostaOpenWeather = z.object({
  name: z.string().default(""),
  coord: z.object({ lat: z.number(), lon: z.number() }),
  timezone: z.number().default(0),
  sys: z.object({ country: z.string().optional() }).default({}),
  main: z.object({
    temp: z.number(),
    feels_like: z.number(),
    temp_min: z.number(),
    temp_max: z.number(),
    humidity: z.number(),
  }),
  wind: z.object({ speed: z.number() }).default({ speed: 0 }),
  weather: z
    .array(z.object({ main: z.string(), description: z.string(), icon: z.string() }))
    .default([]),
});

export class ErroClima extends Error {
  constructor(public readonly codigo: CodigoErroClima) {
    super(codigo);
    this.name = "ErroClima";
  }
}

/** Cache por cidade: o clima atual não muda a cada segundo e o plano grátis tem cota. */
const CACHE_SEGUNDOS = 600;

export function normalizar(dados: unknown): Clima {
  const d = respostaOpenWeather.parse(dados);
  const principal = d.weather[0];

  return {
    cidade: d.name,
    pais: d.sys.country ?? "",
    temperatura: Math.round(d.main.temp),
    sensacao: Math.round(d.main.feels_like),
    minima: Math.round(d.main.temp_min),
    maxima: Math.round(d.main.temp_max),
    descricao: principal?.description ?? "",
    condicao: principal?.main ?? "",
    icone: principal?.icon ?? "",
    umidade: d.main.humidity,
    ventoKmh: msParaKmh(d.wind.speed),
    fusoSegundos: d.timezone,
    lat: d.coord.lat,
    lon: d.coord.lon,
  };
}

export async function buscarClima(cidade: string): Promise<Clima> {
  const chave = process.env.OPENWEATHER_API_KEY;
  if (!chave) throw new ErroClima("configuracao");

  const url = new URL("https://api.openweathermap.org/data/2.5/weather");
  url.searchParams.set("q", cidade);
  url.searchParams.set("units", "metric");
  url.searchParams.set("lang", "pt_br");
  url.searchParams.set("appid", chave);

  let res: Response;
  try {
    res = await fetch(url, {
      signal: AbortSignal.timeout(8000),
      next: { revalidate: CACHE_SEGUNDOS },
    });
  } catch {
    throw new ErroClima("indisponivel");
  }

  if (res.status === 404) throw new ErroClima("nao_encontrada");
  if (res.status === 429) throw new ErroClima("limite");
  if (!res.ok) throw new ErroClima("indisponivel");

  try {
    return normalizar(await res.json());
  } catch {
    throw new ErroClima("indisponivel");
  }
}
