// Matemática do globo — pura, testada em geo.test.ts.
// Convenção: lat 0 / lon 0 fica de frente para a câmera (+Z); +Y é o polo norte.

const GRAU = Math.PI / 180;

/** Posição (x, y, z) de uma coordenada na superfície de uma esfera de raio `raio`. */
export function pontoNaEsfera(lat: number, lon: number, raio = 1): [number, number, number] {
  const fi = lat * GRAU;
  const lambda = lon * GRAU;
  return [raio * Math.cos(fi) * Math.sin(lambda), raio * Math.sin(fi), raio * Math.cos(fi) * Math.cos(lambda)];
}

/**
 * Rotação do globo (Euler na ordem "XYZ") que traz a coordenada para a frente da câmera.
 * x inclina para a latitude, y gira para a longitude.
 */
export function rotacaoParaCoordenada(lat: number, lon: number): { x: number; y: number } {
  return { x: lat * GRAU, y: -lon * GRAU };
}

/** Ângulo equivalente a `alvo` mais próximo de `atual`, para o globo girar pelo caminho curto. */
export function anguloMaisProximo(atual: number, alvo: number): number {
  const volta = Math.PI * 2;
  let diferenca = (alvo - atual) % volta;
  if (diferenca > Math.PI) diferenca -= volta;
  if (diferenca < -Math.PI) diferenca += volta;
  return atual + diferenca;
}
