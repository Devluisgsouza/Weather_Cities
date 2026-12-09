// Gera public/globo-pontos.json: pontos (lat, lon) sobre os continentes, para o globo de pontos.
// Dados: Natural Earth (domínio público) via pacote world-atlas. Rodar: pnpm gerar:globo
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { feature } from "topojson-client";
import { geoContains } from "d3-geo";

const require = createRequire(import.meta.url);
const topo = JSON.parse(readFileSync(require.resolve("world-atlas/land-110m.json"), "utf8"));
const terra = feature(topo, topo.objects.land);

// Distribuição uniforme na esfera (espiral de Fibonacci)
const TOTAL = 42000;
const ouro = Math.PI * (3 - Math.sqrt(5));
const pontos = [];
for (let i = 0; i < TOTAL; i++) {
  const y = 1 - (i / (TOTAL - 1)) * 2;
  const theta = ouro * i;
  const lat = (Math.asin(y) * 180) / Math.PI;
  let lon = ((theta * 180) / Math.PI) % 360;
  if (lon > 180) lon -= 360;
  if (lat < -60) continue; // Antártida fica de fora: polui o polo sul sem informar nada
  if (geoContains(terra, [lon, lat])) pontos.push(+lat.toFixed(2), +lon.toFixed(2));
}

writeFileSync("public/globo-pontos.json", JSON.stringify(pontos));
console.log(`${pontos.length / 2} pontos gravados em public/globo-pontos.json`);
