// Rolagem até as âncoras, parando logo abaixo do header fixo com o mesmo respiro em toda seção.
import type Lenis from "lenis";

/** Espaço entre a base do header e o topo da seção (igual ao scroll-margin-top do CSS). */
export const RESPIRO_ANCORA = 24;

let lenisAtual: Lenis | null = null;

export function definirLenis(l: Lenis | null) {
  lenisAtual = l;
}

export function rolarPara(id: string) {
  const alvo = document.getElementById(id);
  if (!alvo) return;

  const header = document.querySelector<HTMLElement>(".cabecalho");
  const deslocamento = (header?.offsetHeight ?? 0) + RESPIRO_ANCORA;

  // O hero começa no topo da página: rolar até 0 em vez de cortar o fundo.
  if (lenisAtual) {
    lenisAtual.scrollTo(id === "clima" ? 0 : alvo, { offset: -deslocamento, duration: 1.2 });
  } else {
    const topo = id === "clima" ? 0 : alvo.getBoundingClientRect().top + window.scrollY - deslocamento;
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: topo, behavior: reduzido ? "auto" : "smooth" });
  }
  history.replaceState(null, "", `#${id}`);
}
