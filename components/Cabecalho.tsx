"use client";

import Image from "next/image";
import { useState } from "react";
import { NAVEGACAO, SITE } from "@/lib/conteudo";
import { rolarPara } from "@/lib/rolagem";

export function Cabecalho() {
  const [aberto, setAberto] = useState(false);

  function irPara(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
    e.preventDefault();
    setAberto(false);
    rolarPara(id);
  }

  return (
    <header className="cabecalho">
      <div className="cabecalho-interno">
        <a href="#clima" className="marca" onClick={(e) => irPara(e, "clima")}>
          <Image src="/clima.png" alt="" width={32} height={32} className="marca-icone" priority />
          <span className="marca-texto">{SITE.nome}</span>
        </a>

        <button
          type="button"
          className="menu-botao"
          aria-expanded={aberto}
          aria-controls="menu-principal"
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          onClick={() => setAberto((a) => !a)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>

        <nav id="menu-principal" className={`menu${aberto ? " aberto" : ""}`} aria-label="Seções">
          {NAVEGACAO.map((item) => (
            <a key={item.id} href={`#${item.id}`} className="menu-link" onClick={(e) => irPara(e, item.id)}>
              {item.rotulo}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
