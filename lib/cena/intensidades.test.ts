import { describe, expect, it } from "vitest";
import { CONTINENTES } from "../cidades";
import { ETAPAS, FAQ, NAVEGACAO } from "../conteudo";
import { intensidadesAlvo, NENHUM_EFEITO } from "./intensidades";

const efeitos = ETAPAS.map((e) => e.efeito);

describe("intensidadesAlvo", () => {
  it("no topo mostra o clima real", () => {
    expect(intensidadesAlvo("storm", -1, efeitos)).toMatchObject({ chuva: 1, tempestade: 1, nuvens: 1 });
    expect(intensidadesAlvo("clear", -1, efeitos)).toEqual(NENHUM_EFEITO);
  });

  it("na jornada demonstra o efeito da etapa, qualquer que seja o clima", () => {
    expect(intensidadesAlvo("clear", 0, efeitos).calor).toBe(1);
    expect(intensidadesAlvo("storm", 2, efeitos)).toMatchObject({ vento: 1, chuva: 0 });
    expect(intensidadesAlvo("clear", 4, efeitos)).toMatchObject({ neve: 1 });
  });

  it("na última etapa e depois da jornada volta ao clima real", () => {
    expect(intensidadesAlvo("snow", efeitos.length - 1, efeitos).neve).toBe(1);
    expect(intensidadesAlvo("rain", efeitos.length, efeitos).chuva).toBe(1);
  });
});

describe("conteúdo", () => {
  it("cidades com coordenadas válidas e sem repetição", () => {
    const todas = CONTINENTES.flatMap((c) => c.cidades);
    expect(todas).toHaveLength(40);
    expect(new Set(todas.map((c) => c.busca)).size).toBe(40);
    for (const c of todas) {
      expect(Math.abs(c.lat)).toBeLessThanOrEqual(90);
      expect(Math.abs(c.lon)).toBeLessThanOrEqual(180);
    }
  });

  it("âncoras da navegação são únicas e a jornada tem 6 etapas", () => {
    expect(new Set(NAVEGACAO.map((n) => n.id)).size).toBe(NAVEGACAO.length);
    expect(ETAPAS).toHaveLength(6);
    expect(FAQ.length).toBeGreaterThan(0);
  });
});
