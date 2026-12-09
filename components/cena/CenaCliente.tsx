"use client";

import dynamic from "next/dynamic";
import { Component, useSyncExternalStore, type ReactNode } from "react";

// Three.js só no navegador e em pacote separado: a página aparece antes do 3D.
const Cena = dynamic(() => import("./Cena"), { ssr: false });

/** Sem WebGL o site segue com o fundo estático do tema. */
class LimiteDeErro extends Component<{ children: ReactNode }, { falhou: boolean }> {
  state = { falhou: false };
  static getDerivedStateFromError() {
    return { falhou: true };
  }
  render() {
    return this.state.falhou ? null : this.props.children;
  }
}

type Suporte = { webgl: boolean; leve: boolean };
const SEM_SUPORTE: Suporte = { webgl: false, leve: true };
let suporteCache: Suporte | null = null;

function detectarSuporte(): Suporte {
  if (suporteCache) return suporteCache;
  let webgl = false;
  try {
    const c = document.createElement("canvas");
    webgl = !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    webgl = false;
  }
  const leve = window.matchMedia("(max-width: 899px), (pointer: coarse)").matches || (navigator.hardwareConcurrency ?? 8) <= 4;
  suporteCache = { webgl, leve };
  return suporteCache;
}

const nadaAssinar = () => () => {};

export function CenaCliente() {
  const suporte = useSyncExternalStore(nadaAssinar, detectarSuporte, () => SEM_SUPORTE);
  if (!suporte.webgl) return null;
  return (
    <LimiteDeErro>
      <Cena leve={suporte.leve} />
    </LimiteDeErro>
  );
}
