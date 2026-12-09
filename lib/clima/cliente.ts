// Chamada do navegador à nossa rota /api/clima (a chave do OpenWeatherMap fica no servidor).
import type { Clima, CodigoErroClima, RespostaErroClima } from "./tipos";

export const MENSAGEM_DO_ERRO: Record<CodigoErroClima, string> = {
  busca_invalida: "Digite o nome de uma cidade para buscar.",
  nao_encontrada: "Cidade não encontrada. Verifique o nome e tente novamente.",
  limite: "Muitas buscas em pouco tempo. Aguarde um minuto e tente de novo.",
  indisponivel: "Não foi possível consultar o clima agora. Tente novamente em instantes.",
  configuracao: "O serviço de clima não está configurado. Avise o responsável pelo site.",
};

const CODIGOS: CodigoErroClima[] = Object.keys(MENSAGEM_DO_ERRO) as CodigoErroClima[];

export type ResultadoClima = { ok: true; clima: Clima } | { ok: false; erro: CodigoErroClima };

export async function consultarClima(cidade: string): Promise<ResultadoClima> {
  try {
    const res = await fetch(`/api/clima?cidade=${encodeURIComponent(cidade)}`, {
      signal: AbortSignal.timeout(15000),
    });
    if (res.ok) return { ok: true, clima: (await res.json()) as Clima };

    const corpo = (await res.json().catch(() => null)) as RespostaErroClima | null;
    const codigo = corpo && CODIGOS.includes(corpo.erro) ? corpo.erro : "indisponivel";
    return { ok: false, erro: codigo };
  } catch {
    // Sem rede ou tempo esgotado
    return { ok: false, erro: "indisponivel" };
  }
}
