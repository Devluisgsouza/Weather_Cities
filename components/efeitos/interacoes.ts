"use client";

import { gsap } from "gsap";
import { useEffect, type RefObject } from "react";

/** Só onde existe mouse de verdade (no toque, hover "gruda"). */
function temMouse() {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Botão magnético: acompanha o cursor de leve quando ele passa por perto. */
export function useMagnetico<T extends HTMLElement>(ref: RefObject<T | null>, forca = 0.3) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !temMouse()) return;
    const x = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3.out" });

    const mover = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - (r.left + r.width / 2)) * forca);
      y((e.clientY - (r.top + r.height / 2)) * forca);
    };
    const soltar = () => {
      x(0);
      y(0);
    };
    el.addEventListener("pointermove", mover);
    el.addEventListener("pointerleave", soltar);
    return () => {
      el.removeEventListener("pointermove", mover);
      el.removeEventListener("pointerleave", soltar);
    };
  }, [ref, forca]);
}

/** Card que inclina levemente em direção ao cursor, com brilho que segue o mouse. */
export function useInclinacao<T extends HTMLElement>(ref: RefObject<T | null>, graus = 5) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !temMouse()) return;
    const rx = gsap.quickTo(el, "rotationX", { duration: 0.5, ease: "power2.out" });
    const ry = gsap.quickTo(el, "rotationY", { duration: 0.5, ease: "power2.out" });
    gsap.set(el, { transformPerspective: 900 });

    const mover = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      ry((px - 0.5) * graus * 2);
      rx(-(py - 0.5) * graus * 2);
      el.style.setProperty("--brilho-x", `${px * 100}%`);
      el.style.setProperty("--brilho-y", `${py * 100}%`);
    };
    const soltar = () => {
      rx(0);
      ry(0);
    };
    el.addEventListener("pointermove", mover);
    el.addEventListener("pointerleave", soltar);
    return () => {
      el.removeEventListener("pointermove", mover);
      el.removeEventListener("pointerleave", soltar);
    };
  }, [ref, graus]);
}
