<h1 align="center">🌦️ WEATHER CITY</h1>

<p align="center">
    Check the current weather of any city in the world in a clean, responsive interface.
</p>

<p align="center">
    🌐 Live Demo: em breve na Vercel
</p>

---

## 📕 About

**WEATHER CITY** is a web application that lets you search for any city and instantly see its current weather conditions. The background and ambient orbs adapt to the current weather (clear, cloudy, rain, storm, snow, mist), giving a more immersive experience.

## ✨ Features

- 🔎 Search the weather by city name (button or `Enter`)
- 🏙️ Quick-pick **popular cities** grouped by continent (Americas, Europe, Asia, Others)
- 🌡️ Real-time temperature, humidity and wind speed (km/h)
- 🏳️ Country flag of the searched city
- 🌥️ Weather description with matching icon
- 🎨 Dynamic background and animated orbs based on current conditions
- ⏳ Loading and error states for clear feedback
- 📱 Responsive layout for mobile and desktop

## 🛠️ Technologies

- **Next.js** (App Router) + **React** + **TypeScript**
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
│   ├── api/clima/route.ts  # Rota do servidor que consulta o OpenWeatherMap
│   ├── layout.tsx          # Fontes, metadados e PWA
│   ├── manifest.ts         # Manifest do PWA
│   ├── page.tsx
│   └── globals.css         # Estilos e layout responsivo
├── components/             # WeatherApp, CardClima, CidadesPopulares
├── lib/
│   ├── cidades.ts          # Cidades populares por continente
│   └── clima/              # Tipos, conversões, cliente e acesso à API
├── public/                 # Ícones e favicon
└── images/                 # Prints do README
```

## 🌐 Link

- Em breve na Vercel

## 📄 License

This project is licensed under the [MIT License](LICENSE).
