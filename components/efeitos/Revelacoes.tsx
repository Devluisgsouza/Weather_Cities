"use client";

import { useEffect } from "react";

/** Revela (fade + subida) os elementos `.revelar` quando entram na tela. */
export function Revelacoes() {
  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) {
            e.target.classList.add("visivel");
            observador.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    document.querySelectorAll(".revelar").forEach((el) => observador.observe(el));
    document.documentElement.classList.add("js-revelar");
    return () => observador.disconnect();
  }, []);

  return null;
}
