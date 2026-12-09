// Shaders da cena. Pontos são desenhados redondos e com borda suave no fragment shader.

/** Pontos sobre a esfera (continentes, cidades, nuvens): somem na borda do globo. */
export const PONTOS_VERTEX = /* glsl */ `
  attribute float aLat;
  uniform float uTamanho;
  uniform float uEscala;
  varying float vLat;
  varying float vFrente;
  void main() {
    vLat = aLat;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vFrente = normalize(normalMatrix * position).z;
    gl_PointSize = uTamanho * uEscala / -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

export const PONTOS_FRAGMENT = /* glsl */ `
  uniform vec3 uCor;
  uniform float uCalor;
  uniform float uOpacidade;
  uniform float uSuave;
  varying float vLat;
  varying float vFrente;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float miolo = mix(1.0, 1.0 - smoothstep(0.0, 0.5, d), uSuave);

    // Faixas de calor: quente no equador, frio nos polos
    float t = 1.0 - abs(vLat) / 90.0;
    vec3 frio = vec3(0.55, 0.82, 1.0);
    vec3 morno = vec3(1.0, 0.82, 0.35);
    vec3 quente = vec3(1.0, 0.42, 0.22);
    vec3 calor = t < 0.6 ? mix(frio, morno, t / 0.6) : mix(morno, quente, (t - 0.6) / 0.4);
    vec3 cor = mix(uCor, calor, uCalor);

    float borda = smoothstep(-0.15, 0.55, vFrente);
    gl_FragColor = vec4(cor, uOpacidade * miolo * (0.2 + 0.8 * borda));
  }
`;

/** Halo de atmosfera (esfera vista por dentro, brilho na borda). */
export const ATMOSFERA_VERTEX = /* glsl */ `
  varying vec3 vNormal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const ATMOSFERA_FRAGMENT = /* glsl */ `
  uniform vec3 uCor;
  uniform float uForca;
  varying vec3 vNormal;
  void main() {
    float i = pow(max(0.0, 0.72 - dot(vNormal, vec3(0.0, 0.0, 1.0))), 3.0);
    gl_FragColor = vec4(uCor * i * uForca, i * uForca);
  }
`;

/** Partículas de vento: giram em torno do eixo, em faixas de latitude. */
export const VENTO_VERTEX = /* glsl */ `
  attribute vec3 aDados; // lat (rad), lon inicial (rad), velocidade
  uniform float uTempo;
  uniform float uEscala;
  varying float vFrente;
  varying float vPulso;
  void main() {
    float lat = aDados.x;
    float lon = aDados.y + uTempo * aDados.z;
    float r = 1.07 + 0.03 * sin(aDados.y * 7.0);
    vec3 p = vec3(r * cos(lat) * sin(lon), r * sin(lat), r * cos(lat) * cos(lon));
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vFrente = normalize(normalMatrix * p).z;
    vPulso = 0.5 + 0.5 * sin(lon * 3.0 + aDados.y * 11.0);
    gl_PointSize = 7.0 * uEscala / -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

export const VENTO_FRAGMENT = /* glsl */ `
  uniform float uOpacidade;
  varying float vFrente;
  varying float vPulso;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float borda = smoothstep(-0.1, 0.4, vFrente);
    gl_FragColor = vec4(0.75, 0.93, 1.0, uOpacidade * borda * vPulso * (1.0 - d * 2.0));
  }
`;

/** Chuva: segmentos caindo num volume em volta do globo. */
export const CHUVA_VERTEX = /* glsl */ `
  attribute vec3 aSemente;
  attribute float aPonta;
  uniform float uTempo;
  varying float vAltura;
  void main() {
    float y = mod(aSemente.y - uTempo * 2.6, 3.4) - 1.7;
    vec3 p = vec3(aSemente.x + y * 0.06, y + aPonta * 0.11, aSemente.z);
    vAltura = y;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

export const CHUVA_FRAGMENT = /* glsl */ `
  uniform float uOpacidade;
  varying float vAltura;
  void main() {
    float fade = 1.0 - smoothstep(1.1, 1.7, abs(vAltura));
    gl_FragColor = vec4(0.7, 0.82, 1.0, uOpacidade * 0.55 * fade);
  }
`;

/** Neve: flocos lentos com balanço lateral. */
export const NEVE_VERTEX = /* glsl */ `
  attribute vec3 aSemente;
  uniform float uTempo;
  uniform float uEscala;
  varying float vAltura;
  void main() {
    float y = mod(aSemente.y - uTempo * 0.35, 3.4) - 1.7;
    vec3 p = vec3(aSemente.x + sin(uTempo * 0.8 + aSemente.z * 9.0) * 0.06, y, aSemente.z);
    vAltura = y;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = 11.0 * uEscala / -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

export const NEVE_FRAGMENT = /* glsl */ `
  uniform float uOpacidade;
  varying float vAltura;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float fade = 1.0 - smoothstep(1.1, 1.7, abs(vAltura));
    gl_FragColor = vec4(1.0, 1.0, 1.0, uOpacidade * fade * (1.0 - smoothstep(0.1, 0.5, d)));
  }
`;

/** Névoa: casca translúcida com ruído lento, mais densa no miolo do globo. */
export const NEVOA_VERTEX = /* glsl */ `
  varying vec3 vPos;
  varying vec3 vNormal;
  void main() {
    vPos = position;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const NEVOA_FRAGMENT = /* glsl */ `
  uniform float uTempo;
  uniform float uOpacidade;
  varying vec3 vPos;
  varying vec3 vNormal;
  float hash(vec3 p) { return fract(sin(dot(p, vec3(17.1, 113.3, 71.7))) * 43758.5453); }
  float ruido(vec3 p) {
    vec3 i = floor(p); vec3 f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z);
  }
  void main() {
    float n = ruido(vPos * 2.5 + vec3(uTempo * 0.06, 0.0, uTempo * 0.03));
    n = 0.5 * n + 0.5 * ruido(vPos * 5.0 - vec3(0.0, uTempo * 0.05, 0.0));
    float frente = max(0.0, vNormal.z);
    gl_FragColor = vec4(0.86, 0.9, 0.95, uOpacidade * 0.42 * n * (0.35 + 0.65 * frente));
  }
`;
