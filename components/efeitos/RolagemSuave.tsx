"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect } from "react";
import { atualizarCena } from "@/lib/cena/estado";
import { definirLenis } from "@/lib/rolagem";

gsap.registerPlugin(ScrollTrigger);

/** Rolagem suave (Lenis) ligada ao ScrollTrigger; desligada com movimento reduzido. */
export function RolagemSuave() {
  useEffect(() => {
    const consulta = window.matchMedia("(prefers-reduced-motion: reduce)");
    atualizarCena({ movimentoReduzido: consulta.matches });
    if (consulta.matches) return;

    const lenis = new Lenis({ autoRaf: false });
    lenis.on("scroll", ScrollTrigger.update);
    const tique = (tempo: number) => lenis.raf(tempo * 1000);
    gsap.ticker.add(tique);
    gsap.ticker.lagSmoothing(0);
    definirLenis(lenis);

    return () => {
      gsap.ticker.remove(tique);
      lenis.destroy();
      definirLenis(null);
    };
  }, []);

  return null;
}
