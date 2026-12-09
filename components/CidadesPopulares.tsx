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
    <section className="vidro cidades" aria-labelledby="titulo-cidades">
      <div className="cidades-topo">
        <h2 className="rotulo" id="titulo-cidades">
          Cidades populares
        </h2>
        <div className="abas" role="tablist" aria-label="Continentes">
          {continentes.map((c) => (
            <button
              key={c.id}
              id={`aba-${c.id}`}
              type="button"
              role="tab"
              aria-selected={c.id === ativo}
              aria-controls="painel-cidades"
              className={`aba${c.id === ativo ? " ativa" : ""}`}
              onClick={() => setAtivo(c.id)}
            >
              {c.rotulo}
            </button>
          ))}
        </div>
      </div>

      <div className="chips" id="painel-cidades" role="tabpanel" aria-labelledby={`aba-${grupo.id}`} key={grupo.id}>
        {grupo.cidades.map((cidade) => (
          <button
            key={cidade.busca}
            type="button"
            className={`chip${selecionada === cidade.busca ? " selecionado" : ""}`}
            aria-pressed={selecionada === cidade.busca}
            onClick={() => onEscolher(cidade)}
          >
            <span aria-hidden="true">{cidade.emoji}</span> {cidade.nome}
          </button>
        ))}
      </div>
    </section>
  );
}
