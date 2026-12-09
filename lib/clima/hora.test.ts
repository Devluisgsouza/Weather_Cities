import { describe, expect, it } from "vitest";
import { ehNoite, horaLocal } from "./hora";

describe("horaLocal", () => {
  const meioDiaUtc = Date.UTC(2026, 11, 8, 12, 5);
  it("aplica o fuso em segundos", () => {
    expect(horaLocal(meioDiaUtc, 0)).toBe("12:05");
    expect(horaLocal(meioDiaUtc, -10800)).toBe("09:05");
    expect(horaLocal(meioDiaUtc, 32400)).toBe("21:05");
    expect(horaLocal(meioDiaUtc, 19800)).toBe("17:35");
  });
  it("vira o dia", () => {
    expect(horaLocal(Date.UTC(2026, 11, 8, 23, 0), 7200)).toBe("01:00");
  });
});

describe("ehNoite", () => {
  it("lê o sufixo do ícone", () => {
    expect(ehNoite("01n")).toBe(true);
    expect(ehNoite("10d")).toBe(false);
    expect(ehNoite("")).toBe(false);
  });
});
