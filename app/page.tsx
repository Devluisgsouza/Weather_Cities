import { Cabecalho } from "@/components/Cabecalho";
import { CenaCliente } from "@/components/cena/CenaCliente";
import { Revelacoes } from "@/components/efeitos/Revelacoes";
import { RolagemSuave } from "@/components/efeitos/RolagemSuave";
import { Jornada } from "@/components/Jornada";
import { ComoFunciona, PerguntasFrequentes, Rodape } from "@/components/Secoes";
import { WeatherApp } from "@/components/WeatherApp";
import { FAQ, SITE } from "@/lib/conteudo";

const dadosEstruturados = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: SITE.nome,
      url: SITE.url,
      description: SITE.descricaoLonga,
      applicationCategory: "WeatherApplication",
      operatingSystem: "Web",
      inLanguage: "pt-BR",
      offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({
        "@type": "Question",
        name: f.pergunta,
        acceptedAnswer: { "@type": "Answer", text: f.resposta },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturados).replace(/</g, "\\u003c") }}
      />
      <div className="fundo" aria-hidden="true">
        <div className="orb orb1" />
        <div className="orb orb2" />
      </div>
      <CenaCliente />
      <RolagemSuave />
      <Revelacoes />
      <Cabecalho />
      <main className="pagina">
        <WeatherApp />
        <Jornada />
        <ComoFunciona />
        <PerguntasFrequentes />
      </main>
      <Rodape />
    </>
  );
}
