import { ImageResponse } from "next/og";
import { SITE } from "@/lib/conteudo";

export const alt = `${SITE.nome} — o clima de qualquer cidade num globo 3D`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function ImagemOpenGraph() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 90px",
          background: "radial-gradient(ellipse at 75% 50%, #0a2a5c 0%, #050a18 60%)",
          color: "#f0f4ff",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 620 }}>
          <div style={{ fontSize: 30, color: "#4fc3f7", fontStyle: "italic" }}>{SITE.nome}</div>
          <div style={{ fontSize: 68, lineHeight: 1.05, marginTop: 24 }}>O tempo de qualquer cidade, visto da órbita</div>
        </div>
        <div
          style={{
            width: 380,
            height: 380,
            borderRadius: "50%",
            background: "radial-gradient(circle at 35% 35%, #1e6fc4, #0b2d63 60%, #041530)",
            boxShadow: "0 0 90px #1e88e5",
          }}
        />
      </div>
    ),
    size,
  );
}
