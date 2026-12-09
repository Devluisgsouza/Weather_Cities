"use client";

import { useRef } from "react";
import { atualizarCena, lerEstadoCena } from "@/lib/cena/estado";

/**
 * Camada atrás do conteúdo do hero que gira o globo ao arrastar na horizontal.
 * `touch-action: pan-y` deixa o dedo rolar a página na vertical normalmente.
 */
export function ArrasteGlobo() {
  const ultimoX = useRef<number | null>(null);

  return (
    <div
      className="arraste-globo"
      aria-hidden="true"
      onPointerDown={(e) => {
        ultimoX.current = e.clientX;
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (ultimoX.current === null) return;
        const dx = e.clientX - ultimoX.current;
        ultimoX.current = e.clientX;
        atualizarCena({ giroManual: lerEstadoCena().giroManual + dx * 0.006 });
      }}
      onPointerUp={() => (ultimoX.current = null)}
      onPointerCancel={() => (ultimoX.current = null)}
    />
  );
}
