"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { atualizarCena } from "@/lib/cena/estado";
import { ETAPAS } from "@/lib/conteudo";
import { rolarPara } from "@/lib/rolagem";
import { useInclinacao, useMagnetico } from "./efeitos/interacoes";

gsap.registerPlugin(ScrollTrigger);

/** Jornada guiada pelo scroll: cada etapa ativa um efeito na cena 3D. */
export function Jornada() {
  const secao = useRef<HTMLElement>(null);
  const barra = useRef<HTMLDivElement>(null);
  const indicadores = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const raiz = secao.current;
    if (!raiz) return;

    const marcarEtapa = (i: number) => {
      atualizarCena({ etapa: i });
      indicadores.current.forEach((el, k) => el?.classList.toggle("ativa", k === i));
    };

    const gatilhos = Array.from(raiz.querySelectorAll<HTMLElement>("[data-etapa]")).map((el) =>
      ScrollTrigger.create({
        trigger: el,
        start: "top 55%",
        end: "bottom 55%",
        onToggle: (self) => self.isActive && marcarEtapa(Number(el.dataset.etapa)),
      }),
    );

    const geral = ScrollTrigger.create({
      trigger: raiz,
      start: "top 55%",
      end: "bottom 55%",
      onUpdate: (self) => {
        if (barra.current) barra.current.style.transform = `scaleY(${self.progress})`;
      },
      onLeave: () => marcarEtapa(ETAPAS.length),
      onLeaveBack: () => marcarEtapa(-1),
    });

    return () => {
      gatilhos.forEach((g) => g.kill());
      geral.kill();
    };
  }, []);

  return (
    <section id="jornada" ref={secao} className="jornada" aria-labelledby="titulo-jornada">
      <div className="secao-cabeca revelar">
        <p className="rotulo">Jornada</p>
        <h2 id="titulo-jornada" className="secao-titulo">
          Como o tempo <em>acontece</em>
        </h2>
        <p className="secao-texto">Role a página e o globo mostra cada fenômeno por trás dos números do card.</p>
      </div>

      <div className="jornada-progresso" aria-hidden="true">
        <div className="jornada-trilho">
          <div ref={barra} className="jornada-barra" />
        </div>
        <ol className="jornada-marcas">
          {ETAPAS.map((etapa, i) => (
            <li key={etapa.efeito} ref={(el) => void (indicadores.current[i] = el)}>
              {etapa.rotulo}
            </li>
          ))}
        </ol>
      </div>

      <ol className="jornada-etapas">
        {ETAPAS.map((etapa, i) => (
          <li key={etapa.efeito} className="jornada-etapa" data-etapa={i}>
            <PainelEtapa indice={i} ultima={i === ETAPAS.length - 1} />
          </li>
        ))}
      </ol>
    </section>
  );
}

function PainelEtapa({ indice, ultima }: { indice: number; ultima: boolean }) {
  const etapa = ETAPAS[indice];
  const painel = useRef<HTMLElement>(null);
  const botao = useRef<HTMLAnchorElement>(null);
  useInclinacao(painel, 3);
  useMagnetico(botao, 0.3);

  return (
    <article ref={painel} className="vidro painel-etapa revelar">
      <p className="painel-numero">
        {String(indice + 1).padStart(2, "0")} <span>/ {String(ETAPAS.length).padStart(2, "0")}</span>
      </p>
      <h3 className="painel-titulo">{etapa.titulo}</h3>
      {etapa.paragrafos.map((p) => (
        <p key={p} className="painel-texto">
          {p}
        </p>
      ))}
      {etapa.destaque && <p className="painel-destaque">{etapa.destaque}</p>}
      {ultima && (
        <a
          ref={botao}
          href="#clima"
          className="botao-primario"
          onClick={(e) => {
            e.preventDefault();
            rolarPara("clima");
            document.querySelector<HTMLInputElement>(".busca-campo")?.focus({ preventScroll: true });
          }}
        >
          Buscar minha cidade
        </a>
      )}
    </article>
  );
}
