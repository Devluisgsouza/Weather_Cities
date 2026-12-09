import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { buscarClima, ErroClima } from "@/lib/clima/openweather";
import type { CodigoErroClima, RespostaErroClima } from "@/lib/clima/tipos";

const parametros = z.object({
  cidade: z
    .string({ error: "Informe uma cidade." })
    .trim()
    .min(1, "Informe uma cidade.")
    .max(100, "Nome de cidade muito longo."),
});

const STATUS_DO_ERRO: Record<CodigoErroClima, number> = {
  busca_invalida: 400,
  nao_encontrada: 404,
  limite: 429,
  indisponivel: 502,
  configuracao: 500,
};

function erro(codigo: CodigoErroClima) {
  return NextResponse.json<RespostaErroClima>({ erro: codigo }, { status: STATUS_DO_ERRO[codigo] });
}

export async function GET(req: NextRequest) {
  const entrada = parametros.safeParse({ cidade: req.nextUrl.searchParams.get("cidade") ?? undefined });
  if (!entrada.success) return erro("busca_invalida");

  try {
    const clima = await buscarClima(entrada.data.cidade);
    return NextResponse.json(clima, {
      headers: { "Cache-Control": "public, s-maxage=600, stale-while-revalidate=300" },
    });
  } catch (e) {
    if (e instanceof ErroClima) {
      // Só o código: a cidade buscada não vai para o log.
      if (e.codigo === "configuracao" || e.codigo === "indisponivel") {
        console.error("[api/clima]", e.codigo);
      }
      return erro(e.codigo);
    }
    console.error("[api/clima] erro inesperado", e instanceof Error ? e.name : "desconhecido");
    return erro("indisponivel");
  }
}
