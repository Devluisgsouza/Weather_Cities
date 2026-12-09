import Image from "next/image";
import type { Clima } from "@/lib/clima/tipos";

export function CardClima({ clima }: { clima: Clima }) {
  return (
    <article className="weather-card visible">
      <div className="location-row">
        <div className="location-left">
          <div className="location-dot" aria-hidden="true" />
          <h2 className="city-name">{clima.cidade}</h2>
        </div>
        {clima.pais && (
          <Image
            src={`https://flagsapi.com/${clima.pais}/shiny/64.png`}
            alt={`Bandeira do país (${clima.pais})`}
            width={32}
            height={32}
            className="country-flag"
            unoptimized
          />
        )}
      </div>

      <div className="temp-section">
        <div className="temp-main">
          <div className="temp-value">{clima.temperatura}</div>
          <div className="temp-unit">°C</div>
        </div>
        {clima.icone && (
          <div className="weather-icon-wrap">
            <Image
              src={`https://openweathermap.org/img/wn/${clima.icone}@2x.png`}
              alt={clima.descricao || "Condição climática"}
              width={64}
              height={64}
              unoptimized
            />
          </div>
        )}
      </div>

      <div className="desc-row">
        <p className="desc-text">{clima.descricao}</p>
      </div>

      <div className="divider" />

      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-icon humidity" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="#4fc3f7" strokeWidth="2" strokeLinecap="round">
              <path d="M12 2L7 12a5 5 0 0010 0L12 2z" />
            </svg>
          </div>
          <div>
            <div className="stat-label">Umidade</div>
            <div className="stat-value">{clima.umidade}%</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon wind" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="#81d4fa" strokeWidth="2" strokeLinecap="round">
              <path d="M9.59 4.59A2 2 0 1111 8H2" />
              <path d="M12.42 19.42A2 2 0 1014 16H2" />
              <path d="M8 11.99h12a4 4 0 010 8" />
            </svg>
          </div>
          <div>
            <div className="stat-label">Vento</div>
            <div className="stat-value">{clima.ventoKmh} km/h</div>
          </div>
        </div>
      </div>
    </article>
  );
}
