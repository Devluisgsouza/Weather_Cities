"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import * as THREE from "three";
import { CONTINENTES } from "@/lib/cidades";
import { anguloMaisProximo, pontoNaEsfera, rotacaoParaCoordenada } from "@/lib/clima/geo";
import { semente } from "@/lib/cena/aleatorio";
import { COR_ATMOSFERA, COR_PONTOS } from "@/lib/cena/cores";
import { lerEstadoCena } from "@/lib/cena/estado";
import { intensidadesAlvo, NENHUM_EFEITO, type Intensidades } from "@/lib/cena/intensidades";
import { ETAPAS } from "@/lib/conteudo";
import * as S from "./shaders";

const EFEITOS = ETAPAS.map((e) => e.efeito);
const { damp } = THREE.MathUtils;

/** Valores que mudam a cada quadro, lidos pelos efeitos. */
type Pulso = {
  intensidades: Intensidades;
  flash: number;
  tempo: number;
  /** Converte tamanho de ponto em pixels conforme a altura da tela e o dpr. */
  escala: number;
};

type PulsoRef = RefObject<Pulso>;

export function Mundo({ leve }: { leve: boolean }) {
  const posicao = useRef<THREE.Group>(null);
  const globo = useRef<THREE.Group>(null);
  const giroBase = useRef(0);
  const pulso = useRef<Pulso>({ intensidades: { ...NENHUM_EFEITO }, flash: 0, tempo: 0, escala: 1 });

  useFrame((state, dt) => {
    const e = lerEstadoCena();
    const p = pulso.current;
    const passo = Math.min(dt, 0.1);

    if (!e.movimentoReduzido) p.tempo += passo;
    p.escala = (state.gl.getPixelRatio() * state.size.height) / 900;

    // Efeitos sobem e descem suavemente até o alvo
    const alvo = intensidadesAlvo(e.tema, e.etapa, EFEITOS);
    for (const chave of Object.keys(alvo) as (keyof Intensidades)[]) {
      p.intensidades[chave] = damp(p.intensidades[chave], alvo[chave], 2, passo);
    }

    // Relâmpagos aleatórios na tempestade
    p.flash = damp(p.flash, 0, 6, passo);
    if (!e.movimentoReduzido && p.intensidades.tempestade > 0.3 && Math.random() < passo * 0.35) p.flash = 1;

    // Posição do globo: à direita no desktop, no alto no celular
    const g = posicao.current;
    if (g) {
      const largo = state.size.width >= 900;
      const naJornada = e.etapa >= 0 && e.etapa < EFEITOS.length - 1;
      const { width, height } = state.viewport;
      const x = largo ? width * (naJornada ? 0.2 : 0.22) : 0;
      const y = largo ? 0 : height * (naJornada ? 0.2 : 0.24);
      const escala = largo ? (naJornada ? 1.08 : 1) : naJornada ? 0.82 : 0.72;
      g.position.x = damp(g.position.x, x, 2.5, passo);
      g.position.y = damp(g.position.y, y, 2.5, passo);
      g.scale.setScalar(damp(g.scale.x, escala, 2.5, passo));
    }

    // Rotação: vai até a cidade buscada (fora da jornada) ou gira devagar
    const r = globo.current;
    if (r) {
      const focar = e.alvo && (e.etapa < 0 || e.etapa >= EFEITOS.length - 1);
      let alvoX = 0.35;
      let alvoY: number;
      if (focar && e.alvo) {
        const rot = rotacaoParaCoordenada(e.alvo.lat, e.alvo.lon);
        alvoX = rot.x;
        alvoY = anguloMaisProximo(r.rotation.y, rot.y + e.giroManual);
        giroBase.current = r.rotation.y - e.giroManual;
      } else {
        if (!e.movimentoReduzido) giroBase.current += passo * 0.06;
        alvoY = giroBase.current + e.giroManual;
      }
      r.rotation.x = damp(r.rotation.x, alvoX, 2.2, passo);
      r.rotation.y = damp(r.rotation.y, alvoY, 2.2, passo);
    }
  });

  return (
    <group ref={posicao} position={[0, 0, 0]}>
      <group ref={globo} rotation={[0.35, 0, 0]}>
        <mesh>
          <sphereGeometry args={[0.985, 64, 64]} />
          <meshBasicMaterial color="#040b1c" />
        </mesh>
        <Continentes leve={leve} pulso={pulso} />
        <CidadesNoGlobo pulso={pulso} />
        <MarcadorAlvo />
        <Nuvens leve={leve} pulso={pulso} />
        <Vento leve={leve} pulso={pulso} />
      </group>
      <Atmosfera pulso={pulso} />
      <Nevoa pulso={pulso} />
      <Chuva leve={leve} pulso={pulso} />
      <Neve leve={leve} pulso={pulso} />
    </group>
  );
}

/* ---------- Continentes (pontos de public/globo-pontos.json) ---------- */

function Continentes({ leve, pulso }: { leve: boolean; pulso: PulsoRef }) {
  const [geometria, setGeometria] = useState<THREE.BufferGeometry | null>(null);
  const material = useRef<THREE.ShaderMaterial>(null);
  const [uniforms] = useState(() => ({
    uCor: { value: new THREE.Color(COR_PONTOS) },
    uCalor: { value: 0 },
    uOpacidade: { value: 0 },
    uSuave: { value: 0 },
    uTamanho: { value: 8 },
    uEscala: { value: 1 },
  }));

  useEffect(() => {
    const controle = new AbortController();
    fetch("/globo-pontos.json", { signal: controle.signal })
      .then((r) => r.json() as Promise<number[]>)
      .then((dados) => {
        const passo = leve ? 2 : 1;
        const pos: number[] = [];
        const lats: number[] = [];
        for (let i = 0; i < dados.length; i += 2 * passo) {
          pos.push(...pontoNaEsfera(dados[i], dados[i + 1], 1));
          lats.push(dados[i]);
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
        g.setAttribute("aLat", new THREE.Float32BufferAttribute(lats, 1));
        setGeometria(g);
      })
      .catch(() => {
        // Sem os pontos o globo fica só com o halo; cancelamento pela limpeza não é erro.
      });
    return () => controle.abort();
  }, [leve]);

  useEffect(() => () => geometria?.dispose(), [geometria]);

  useFrame((_, dt) => {
    const m = material.current;
    if (!m) return;
    m.uniforms.uEscala.value = pulso.current.escala;
    m.uniforms.uCalor.value = pulso.current.intensidades.calor;
    m.uniforms.uOpacidade.value = damp(m.uniforms.uOpacidade.value, 0.95, 1.5, Math.min(dt, 0.1));
  });

  if (!geometria) return null;
  return (
    <points geometry={geometria}>
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={S.PONTOS_VERTEX}
        fragmentShader={S.PONTOS_FRAGMENT}
        transparent
        depthWrite={false}
      />
    </points>
  );
}

/* ---------- Cidades populares como pontos de luz ---------- */

function CidadesNoGlobo({ pulso }: { pulso: PulsoRef }) {
  const material = useRef<THREE.ShaderMaterial>(null);
  const geometria = useMemo(() => {
    const cidades = CONTINENTES.flatMap((c) => c.cidades);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(cidades.flatMap((c) => pontoNaEsfera(c.lat, c.lon, 1.008)), 3));
    g.setAttribute("aLat", new THREE.Float32BufferAttribute(cidades.map(() => 0), 1));
    return g;
  }, []);
  const [uniforms] = useState(() => ({
    uCor: { value: new THREE.Color("#ffffff") },
    uCalor: { value: 0 },
    uOpacidade: { value: 0.9 },
    uSuave: { value: 0.6 },
    uTamanho: { value: 26 },
    uEscala: { value: 1 },
  }));

  useEffect(() => () => geometria.dispose(), [geometria]);
  useFrame(() => {
    if (material.current) material.current.uniforms.uEscala.value = pulso.current.escala;
  });

  return (
    <points geometry={geometria}>
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={S.PONTOS_VERTEX}
        fragmentShader={S.PONTOS_FRAGMENT}
        transparent
        depthWrite={false}
      />
    </points>
  );
}

/* ---------- Pulso de luz na cidade buscada ---------- */

const FRENTE = new THREE.Vector3(0, 0, 1);

function MarcadorAlvo() {
  const grupo = useRef<THREE.Group>(null);
  const anel = useRef<THREE.Mesh>(null);
  const anelMaterial = useRef<THREE.MeshBasicMaterial>(null);

  useFrame((state) => {
    const g = grupo.current;
    if (!g) return;
    const { alvo, movimentoReduzido } = lerEstadoCena();
    g.visible = alvo !== null;
    if (!alvo) return;

    const [x, y, z] = pontoNaEsfera(alvo.lat, alvo.lon, 1.012);
    g.position.set(x, y, z);
    g.quaternion.setFromUnitVectors(FRENTE, new THREE.Vector3(x, y, z).normalize());

    const t = movimentoReduzido ? 0.5 : (state.clock.elapsedTime * 0.7) % 1;
    anel.current?.scale.setScalar(0.4 + t * 1.6);
    if (anelMaterial.current) anelMaterial.current.opacity = 0.9 * (1 - t);
  });

  return (
    <group ref={grupo} visible={false}>
      <mesh>
        <circleGeometry args={[0.022, 24]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh ref={anel}>
        <ringGeometry args={[0.045, 0.055, 48]} />
        <meshBasicMaterial ref={anelMaterial} color="#7fdcff" transparent depthWrite={false} />
      </mesh>
    </group>
  );
}

/* ---------- Halo de atmosfera (cor do clima + relâmpago) ---------- */

function Atmosfera({ pulso }: { pulso: PulsoRef }) {
  const material = useRef<THREE.ShaderMaterial>(null);
  const [uniforms] = useState(() => ({
    uCor: { value: new THREE.Color(COR_ATMOSFERA.default) },
    uForca: { value: 1 },
  }));
  const [corAlvo] = useState(() => new THREE.Color());

  useFrame((_, dt) => {
    const m = material.current;
    if (!m) return;
    corAlvo.set(COR_ATMOSFERA[lerEstadoCena().tema]);
    (m.uniforms.uCor.value as THREE.Color).lerp(corAlvo, Math.min(1, dt * 1.5));
    m.uniforms.uForca.value = 0.6 + pulso.current.flash * 2;
  });

  return (
    <mesh scale={1.2}>
      <sphereGeometry args={[1, 64, 64]} />
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={S.ATMOSFERA_VERTEX}
        fragmentShader={S.ATMOSFERA_FRAGMENT}
        side={THREE.BackSide}
        blending={THREE.AdditiveBlending}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}

/* ---------- Nuvens (aglomerados de pontos suaves) ---------- */

function Nuvens({ leve, pulso }: { leve: boolean; pulso: PulsoRef }) {
  const pontos = useRef<THREE.Points>(null);
  const material = useRef<THREE.ShaderMaterial>(null);
  const geometria = useMemo(() => {
    const aleatorio = semente(7);
    const centros = Array.from({ length: 46 }, () => [aleatorio() * 180 - 90, aleatorio() * 360 - 180]);
    const total = leve ? 1400 : 3000;
    const pos: number[] = [];
    for (let i = 0; i < total; i++) {
      const [lat, lon] = centros[i % centros.length];
      const espalhar = 9 + aleatorio() * 6;
      pos.push(...pontoNaEsfera(lat + (aleatorio() - 0.5) * espalhar, lon + (aleatorio() - 0.5) * espalhar * 1.6, 1.06 + aleatorio() * 0.05));
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("aLat", new THREE.Float32BufferAttribute(new Array(total).fill(0), 1));
    return g;
  }, [leve]);
  const [uniforms] = useState(() => ({
    uCor: { value: new THREE.Color("#e8f1ff") },
    uCalor: { value: 0 },
    uOpacidade: { value: 0 },
    uSuave: { value: 1 },
    uTamanho: { value: 34 },
    uEscala: { value: 1 },
  }));

  useEffect(() => () => geometria.dispose(), [geometria]);
  useFrame(() => {
    const p = pulso.current;
    const valor = p.intensidades.nuvens;
    if (pontos.current) {
      pontos.current.visible = valor > 0.01;
      pontos.current.rotation.y = p.tempo * 0.02;
    }
    if (material.current) {
      material.current.uniforms.uEscala.value = p.escala;
      material.current.uniforms.uOpacidade.value = valor * 0.32 + p.flash * valor * 0.4;
    }
  });

  return (
    <points ref={pontos} geometry={geometria} visible={false}>
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={S.PONTOS_VERTEX}
        fragmentShader={S.PONTOS_FRAGMENT}
        transparent
        depthWrite={false}
      />
    </points>
  );
}

/* ---------- Vento (partículas em correntes) ---------- */

function Vento({ leve, pulso }: { leve: boolean; pulso: PulsoRef }) {
  const pontos = useRef<THREE.Points>(null);
  const material = useRef<THREE.ShaderMaterial>(null);
  const geometria = useMemo(() => {
    const aleatorio = semente(21);
    const total = leve ? 900 : 2000;
    const dados: number[] = [];
    for (let i = 0; i < total; i++) {
      const lat = (aleatorio() - 0.5) * Math.PI * 0.85;
      // Correntes de oeste nas latitudes médias, de leste nos trópicos
      const sentido = Math.abs(lat) > 0.5 ? 1 : -1;
      dados.push(lat, aleatorio() * Math.PI * 2, sentido * (0.25 + aleatorio() * 0.3));
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(new Array(total * 3).fill(0), 3));
    g.setAttribute("aDados", new THREE.Float32BufferAttribute(dados, 3));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1.2);
    return g;
  }, [leve]);
  const [uniforms] = useState(() => ({ uTempo: { value: 0 }, uEscala: { value: 1 }, uOpacidade: { value: 0 } }));

  useEffect(() => () => geometria.dispose(), [geometria]);
  useFrame(() => {
    const p = pulso.current;
    if (pontos.current) pontos.current.visible = p.intensidades.vento > 0.01;
    if (material.current) {
      material.current.uniforms.uTempo.value = p.tempo;
      material.current.uniforms.uEscala.value = p.escala;
      material.current.uniforms.uOpacidade.value = p.intensidades.vento * 0.9;
    }
  });

  return (
    <points ref={pontos} geometry={geometria} visible={false}>
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={S.VENTO_VERTEX}
        fragmentShader={S.VENTO_FRAGMENT}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/* ---------- Chuva e neve (volume em volta do globo) ---------- */

function sementesDoVolume(total: number, s: number, porItem: number) {
  const aleatorio = semente(s);
  const sementes: number[] = [];
  for (let i = 0; i < total; i++) {
    const x = (aleatorio() - 0.5) * 3.2;
    const y = aleatorio() * 3.4;
    const z = (aleatorio() - 0.5) * 2.4 + 0.4;
    for (let k = 0; k < porItem; k++) sementes.push(x, y, z);
  }
  return sementes;
}

function Chuva({ leve, pulso }: { leve: boolean; pulso: PulsoRef }) {
  const linhas = useRef<THREE.LineSegments>(null);
  const material = useRef<THREE.ShaderMaterial>(null);
  const geometria = useMemo(() => {
    const total = leve ? 500 : 1100;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(new Array(total * 6).fill(0), 3));
    g.setAttribute("aSemente", new THREE.Float32BufferAttribute(sementesDoVolume(total, 3, 2), 3));
    g.setAttribute("aPonta", new THREE.Float32BufferAttribute(Array.from({ length: total * 2 }, (_, i) => i % 2), 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 3);
    return g;
  }, [leve]);
  const [uniforms] = useState(() => ({ uTempo: { value: 0 }, uOpacidade: { value: 0 } }));

  useEffect(() => () => geometria.dispose(), [geometria]);
  useFrame(() => {
    const p = pulso.current;
    if (linhas.current) linhas.current.visible = p.intensidades.chuva > 0.01;
    if (material.current) {
      material.current.uniforms.uTempo.value = p.tempo;
      material.current.uniforms.uOpacidade.value = p.intensidades.chuva;
    }
  });

  return (
    <lineSegments ref={linhas} geometry={geometria} visible={false}>
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={S.CHUVA_VERTEX}
        fragmentShader={S.CHUVA_FRAGMENT}
        transparent
        depthWrite={false}
      />
    </lineSegments>
  );
}

function Neve({ leve, pulso }: { leve: boolean; pulso: PulsoRef }) {
  const pontos = useRef<THREE.Points>(null);
  const material = useRef<THREE.ShaderMaterial>(null);
  const geometria = useMemo(() => {
    const total = leve ? 450 : 1000;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(new Array(total * 3).fill(0), 3));
    g.setAttribute("aSemente", new THREE.Float32BufferAttribute(sementesDoVolume(total, 11, 1), 3));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 3);
    return g;
  }, [leve]);
  const [uniforms] = useState(() => ({ uTempo: { value: 0 }, uEscala: { value: 1 }, uOpacidade: { value: 0 } }));

  useEffect(() => () => geometria.dispose(), [geometria]);
  useFrame(() => {
    const p = pulso.current;
    if (pontos.current) pontos.current.visible = p.intensidades.neve > 0.01;
    if (material.current) {
      material.current.uniforms.uTempo.value = p.tempo;
      material.current.uniforms.uEscala.value = p.escala;
      material.current.uniforms.uOpacidade.value = p.intensidades.neve * 0.85;
    }
  });

  return (
    <points ref={pontos} geometry={geometria} visible={false}>
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={S.NEVE_VERTEX}
        fragmentShader={S.NEVE_FRAGMENT}
        transparent
        depthWrite={false}
      />
    </points>
  );
}

/* ---------- Névoa ---------- */

function Nevoa({ pulso }: { pulso: PulsoRef }) {
  const malha = useRef<THREE.Mesh>(null);
  const material = useRef<THREE.ShaderMaterial>(null);
  const [uniforms] = useState(() => ({ uTempo: { value: 0 }, uOpacidade: { value: 0 } }));

  useFrame(() => {
    const p = pulso.current;
    if (malha.current) malha.current.visible = p.intensidades.nevoa > 0.01;
    if (material.current) {
      material.current.uniforms.uTempo.value = p.tempo;
      material.current.uniforms.uOpacidade.value = p.intensidades.nevoa;
    }
  });

  return (
    <mesh ref={malha} scale={1.16} visible={false}>
      <sphereGeometry args={[1, 48, 48]} />
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={S.NEVOA_VERTEX}
        fragmentShader={S.NEVOA_FRAGMENT}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}
