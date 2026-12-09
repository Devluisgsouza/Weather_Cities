"use client";

import { useState } from "react";
import type { CidadePopular, Continente } from "@/lib/cidades";

type Props = {
  continentes: Continente[];
  selecionada: string | null;
  onEscolher: (cidade: CidadePopular) => void;
};

export function CidadesPopulares({ continentes, selecionada, onEscolher }: Props) {
  const [ativo, setAtivo] = useState(continentes[0].id);
  const grupo = continentes.find((c) => c.id === ativo) ?? continentes[0];

  return (
    <section className="cities-section" aria-labelledby="titulo-cidades">
      <div className="cities-header">
        <h2 className="cities-title" id="titulo-cidades">
          Cidades populares
        </h2>
        <div className="continent-tabs" role="tablist" aria-label="Continentes">
          {continentes.map((c) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={c.id === ativo}
              className={`tab-btn${c.id === ativo ? " active" : ""}`}
              onClick={() => setAtivo(c.id)}
            >
              {c.rotulo}
            </button>
          ))}
        </div>
      </div>

      <div className="cities-grid">
        <div className="continent-group active" role="tabpanel" key={grupo.id}>
          {grupo.cidades.map((cidade) => (
            <button
              key={cidade.busca}
              type="button"
              className={`city-chip${selecionada === cidade.busca ? " selected" : ""}`}
              onClick={() => onEscolher(cidade)}
            >
              <span aria-hidden="true">{cidade.emoji}</span> {cidade.nome}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
