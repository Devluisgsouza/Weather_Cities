<h1 align="center">🌦️ WEATHER CITY</h1>

<p align="center">
    Check the current weather of any city in the world in a clean, responsive interface.
</p>

<p align="center">
    🌐 Live Demo: em breve na Vercel
</p>

---

## 📕 About

**WEATHER CITY** mostra o clima atual de qualquer cidade do mundo num globo 3D de pontos. Ao buscar, o globo gira até a cidade e a atmosfera ganha o tempo que está fazendo lá (chuva, neve, nuvens, relâmpagos, névoa). Abaixo, uma jornada guiada pelo scroll explica cada fenômeno por trás dos números.

## ✨ Features

- 🔎 Busca por cidade (botão ou `Enter`; aceita código do país, ex.: `Paris, FR`)
- 🌍 Globo 3D de pontos que gira até a cidade buscada; arraste para girar
- 🌧️ Atmosfera com o clima real: chuva, tempestade, neve, nuvens e névoa
- 🏙️ Cidades populares por continente (Américas, Europa, Ásia, Outros)
- 🌡️ Temperatura, sensação térmica, mínima/máxima, umidade, vento (km/h) e hora local
- 🧭 Jornada 3D em 6 etapas: temperatura, umidade, vento, chuva, neve/névoa e sua cidade
- ❓ Como funciona, FAQ e fontes oficiais no rodapé
- 🎨 Tema, fundo e barra do navegador mudam conforme o clima
- ♿ Teclado, foco visível e modo de movimento reduzido
- 📱 Responsivo, com 3D mais leve no celular; PWA (adicionar à tela de início)

## 🛠️ Technologies

- **Next.js** (App Router) + **React** + **TypeScript**
- **Three.js** via **React Three Fiber** — globo de pontos e efeitos do clima (carregado só no navegador)
- **GSAP ScrollTrigger** + **Lenis** — jornada guiada pelo scroll e rolagem suave
- **CSS** (custom properties, glassmorphism, responsive design)
- **Zod** — validação da busca e da resposta da API
- **Vitest** — testes das regras (conversão do vento, tema por clima, erros da API)
- **next/font** — DM Sans & DM Serif Display

## 🔌 APIs

- [OpenWeatherMap](https://openweathermap.org/api) — weather data
- [FlagsAPI](https://flagsapi.com/) — country flags

## 🖥️ Preview

<br>
<div align="center" style="margin-top: 50px; margin-bottom: 50px;">
    <img src="images/weather1.png" alt="Weather City preview" width="400" height="600">
</div>

<br><br>

<div align="center" style="margin-top: 50px; margin-bottom: 50px;">
    <img src="images/weather2.png" alt="Weather City preview" width="400" height="400">
</div>
<br>

## 🚀 Getting Started

1. Clone o repositório e instale as dependências:
   ```bash
   git clone https://github.com/Devluisgsouza/Weather_Cities.git
   cd Weather_Cities
   pnpm install
   ```
2. Configure a chave do OpenWeatherMap em `.env.local` (veja `.env.example`):
   ```bash
   OPENWEATHER_API_KEY=sua_chave
   ```
   Com o projeto ligado à Vercel, `vercel env pull .env.local` traz a chave cadastrada lá.
3. Rode em desenvolvimento:
   ```bash
   pnpm dev
   ```

Outros comandos: `pnpm build`, `pnpm test`, `pnpm typecheck`, `pnpm lint`.

> 🔐 A chave fica só no servidor: o navegador chama `/api/clima?cidade=...`, que consulta o OpenWeatherMap. A chave antiga que ficava em `js/scripts.js` continua no histórico do git — gere uma nova.

## ▲ Deploy na Vercel

Importe o repositório na Vercel (detecta Next.js sozinho) e cadastre `OPENWEATHER_API_KEY` em *Settings → Environment Variables*.

## 📁 Project Structure

```
Weather_Cities/
├── app/
│   ├── api/clima/route.ts   # Rota do servidor que consulta o OpenWeatherMap
│   ├── layout.tsx           # Fontes, metadados, SEO e PWA
│   ├── opengraph-image.tsx  # Imagem de compartilhamento
│   ├── page.tsx             # Página (hero, jornada, como funciona, FAQ, rodapé)
│   └── globals.css          # Tokens, vidro, layout e responsivo
├── components/
│   ├── cena/                # Canvas 3D: globo, atmosfera, chuva, neve, nuvens, vento, névoa
│   ├── efeitos/             # Rolagem suave, revelação, botões magnéticos, inclinação
│   └── ...                  # Cabeçalho, WeatherApp (hero), CardClima, Jornada, Seções
├── lib/
│   ├── conteudo.ts          # TEXTOS DO SITE: navegação, etapas, FAQ, fontes, crédito
│   ├── cidades.ts           # Cidades populares (nome, busca, coordenadas)
│   ├── cena/                # Estado da cena e intensidade dos efeitos
│   └── clima/               # API, conversões, globo (geo), hora local
├── scripts/gerar-pontos-globo.mjs  # Gera public/globo-pontos.json (pnpm gerar:globo)
├── docs/                    # Spec, plano e referências do conteúdo
└── public/                  # Ícones e pontos do globo
```

## 🌐 Link

- Em breve na Vercel

## 📄 License

This project is licensed under the [MIT License](LICENSE).
