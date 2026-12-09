// Dados do clima já normalizados, no formato que a tela usa.
// É o que a rota /api/clima devolve — nunca o JSON cru do OpenWeatherMap.
export type Clima = {
  cidade: string;
  /** Código ISO de 2 letras do país (ex.: "BR"); vazio quando a API não informa. */
  pais: string;
  temperatura: number;
  sensacao: number;
  minima: number;
  maxima: number;
  descricao: string;
  /** Grupo da condição em inglês, como a API manda (ex.: "Rain", "Clear"). */
  condicao: string;
  /** Código do ícone do OpenWeatherMap (ex.: "10d"); vazio quando não há. */
  icone: string;
  /** Umidade relativa em %. */
  umidade: number;
  /** Velocidade do vento já convertida para km/h. */
  ventoKmh: number;
  /** Deslocamento do fuso da cidade em relação ao UTC, em segundos. */
  fusoSegundos: number;
  /** Coordenadas da cidade, para o globo girar até ela. */
  lat: number;
  lon: number;
};

export type CodigoErroClima =
  | "busca_invalida"
  | "nao_encontrada"
  | "limite"
  | "indisponivel"
  | "configuracao";

export type RespostaErroClima = { erro: CodigoErroClima };
