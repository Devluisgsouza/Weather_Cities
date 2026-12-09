"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CONTINENTES, type CidadePopular } from "@/lib/cidades";
import { consultarClima, MENSAGEM_DO_ERRO } from "@/lib/clima/cliente";
import { CORES_DO_TEMA, temaDaCondicao } from "@/lib/clima/conversoes";
import type { Clima, CodigoErroClima } from "@/lib/clima/tipos";
import { CardClima } from "./CardClima";
import { CidadesPopulares } from "./CidadesPopulares";

type Estado =
  | { tipo: "inicial" }
  | { tipo: "carregando" }
  | { tipo: "erro"; codigo: CodigoErroClima }
  | { tipo: "ok"; clima: Clima };

export function WeatherApp() {
  const [texto, setTexto] = useState("");
  const [estado, setEstado] = useState<Estado>({ tipo: "inicial" });
  const [cidadeSelecionada, setCidadeSelecionada] = useState<string | null>(null);
  // Só a busca mais recente pode pintar a tela (cliques rápidos em chips diferentes).
  const ultimaBusca = useRef(0);

  const condicao = estado.tipo === "ok" ? estado.clima.condicao : "";
  const cores = CORES_DO_TEMA[estado.tipo === "ok" ? temaDaCondicao(condicao) : "default"];

  // Fundo da página, do <html> (overscroll) e barra do navegador acompanham o clima.
  useEffect(() => {
    document.body.style.background = cores.fundo;
    document.documentElement.style.background = cores.solido;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", cores.solido);
  }, [cores]);

  async function buscar(cidade: string) {
    const termo = cidade.trim();
    if (!termo) return;

    const id = ++ultimaBusca.current;
    setEstado({ tipo: "carregando" });
    const resultado = await consultarClima(termo);
    if (id !== ultimaBusca.current) return;

    setEstado(resultado.ok ? { tipo: "ok", clima: resultado.clima } : { tipo: "erro", codigo: resultado.erro });
  }

  function escolherCidade(cidade: CidadePopular) {
    setCidadeSelecionada(cidade.busca);
    setTexto(cidade.nome);
    void buscar(cidade.busca);
  }

  return (
    <>
      <div className="bg-orbs" aria-hidden="true">
        <div className="orb orb1" style={{ background: `radial-gradient(circle, ${cores.orb1}, transparent)` }} />
        <div className="orb orb2" style={{ background: `radial-gradient(circle, ${cores.orb2}, transparent)` }} />
        <div className="orb orb3" />
      </div>

      <main className="app">
        <header className="logo">
          <div className="logo-brand">
            <Image src="/clima.png" alt="" width={44} height={44} className="logo-icon" priority />
            <h1 className="logo-text">
              <em>Weather City</em>
            </h1>
          </div>
          <p className="logo-sub">Informações meteorológicas em tempo real</p>
        </header>

        <form
          className="search-card"
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            setCidadeSelecionada(null);
            void buscar(texto);
          }}
        >
          <div className="search-row">
            <input
              className="search-input"
              type="text"
              placeholder="Buscar cidade ou estado..."
              aria-label="Nome da cidade"
              autoComplete="off"
              enterKeyHint="search"
              maxLength={100}
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
            />
            <button className="search-btn" type="submit" aria-label="Buscar">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>
          </div>
        </form>

        <CidadesPopulares continentes={CONTINENTES} selecionada={cidadeSelecionada} onEscolher={escolherCidade} />

        <div aria-live="polite">
          {estado.tipo === "carregando" && (
            <div className="loading show">
              Buscando
              <span className="loading-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </div>
          )}

          {estado.tipo === "erro" && <div className="error-msg show">{MENSAGEM_DO_ERRO[estado.codigo]}</div>}

          {estado.tipo === "ok" && <CardClima clima={estado.clima} />}
        </div>
      </main>
    </>
  );
}
