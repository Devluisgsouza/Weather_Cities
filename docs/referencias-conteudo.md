# Referências do conteúdo

Fontes consultadas em 08/12/2026 para os textos da jornada, do "Como funciona" e do FAQ.
Os textos do site são escritos com palavras próprias; nada foi copiado.

| Assunto | Fonte | O que sustenta |
|---|---|---|
| Campos e unidades da API | https://openweathermap.org/current | `units=metric`: °C e vento em m/s; `timezone` em segundos de diferença do UTC; temp_min/max são do momento |
| Grupos de condição | https://openweathermap.org/weather-conditions | 2xx tempestade, 3xx garoa, 5xx chuva, 6xx neve, 7xx atmosfera, 800 céu limpo, 80x nuvens; ícone `d`/`n` = dia/noite |
| Licença e atribuição | https://openweathermap.org/faq | ODbL; atribuição obrigatória: "Weather data provided by OpenWeather", link para openweathermap.org e logo |
| Plano grátis | https://openweathermap.org/price | 60 chamadas/min, 1.000.000/mês |
| Bandeiras | https://flagsapi.com/ | URL `/:pais/:estilo/:tamanho.png`; imagens sob licença MIT (GoSquared) |
| Nevoeiro × névoa | https://cloudatlas.wmo.int/en/fog-compared-with-mist.html | Nevoeiro: visibilidade horizontal abaixo de 1 km; névoa: não reduz abaixo de 1 km |
| Nevoeiro | https://cloudatlas.wmo.int/en/fog.html | Gotículas microscópicas suspensas que reduzem a visibilidade |
| Umidade relativa | https://forecast.weather.gov/glossary.php?letter=r | Razão, em %, entre o vapor presente e o que o ar comportaria saturado naquela temperatura |
| Índice de calor | https://www.weather.gov/ama/heatindex | Temperatura "sentida" combinando temperatura e umidade (à sombra) |
| Frio do vento | https://www.weather.gov/safety/cold-wind-chill-chart | Quanto mais frio se sente com vento; anemômetro a ~10 m (33 pés) |
| Vento | https://forecast.weather.gov/glossary.php?letter=w | Velocidade pode ser média de curto período ou instantânea |
| Glossário INMET | https://portal.inmet.gov.br/glossario/glossario | Índice de calor; índices de frio do vento; nevoeiro/névoa |
| Contornos dos continentes | https://github.com/topojson/world-atlas (Natural Earth, domínio público) | Pontos do globo |

## Pendências para revisão
- Logo do OpenWeather na atribuição: a FAQ exige o logo, mas não indica arquivo oficial para
  baixar. O site mostra texto + link; inserir o logo quando houver arquivo oficial.
- Conferir o glossário do INMET (a leitura automática foi parcial).
