// Cidades populares exibidas em abas por continente.
// `busca` é o nome enviado à API; `nome` é o que aparece na tela.
export type CidadePopular = { emoji: string; nome: string; busca: string };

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
      { emoji: "🗽", nome: "Nova York", busca: "New York" },
      { emoji: "🇧🇷", nome: "São Paulo", busca: "São Paulo" },
      { emoji: "🎬", nome: "Los Angeles", busca: "Los Angeles" },
      { emoji: "🍁", nome: "Toronto", busca: "Toronto" },
      { emoji: "🇦🇷", nome: "Buenos Aires", busca: "Buenos Aires" },
      { emoji: "🌮", nome: "Cidade do México", busca: "Mexico City" },
      { emoji: "🏖️", nome: "Rio de Janeiro", busca: "Rio de Janeiro" },
      { emoji: "🏙️", nome: "Chicago", busca: "Chicago" },
      { emoji: "🇵🇪", nome: "Lima", busca: "Lima" },
      { emoji: "🇨🇴", nome: "Bogotá", busca: "Bogota" },
    ],
  },
  {
    id: "europe",
    rotulo: "Europa",
    cidades: [
      { emoji: "🎡", nome: "Londres", busca: "London" },
      { emoji: "🗼", nome: "Paris", busca: "Paris" },
      { emoji: "🇩🇪", nome: "Berlim", busca: "Berlin" },
      { emoji: "🇪🇸", nome: "Madrid", busca: "Madrid" },
      { emoji: "🏛️", nome: "Roma", busca: "Rome" },
      { emoji: "🌷", nome: "Amsterdã", busca: "Amsterdam" },
      { emoji: "🎻", nome: "Viena", busca: "Vienna" },
      { emoji: "🇵🇹", nome: "Lisboa", busca: "Lisbon" },
      { emoji: "🇷🇺", nome: "Moscou", busca: "Moscow" },
      { emoji: "🇸🇪", nome: "Estocolmo", busca: "Stockholm" },
    ],
  },
  {
    id: "asia",
    rotulo: "Ásia",
    cidades: [
      { emoji: "🗾", nome: "Tóquio", busca: "Tokyo" },
      { emoji: "🇨🇳", nome: "Pequim", busca: "Beijing" },
      { emoji: "🏙️", nome: "Dubai", busca: "Dubai" },
      { emoji: "🇸🇬", nome: "Singapura", busca: "Singapore" },
      { emoji: "🇮🇳", nome: "Mumbai", busca: "Mumbai" },
      { emoji: "🇰🇷", nome: "Seul", busca: "Seoul" },
      { emoji: "🇹🇭", nome: "Bangkok", busca: "Bangkok" },
      { emoji: "🌆", nome: "Xangai", busca: "Shanghai" },
      { emoji: "🇹🇼", nome: "Taipei", busca: "Taipei" },
      { emoji: "🕌", nome: "Istambul", busca: "Istanbul" },
    ],
  },
  {
    id: "other",
    rotulo: "Outros",
    cidades: [
      { emoji: "🦘", nome: "Sydney", busca: "Sydney" },
      { emoji: "🏺", nome: "Cairo", busca: "Cairo" },
      { emoji: "🇿🇦", nome: "Cidade do Cabo", busca: "Cape Town" },
      { emoji: "🌍", nome: "Nairóbi", busca: "Nairobi" },
      { emoji: "🇳🇿", nome: "Auckland", busca: "Auckland" },
      { emoji: "🇳🇬", nome: "Lagos", busca: "Lagos" },
      { emoji: "🇲🇦", nome: "Casablanca", busca: "Casablanca" },
      { emoji: "🇿🇦", nome: "Joanesburgo", busca: "Johannesburg" },
      { emoji: "🇦🇺", nome: "Melbourne", busca: "Melbourne" },
      { emoji: "🇬🇭", nome: "Accra", busca: "Accra" },
    ],
  },
];
