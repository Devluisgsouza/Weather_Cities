import { describe, expect, it } from "vitest";
import { msParaKmh, temaDaCondicao } from "./conversoes";

describe("msParaKmh", () => {
  it("converte m/s para km/h arredondando", () => {
    expect(msParaKmh(10)).toBe(36);
    expect(msParaKmh(0)).toBe(0);
    expect(msParaKmh(4.12)).toBe(15);
  });
});

describe("temaDaCondicao", () => {
  it.each([
    ["Clear", "clear"],
    ["Clouds", "cloud"],
    ["Rain", "rain"],
    ["Drizzle", "rain"],
    ["Thunderstorm", "storm"],
    ["Snow", "snow"],
    ["Mist", "mist"],
    ["Fog", "mist"],
    ["Haze", "mist"],
    ["Tornado", "default"],
    ["", "default"],
  ])("%s → %s", (condicao, tema) => {
    expect(temaDaCondicao(condicao)).toBe(tema);
  });
});
