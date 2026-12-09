"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ehNoite, horaLocal } from "@/lib/clima/hora";
import type { Clima } from "@/lib/clima/tipos";
import { useInclinacao } from "./efeitos/interacoes";

/** Hora local da cidade, atualizada a cada 30 s (calculada no navegador). */
function useAgora() {
  const [agora, setAgora] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setAgora(Date.now()), 30_000);
    return () => clearInterval(id);
  }, []);
  return agora;
}

export function CardClima({ clima }: { clima: Clima }) {
  const card = useRef<HTMLElement>(null);
  useInclinacao(card, 4);
  const agora = useAgora();
  const noite = ehNoite(clima.icone);

  return (
    <article ref={card} className="vidro card-clima" aria-label={`Clima em ${clima.cidade}`}>
      <div className="card-topo">
        <div className="card-local">
          <span className="ponto-vivo" aria-hidden="true" />
          <h2 className="card-cidade">{clima.cidade}</h2>
          {clima.pais && (
            <Image
              src={`https://flagsapi.com/${clima.pais}/shiny/64.png`}
              alt={`Bandeira (${clima.pais})`}
              width={28}
              height={28}
              className="card-bandeira"
              unoptimized
            />
          )}
        </div>
        <p className="card-hora">
          {noite ? "Noite" : "Dia"} · {horaLocal(agora, clima.fusoSegundos)} hora local
        </p>
      </div>

      <div className="card-temperatura">
        <p className="card-graus">
          {clima.temperatura}
          <span className="card-unidade">°C</span>
        </p>
        {clima.icone && (
          <Image
            src={`https://openweathermap.org/img/wn/${clima.icone}@2x.png`}
            alt=""
            width={72}
            height={72}
            className="card-icone"
            unoptimized
          />
        )}
      </div>
      <p className="card-descricao">{clima.descricao}</p>

      <dl className="card-dados">
        <div className="dado">
          <dt>Sensação</dt>
          <dd>{clima.sensacao}°C</dd>
        </div>
        <div className="dado">
          <dt>Mín · Máx</dt>
          <dd>
            {clima.minima}° · {clima.maxima}°
          </dd>
        </div>
        <div className="dado">
          <dt>Umidade</dt>
          <dd>{clima.umidade}%</dd>
        </div>
        <div className="dado">
          <dt>Vento</dt>
          <dd>{clima.ventoKmh} km/h</dd>
        </div>
      </dl>
    </article>
  );
}
