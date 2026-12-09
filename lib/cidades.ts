// Cidades populares exibidas em abas por continente.
// `busca` é o nome enviado à API; `nome` é o que aparece na tela;
// lat/lon posicionam o ponto de luz da cidade no globo.
export type CidadePopular = { emoji: string; nome: string; busca: string; lat: number; lon: number };

export type Continente = {
  id: "americas" | "europe" | "asia" | "other";
  rotulo: string;
  cidades: CidadePopular[];
};

export const CONTINENTES: Continente[] = [
  {
    id: "americas",
    rotulo: "Américas",
    cidades: [
      { emoji: "🗽", nome: "Nova York", busca: "New York", lat: 40.71, lon: -74.01 },
      { emoji: "🇧🇷", nome: "São Paulo", busca: "São Paulo", lat: -23.55, lon: -46.63 },
      { emoji: "🎬", nome: "Los Angeles", busca: "Los Angeles", lat: 34.05, lon: -118.24 },
      { emoji: "🍁", nome: "Toronto", busca: "Toronto", lat: 43.65, lon: -79.38 },
      { emoji: "🇦🇷", nome: "Buenos Aires", busca: "Buenos Aires", lat: -34.6, lon: -58.38 },
      { emoji: "🌮", nome: "Cidade do México", busca: "Mexico City", lat: 19.43, lon: -99.13 },
      { emoji: "🏖️", nome: "Rio de Janeiro", busca: "Rio de Janeiro", lat: -22.91, lon: -43.17 },
      { emoji: "🏙️", nome: "Chicago", busca: "Chicago", lat: 41.88, lon: -87.63 },
      { emoji: "🇵🇪", nome: "Lima", busca: "Lima", lat: -12.05, lon: -77.04 },
      { emoji: "🇨🇴", nome: "Bogotá", busca: "Bogota", lat: 4.71, lon: -74.07 },
    ],
  },
  {
    id: "europe",
    rotulo: "Europa",
    cidades: [
      { emoji: "🎡", nome: "Londres", busca: "London", lat: 51.51, lon: -0.13 },
      { emoji: "🗼", nome: "Paris", busca: "Paris", lat: 48.86, lon: 2.35 },
      { emoji: "🇩🇪", nome: "Berlim", busca: "Berlin", lat: 52.52, lon: 13.4 },
      { emoji: "🇪🇸", nome: "Madrid", busca: "Madrid", lat: 40.42, lon: -3.7 },
      { emoji: "🏛️", nome: "Roma", busca: "Rome", lat: 41.9, lon: 12.5 },
      { emoji: "🌷", nome: "Amsterdã", busca: "Amsterdam", lat: 52.37, lon: 4.9 },
      { emoji: "🎻", nome: "Viena", busca: "Vienna", lat: 48.21, lon: 16.37 },
      { emoji: "🇵🇹", nome: "Lisboa", busca: "Lisbon", lat: 38.72, lon: -9.14 },
      { emoji: "🇷🇺", nome: "Moscou", busca: "Moscow", lat: 55.76, lon: 37.62 },
      { emoji: "🇸🇪", nome: "Estocolmo", busca: "Stockholm", lat: 59.33, lon: 18.07 },
    ],
  },
  {
    id: "asia",
    rotulo: "Ásia",
    cidades: [
      { emoji: "🗾", nome: "Tóquio", busca: "Tokyo", lat: 35.68, lon: 139.69 },
      { emoji: "🇨🇳", nome: "Pequim", busca: "Beijing", lat: 39.9, lon: 116.41 },
      { emoji: "🏙️", nome: "Dubai", busca: "Dubai", lat: 25.2, lon: 55.27 },
      { emoji: "🇸🇬", nome: "Singapura", busca: "Singapore", lat: 1.35, lon: 103.82 },
      { emoji: "🇮🇳", nome: "Mumbai", busca: "Mumbai", lat: 19.08, lon: 72.88 },
      { emoji: "🇰🇷", nome: "Seul", busca: "Seoul", lat: 37.57, lon: 126.98 },
      { emoji: "🇹🇭", nome: "Bangkok", busca: "Bangkok", lat: 13.76, lon: 100.5 },
      { emoji: "🌆", nome: "Xangai", busca: "Shanghai", lat: 31.23, lon: 121.47 },
      { emoji: "🇹🇼", nome: "Taipei", busca: "Taipei", lat: 25.03, lon: 121.57 },
      { emoji: "🕌", nome: "Istambul", busca: "Istanbul", lat: 41.01, lon: 28.98 },
    ],
  },
  {
    id: "other",
    rotulo: "Outros",
    cidades: [
      { emoji: "🦘", nome: "Sydney", busca: "Sydney", lat: -33.87, lon: 151.21 },
      { emoji: "🏺", nome: "Cairo", busca: "Cairo", lat: 30.04, lon: 31.24 },
      { emoji: "🇿🇦", nome: "Cidade do Cabo", busca: "Cape Town", lat: -33.92, lon: 18.42 },
      { emoji: "🌍", nome: "Nairóbi", busca: "Nairobi", lat: -1.29, lon: 36.82 },
      { emoji: "🇳🇿", nome: "Auckland", busca: "Auckland", lat: -36.85, lon: 174.76 },
      { emoji: "🇳🇬", nome: "Lagos", busca: "Lagos", lat: 6.52, lon: 3.38 },
      { emoji: "🇲🇦", nome: "Casablanca", busca: "Casablanca", lat: 33.57, lon: -7.59 },
      { emoji: "🇿🇦", nome: "Joanesburgo", busca: "Johannesburg", lat: -26.2, lon: 28.05 },
      { emoji: "🇦🇺", nome: "Melbourne", busca: "Melbourne", lat: -37.81, lon: 144.96 },
      { emoji: "🇬🇭", nome: "Accra", busca: "Accra", lat: 5.6, lon: -0.19 },
    ],
  },
];
