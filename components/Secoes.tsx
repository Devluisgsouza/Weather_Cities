import { ATRIBUICAO, CREDITO, FAQ, FONTES, SITE } from "@/lib/conteudo";

const PASSOS = [
  {
    titulo: "Você busca",
    texto: "Digite uma cidade ou toque numa das populares. Nomes repetidos em outros países ficam certos com o código do país, como “Paris, FR”.",
  },
  {
    titulo: "O servidor consulta",
    texto: "Nosso servidor pede o clima atual ao OpenWeather, com a chave de acesso protegida, e guarda a resposta por até 10 minutos.",
  },
  {
    titulo: "O globo mostra",
    texto: "O globo gira até a cidade, a atmosfera ganha o tempo que está fazendo lá e o card traz os números em °C, % e km/h.",
  },
];

export function ComoFunciona() {
  return (
    <section id="como-funciona" className="secao" aria-labelledby="titulo-como">
      <div className="secao-cabeca revelar">
        <p className="rotulo">Como funciona</p>
        <h2 id="titulo-como" className="secao-titulo">
          Do seu clique <em>ao satélite</em>
        </h2>
      </div>
      <ol className="passos">
        {PASSOS.map((p, i) => (
          <li key={p.titulo} className="vidro passo revelar">
            <span className="passo-numero" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="passo-titulo">{p.titulo}</h3>
            <p className="passo-texto">{p.texto}</p>
          </li>
        ))}
      </ol>
      <p className="atribuicao revelar">
        Dados do clima:{" "}
        <a href={ATRIBUICAO.url} target="_blank" rel="noopener noreferrer">
          {ATRIBUICAO.texto}
        </a>
        . Bandeiras:{" "}
        <a href="https://flagsapi.com/" target="_blank" rel="noopener noreferrer">
          FlagsAPI
        </a>
        .
      </p>
    </section>
  );
}

export function PerguntasFrequentes() {
  return (
    <section id="faq" className="secao" aria-labelledby="titulo-faq">
      <div className="secao-cabeca revelar">
        <p className="rotulo">FAQ</p>
        <h2 id="titulo-faq" className="secao-titulo">
          Perguntas <em>frequentes</em>
        </h2>
      </div>
      <div className="faq">
        {FAQ.map((item) => (
          <details key={item.pergunta} className="vidro faq-item revelar">
            <summary className="faq-pergunta">
              {item.pergunta}
              <span className="faq-sinal" aria-hidden="true" />
            </summary>
            <p className="faq-resposta">{item.resposta}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Rodape() {
  return (
    <footer className="rodape">
      <div className="rodape-interno">
        <div className="rodape-marca">
          <p className="rodape-nome">{SITE.nome}</p>
          <p className="rodape-aviso">
            Conteúdo informativo. Em situações de risco, siga a Defesa Civil (199) e os alertas do INMET.
          </p>
          <p className="rodape-aviso">
            <a href={ATRIBUICAO.url} target="_blank" rel="noopener noreferrer">
              {ATRIBUICAO.texto}
            </a>
          </p>
        </div>
        <div>
          <p className="rotulo">Fontes</p>
          <ul className="rodape-fontes">
            {FONTES.map((f) => (
              <li key={f.url}>
                <a href={f.url} target="_blank" rel="noopener noreferrer">
                  {f.nome}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="rodape-credito">{CREDITO}</p>
    </footer>
  );
}
