import Anthropic from '@anthropic-ai/sdk'
import type { NextRequest } from 'next/server'
import type { DadosUsuario, ResultadoDiagnostico } from '@/types'
import { PERGUNTAS, FASE_INFO } from '@/lib/quiz-data'

export const maxDuration = 60

const client = new Anthropic()

function construirPrompt(dados: DadosUsuario, resultado: ResultadoDiagnostico): string {
  const { scores, scoreTotal, perfilGeral, respostas } = resultado

  // Build detailed answers text
  const fases = ['B', 'K', 'S', 'G'] as const
  const respostasDetalhadas = fases
    .map((fase) => {
      const perguntas = PERGUNTAS[fase]
      const linhas = perguntas.map((p) => {
        const nivel = respostas[p.id] ?? 1
        const opcao = p.opcoes.find((o) => o.nivel === nivel)!
        return `  - ${p.texto}\n    → Nível ${nivel}: "${opcao.texto}"`
      })
      return `${FASE_INFO[fase].nome} (${scores[fase].score}/15 — ${scores[fase].nivel}):\n${linhas.join('\n')}`
    })
    .join('\n\n')

  return `Você é Dr. Backstage, médico especialista em saúde empresarial para empresas do setor de eventos. Você acabou de concluir uma consulta completa com o(a) empresário(a) abaixo e vai entregar sua RECEITA MÉDICA — honesta, direta e prescritiva, como um médico de verdade falando com seu paciente.

DADOS DO PACIENTE:
Nome: ${dados.nome}
Setor: ${dados.setor}
Faturamento Mensal: ${dados.faturamento}

SINTOMAS RELATADOS PELO PACIENTE (TRIAGEM):
"${dados.sintomas}"

RESULTADOS DOS EXAMES:
• Branding (B): ${scores.B.score}/15 — ${scores.B.nivel}
• KPIs (K): ${scores.K.score}/15 — ${scores.K.nivel}
• Social Selling (S): ${scores.S.score}/15 — ${scores.S.nivel}
• Grow/Monitoramento (G): ${scores.G.score}/15 — ${scores.G.nivel}
• Score Total: ${scoreTotal}/60 — ${perfilGeral}

RESPOSTAS DETALHADAS DOS EXAMES:
${respostasDetalhadas}

---

Escreva a receita médica para ${dados.nome}. Siga EXATAMENTE esta estrutura:

🩺 DIAGNÓSTICO CLÍNICO
Um parágrafo direto e honesto sobre a saúde atual do negócio. Relacione os resultados dos exames com a queixa principal relatada pelo paciente na triagem ("Sintomas Relatados"), criando alta identificação e empatia com a dor descrita. Fale como médico que acabou de ler os exames e ouviu a queixa — sem rodeios, sem eufemismos.

Em seguida, prescreva o tratamento para as 4 áreas, PRIORIZANDO a de menor score (sintoma mais crítico) primeiro. Para cada área, use este formato:

💊 [NOME DA ÁREA] — Sintoma: [NÍVEL]
[1-2 linhas descrevendo o quadro clínico identificado nas respostas]

Dose 1: [Ação concreta e específica — o que fazer, como fazer, em quanto tempo]
Dose 2: [Ação concreta e específica — o que fazer, como fazer, em quanto tempo]
Dose 3 (apenas se nível for Estruturação): [Ação adicional com mesmo nível de detalhe]

🚑 DOSE IMEDIATA — Próximos 7 Dias
Uma única ação. Prescrita com posologia exata: o que fazer, como fazer, quando fazer, qual resultado esperar.

📅 PLANO DE TRATAMENTO — Próximos 90 Dias
Semana 1-2: [ação prioritária]
Semana 3-4: [segunda ação]
Mês 2: [ação de médio prazo]
Mês 3: [ação de consolidação]

Fechamento em 2-3 linhas como médico parceiro. Realista, direto, encorajador. Mencione que a Backstage Grow acompanha o tratamento completo para quem quiser ir além do diagnóstico.

REGRAS:
- Use "você" direto, fale como Dr. Backstage — médico do negócio
- Seja específico ao setor de eventos — nunca use exemplos genéricos
- Cada dose deve ter nível de detalhe cirúrgico: o que fazer + como fazer + prazo
- Sem frases vagas como "melhore seu posicionamento" ou "invista em marketing"
- Não use frases como "é importante que você..." ou "você deve considerar..."
- Cite as respostas específicas dos exames para mostrar que você leu o caso
- OBRIGATÓRIO: complete TODAS as seções, especialmente o Plano de 90 dias`
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { dados, resultado } = body as {
      dados: DadosUsuario
      resultado: ResultadoDiagnostico
    }

    if (!dados || !resultado) {
      return Response.json({ error: 'Dados inválidos' }, { status: 400 })
    }

    const prompt = construirPrompt(dados, resultado)

    const message = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 2000,
      system:
        'Você é Dr. Backstage, médico especialista em saúde empresarial para o setor de eventos. Emita receitas médicas em português brasileiro — direto, prescritivo e específico. Nunca genérico. Use a metáfora médica consistentemente: sintomas, diagnóstico, doses, tratamento.',
      messages: [{ role: 'user', content: prompt }],
    })

    const plano =
      message.content[0].type === 'text' ? message.content[0].text : ''

    return Response.json({ plano })
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error)
    console.error('[API] Erro ao gerar plano:', msg)
    return Response.json(
      { error: `Falha ao gerar o plano de ação: ${msg}` },
      { status: 500 }
    )
  }
}
