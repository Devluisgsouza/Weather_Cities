"use client";

import { useEffect, useRef, useState } from "react";
import { CONTINENTES, type CidadePopular } from "@/lib/cidades";
import { atualizarCena } from "@/lib/cena/estado";
import { consultarClima, MENSAGEM_DO_ERRO } from "@/lib/clima/cliente";
import { CORES_DO_TEMA, temaDaCondicao } from "@/lib/clima/conversoes";
import type { Clima, CodigoErroClima } from "@/lib/clima/tipos";
import { SITE } from "@/lib/conteudo";
import { ArrasteGlobo } from "./ArrasteGlobo";
import { CardClima } from "./CardClima";
import { CidadesPopulares } from "./CidadesPopulares";
import { useMagnetico } from "./efeitos/interacoes";

type Estado =
  | { tipo: "inicial" }
  | { tipo: "carregando" }
  | { tipo: "erro"; codigo: CodigoErroClima }
  | { tipo: "ok"; clima: Clima };

/** Hero: busca, cidades populares e o card do clima. O globo 3D fica atrás (CenaCliente). */
export function WeatherApp() {
  const [texto, setTexto] = useState("");
  const [estado, setEstado] = useState<Estado>({ tipo: "inicial" });
  const [cidadeSelecionada, setCidadeSelecionada] = useState<string | null>(null);
  // Só a busca mais recente pode pintar a tela (cliques rápidos em chips diferentes).
  const ultimaBusca = useRef(0);
  const botao = useRef<HTMLButtonElement>(null);
  useMagnetico(botao, 0.35);

  const tema = estado.tipo === "ok" ? temaDaCondicao(estado.clima.condicao) : "default";

  // Fundo da página, do <html> (overscroll) e barra do navegador acompanham o clima.
  useEffect(() => {
    const cores = CORES_DO_TEMA[tema];
    const raiz = document.documentElement;
    raiz.style.setProperty("--tema-fundo", cores.fundo);
    raiz.style.setProperty("--tema-solido", cores.solido);
    raiz.style.setProperty("--tema-orb1", cores.orb1);
    raiz.style.setProperty("--tema-orb2", cores.orb2);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", cores.solido);
    atualizarCena({ tema });
  }, [tema]);

  async function buscar(cidade: string, coordenadas?: { lat: number; lon: number }) {
    const termo = cidade.trim();
    if (!termo) return;

    const id = ++ultimaBusca.current;
    setEstado({ tipo: "carregando" });
    // Cidade popular: o globo já começa a girar enquanto a busca acontece.
    if (coordenadas) atualizarCena({ alvo: coordenadas, giroManual: 0 });

    const resultado = await consultarClima(termo);
    if (id !== ultimaBusca.current) return;

    if (resultado.ok) {
      atualizarCena({ alvo: { lat: resultado.clima.lat, lon: resultado.clima.lon }, giroManual: 0 });
      setEstado({ tipo: "ok", clima: resultado.clima });
    } else {
      setEstado({ tipo: "erro", codigo: resultado.erro });
    }
  }

  function escolherCidade(cidade: CidadePopular) {
    setCidadeSelecionada(cidade.busca);
    setTexto(cidade.nome);
    void buscar(cidade.busca, { lat: cidade.lat, lon: cidade.lon });
  }

  return (
    <section id="clima" className="hero" aria-labelledby="titulo-hero">
      <ArrasteGlobo />

      <div className="hero-conteudo">
        <div className="hero-intro">
          <p className="selo">
            <span className="selo-ponto" aria-hidden="true" /> Clima em tempo real
          </p>
          <h1 id="titulo-hero" className="hero-titulo">
            O tempo de qualquer cidade, <em>visto da órbita</em>
          </h1>
          <p className="hero-texto">{SITE.descricaoLonga}</p>
        </div>

        <form
          className="vidro busca"
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            setCidadeSelecionada(null);
            void buscar(texto);
          }}
        >
          <input
            className="busca-campo"
            type="text"
            placeholder="Buscar cidade (ex.: Recife ou Paris, FR)"
            aria-label="Nome da cidade"
            autoComplete="off"
            enterKeyHint="search"
            maxLength={100}
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
          />
          <button ref={botao} className="busca-botao" type="submit" aria-label="Buscar">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
        </form>

        <CidadesPopulares continentes={CONTINENTES} selecionada={cidadeSelecionada} onEscolher={escolherCidade} />

        <div className="hero-status" aria-live="polite">
          {estado.tipo === "carregando" && (
            <p className="carregando">
              Buscando
              <span className="carregando-pontos" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </p>
          )}
          {estado.tipo === "erro" && <p className="erro">{MENSAGEM_DO_ERRO[estado.codigo]}</p>}
        </div>
      </div>

      <div className="hero-card">{estado.tipo === "ok" && <CardClima clima={estado.clima} />}</div>
    </section>
  );
}
