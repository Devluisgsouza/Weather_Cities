// Textos e links do site num só lugar. Fontes de cada afirmação: docs/referencias-conteudo.md.
import type { TemaClima } from "./clima/conversoes";

export const SITE = {
  nome: "Weather City",
  descricao: "Informações meteorológicas em tempo real",
  descricaoLonga:
    "Busque qualquer cidade do mundo e veja o clima agora: temperatura, sensação térmica, umidade e vento, num globo 3D que reage ao tempo.",
  // Domínio definitivo: troque quando publicar na Vercel (usado em Open Graph e dados estruturados).
  url: "https://weather-city.vercel.app",
};

export type ItemNavegacao = { id: string; rotulo: string };

export const NAVEGACAO: ItemNavegacao[] = [
  { id: "clima", rotulo: "Clima" },
  { id: "jornada", rotulo: "Jornada" },
  { id: "como-funciona", rotulo: "Como funciona" },
  { id: "faq", rotulo: "FAQ" },
];

/** Efeito que a cena 3D demonstra em cada etapa da jornada. */
export type EfeitoEtapa = "calor" | "nuvens" | "vento" | "chuva" | "neve" | "globo";

export type Etapa = {
  efeito: EfeitoEtapa;
  rotulo: string;
  titulo: string;
  paragrafos: string[];
  destaque?: string;
};

export const ETAPAS: Etapa[] = [
  {
    efeito: "calor",
    rotulo: "Temperatura",
    titulo: "Temperatura e sensação térmica",
    paragrafos: [
      "A temperatura do ar é medida à sombra, por termômetros em estações meteorológicas. É o número grande do card.",
      "A sensação térmica é como o corpo percebe esse ar. Com calor e umidade alta, o suor evapora mal e parece mais quente — é o índice de calor. Com frio e vento, o corpo perde calor mais rápido e parece mais frio — é o frio do vento.",
    ],
    destaque: "Por isso o card mostra os dois: a temperatura medida e a sentida.",
  },
  {
    efeito: "nuvens",
    rotulo: "Umidade",
    titulo: "Umidade e nuvens",
    paragrafos: [
      "Umidade relativa é quanto vapor d'água o ar carrega em comparação com o máximo que ele comportaria naquela temperatura, em porcentagem.",
      "Perto de 100%, o ar está saturado: o vapor condensa em gotículas minúsculas, que formam nuvens no alto e nevoeiro perto do chão.",
    ],
    destaque: "Ar quente comporta mais vapor que ar frio — a mesma quantidade de água dá umidades diferentes de dia e de madrugada.",
  },
  {
    efeito: "vento",
    rotulo: "Vento",
    titulo: "Vento",
    paragrafos: [
      "Vento é o ar em movimento, empurrado pelas diferenças de pressão entre regiões que esquentam e esfriam de forma desigual.",
      "Ele é medido por anemômetros, normalmente a cerca de 10 metros do solo. A velocidade pode ser uma média de curto período ou uma rajada instantânea.",
    ],
    destaque: "A fonte entrega o vento em metros por segundo; aqui ele aparece em km/h (1 m/s = 3,6 km/h).",
  },
  {
    efeito: "chuva",
    rotulo: "Chuva",
    titulo: "Chuva e tempestade",
    paragrafos: [
      "Os dados de condição separam a precipitação em grupos: garoa, chuva e tempestade com trovoadas, cada um com níveis de intensidade.",
      "Quando a condição é de tempestade, o site escurece e a atmosfera do globo ganha relâmpagos.",
    ],
    destaque: "Para alertas de tempo severo, siga sempre a Defesa Civil (199) e os avisos do INMET.",
  },
  {
    efeito: "neve",
    rotulo: "Neve e névoa",
    titulo: "Neve, nevoeiro e névoa",
    paragrafos: [
      "Neve forma um grupo próprio de condições, que inclui também a mistura de chuva e neve.",
      "Nevoeiro e névoa são gotículas suspensas perto do chão. A diferença está na visibilidade: com nevoeiro (a neblina), não se enxerga a 1 km de distância; com névoa, a visibilidade continua acima de 1 km.",
    ],
    destaque: "Nevoeiro forma um véu esbranquiçado; a névoa, um véu fino e acinzentado.",
  },
  {
    efeito: "globo",
    rotulo: "Sua cidade",
    titulo: "Agora, o clima da sua cidade",
    paragrafos: [
      "Você viu como cada número é formado. Busque uma cidade e o globo vai até ela, com o tempo que está fazendo lá agora.",
    ],
  },
];

export type Pergunta = { pergunta: string; resposta: string };

export const FAQ: Pergunta[] = [
  {
    pergunta: "O que é sensação térmica?",
    resposta:
      "É a temperatura que o corpo percebe, e não a do termômetro. Umidade alta faz o calor parecer maior; vento faz o frio parecer maior. O card mostra as duas para você comparar.",
  },
  {
    pergunta: "Por que o clima aqui pode ser diferente do app do meu celular?",
    resposta:
      "Cada serviço usa estações, modelos e horários de cálculo próprios, e os dados aqui podem ter até 10 minutos. Se o nome da cidade existir em mais de um país, inclua o código do país na busca, como “Paris, FR” ou “Santa Cruz, BR”.",
  },
  {
    pergunta: "Por que a mínima e a máxima às vezes são iguais à temperatura?",
    resposta:
      "Os dados atuais trazem a mínima e a máxima observadas naquele momento dentro da área da cidade, não a previsão do dia. Em cidades pequenas elas costumam coincidir com a temperatura.",
  },
  {
    pergunta: "Em que unidades os valores aparecem?",
    resposta:
      "Temperatura e sensação em graus Celsius, umidade relativa em porcentagem e vento em quilômetros por hora. A hora mostrada é a hora local da cidade buscada.",
  },
  {
    pergunta: "Posso usar o Weather City para alertas de tempo severo?",
    resposta:
      "Não. O site é informativo. Em situações de risco, siga a Defesa Civil (telefone 199) e os alertas oficiais do INMET.",
  },
  {
    pergunta: "De onde vêm os dados?",
    resposta:
      "Do OpenWeather, consultado no momento da busca e guardado por até 10 minutos para não sobrecarregar o serviço. As bandeiras vêm do FlagsAPI.",
  },
];

export type Fonte = { nome: string; url: string };

export const FONTES: Fonte[] = [
  { nome: "OpenWeather — dados do clima atual", url: "https://openweathermap.org/current" },
  { nome: "OMM — Atlas Internacional de Nuvens (nevoeiro e névoa)", url: "https://cloudatlas.wmo.int/en/fog-compared-with-mist.html" },
  { nome: "INMET — Glossário", url: "https://portal.inmet.gov.br/glossario/glossario" },
  { nome: "NWS/NOAA — Índice de calor", url: "https://www.weather.gov/ama/heatindex" },
  { nome: "NWS/NOAA — Frio do vento", url: "https://www.weather.gov/safety/cold-wind-chill-chart" },
  { nome: "Natural Earth — contornos dos continentes", url: "https://www.naturalearthdata.com/" },
];

export const ATRIBUICAO = {
  texto: "Weather data provided by OpenWeather",
  url: "https://openweathermap.org",
};

export const CREDITO = "Desenvolvido por LGS TECNOLOGIA · CNPJ 69.641.175/0001-84";

/** Rótulo em português do tema do clima (usado em textos de apoio). */
export const NOME_DO_TEMA: Record<TemaClima, string> = {
  clear: "céu limpo",
  cloud: "nublado",
  rain: "chuva",
  storm: "tempestade",
  snow: "neve",
  mist: "névoa",
  default: "",
};
