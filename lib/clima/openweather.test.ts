import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
const { buscarClima, normalizar, ErroClima } = await import("./openweather");

const respostaLondres = {
  name: "London",
  coord: { lat: 51.51, lon: -0.13 },
  timezone: 0,
  sys: { country: "GB" },
  main: { temp: 11.6, feels_like: 10.2, temp_min: 10.4, temp_max: 12.9, humidity: 87 },
  wind: { speed: 5 },
  weather: [{ main: "Rain", description: "chuva leve", icon: "10d" }],
};

describe("normalizar", () => {
  it("devolve só os campos da tela, arredondados e com vento em km/h", () => {
    expect(normalizar(respostaLondres)).toEqual({
      cidade: "London",
      pais: "GB",
      temperatura: 12,
      sensacao: 10,
      minima: 10,
      maxima: 13,
      descricao: "chuva leve",
      condicao: "Rain",
      icone: "10d",
      umidade: 87,
      ventoKmh: 18,
      fusoSegundos: 0,
      lat: 51.51,
      lon: -0.13,
    });
  });

  it("aceita resposta sem país, vento ou condição", () => {
    const { sys, wind, weather, ...resto } = respostaLondres;
    void sys; void wind; void weather;
    const c = normalizar(resto);
    expect(c.pais).toBe("");
    expect(c.ventoKmh).toBe(0);
    expect(c.icone).toBe("");
  });
});

describe("buscarClima", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  async function codigoDoErro(promessa: Promise<unknown>) {
    try {
      await promessa;
    } catch (e) {
      return e instanceof ErroClima ? e.codigo : "outro";
    }
    return "sem erro";
  }

  it("sem chave configurada → configuracao", async () => {
    vi.stubEnv("OPENWEATHER_API_KEY", "");
    expect(await codigoDoErro(buscarClima("London"))).toBe("configuracao");
  });

  it.each([
    [404, "nao_encontrada"],
    [429, "limite"],
    [500, "indisponivel"],
  ])("status %i → %s", async (status, codigo) => {
    vi.stubEnv("OPENWEATHER_API_KEY", "teste");
    vi.stubGlobal("fetch", vi.fn(async () => new Response("{}", { status })));
    expect(await codigoDoErro(buscarClima("Xyz"))).toBe(codigo);
  });

  it("falha de rede → indisponivel", async () => {
    vi.stubEnv("OPENWEATHER_API_KEY", "teste");
    vi.stubGlobal("fetch", vi.fn(async () => { throw new TypeError("rede"); }));
    expect(await codigoDoErro(buscarClima("London"))).toBe("indisponivel");
  });

  it("sucesso → clima normalizado, chave vai na URL do servidor", async () => {
    vi.stubEnv("OPENWEATHER_API_KEY", "teste");
    const fetchMock = vi.fn(async () => Response.json(respostaLondres));
    vi.stubGlobal("fetch", fetchMock);
    const clima = await buscarClima("London");
    expect(clima.ventoKmh).toBe(18);
    const url = String((fetchMock.mock.calls[0] as unknown[])[0]);
    expect(url).toContain("q=London");
    expect(url).toContain("units=metric");
    expect(url).toContain("appid=teste");
  });
});
