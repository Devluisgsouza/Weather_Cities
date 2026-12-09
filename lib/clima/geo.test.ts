import { describe, expect, it } from "vitest";
import { anguloMaisProximo, pontoNaEsfera, rotacaoParaCoordenada } from "./geo";

// Aplica a rotação Euler "XYZ" do three.js (vetor recebe Rz, depois Ry, depois Rx).
function girar([x, y, z]: [number, number, number], rx: number, ry: number) {
  const x1 = x * Math.cos(ry) + z * Math.sin(ry);
  const z1 = -x * Math.sin(ry) + z * Math.cos(ry);
  const y2 = y * Math.cos(rx) - z1 * Math.sin(rx);
  const z2 = y * Math.sin(rx) + z1 * Math.cos(rx);
  return [x1, y2, z2];
}

describe("pontoNaEsfera", () => {
  it("lat 0 / lon 0 fica de frente (+Z) e o polo norte em +Y", () => {
    const [x, y, z] = pontoNaEsfera(0, 0);
    expect([x, y, z].map((v) => +v.toFixed(6))).toEqual([0, 0, 1]);
    expect(pontoNaEsfera(90, 0)[1]).toBeCloseTo(1);
  });
});

describe("rotacaoParaCoordenada", () => {
  it.each([
    [-23.55, -46.63],
    [51.51, -0.13],
    [35.68, 139.69],
    [-33.87, 151.21],
  ])("traz (%f, %f) para a frente da câmera", (lat, lon) => {
    const r = rotacaoParaCoordenada(lat, lon);
    const [x, y, z] = girar(pontoNaEsfera(lat, lon), r.x, r.y);
    expect(x).toBeCloseTo(0);
    expect(y).toBeCloseTo(0);
    expect(z).toBeCloseTo(1);
  });
});

describe("anguloMaisProximo", () => {
  it("gira pelo caminho curto", () => {
    expect(anguloMaisProximo(0, 3 * Math.PI / 2)).toBeCloseTo(-Math.PI / 2);
    expect(anguloMaisProximo(4 * Math.PI, 0.1)).toBeCloseTo(4 * Math.PI + 0.1);
    expect(anguloMaisProximo(1, 1)).toBe(1);
  });
});
