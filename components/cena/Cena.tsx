"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { semente } from "@/lib/cena/aleatorio";
import { lerEstadoCena } from "@/lib/cena/estado";
import { Mundo } from "./Mundo";

/** Canvas fixo atrás da página inteira. Carregado só no navegador (ver CenaCliente). */
export default function Cena({ leve }: { leve: boolean }) {
  const [pronta, setPronta] = useState(false);

  return (
    <div className={`cena${pronta ? " cena-pronta" : ""}`} aria-hidden="true">
      <Canvas
        dpr={[1, leve ? 1.5 : 2]}
        camera={{ position: [0, 0, 4.2], fov: 40, near: 0.1, far: 200 }}
        gl={{ antialias: !leve, alpha: true, powerPreference: "high-performance" }}
        onCreated={() => setPronta(true)}
      >
        <Estrelas quantidade={leve ? 700 : 1600} />
        <Mundo leve={leve} />
      </Canvas>
    </div>
  );
}

function Estrelas({ quantidade }: { quantidade: number }) {
  const pontos = useRef<THREE.Points>(null);
  const geometria = useMemo(() => {
    const aleatorio = semente(99);
    const pos = new Float32Array(quantidade * 3);
    for (let i = 0; i < quantidade; i++) {
      // Direção uniforme na esfera, a 40–80 unidades
      const z = aleatorio() * 2 - 1;
      const ang = aleatorio() * Math.PI * 2;
      const r = Math.sqrt(1 - z * z);
      const d = 40 + aleatorio() * 40;
      pos.set([r * Math.cos(ang) * d, r * Math.sin(ang) * d, z * d], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, [quantidade]);

  useFrame((_, dt) => {
    if (pontos.current && !lerEstadoCena().movimentoReduzido) pontos.current.rotation.y += Math.min(dt, 0.1) * 0.004;
  });

  return (
    <points ref={pontos} geometry={geometria}>
      <pointsMaterial color="#cfe6ff" size={1.6} sizeAttenuation={false} transparent opacity={0.7} depthWrite={false} />
    </points>
  );
}
