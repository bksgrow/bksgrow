import type { Fase, Nivel, Respostas, ResultadoDiagnostico, ScoreFase } from '@/types'
import { PERGUNTAS, FASES_ORDEM } from './quiz-data'

function classificarFase(score: number): ScoreFase {
  if (score <= 8) {
    return { score, nivel: 'Estruturação', descricao: 'Base ainda a construir — prioridade máxima.' }
  }
  if (score <= 12) {
    return { score, nivel: 'Desenvolvimento', descricao: 'Fundação existe, mas deixa dinheiro na mesa.' }
  }
  return { score, nivel: 'Escala', descricao: 'Estruturado — foco em otimização e crescimento.' }
}

function classificarPerfil(total: number): { perfil: string; descricao: string } {
  if (total <= 35) {
    return {
      perfil: 'Início da Jornada',
      descricao:
        'Sua empresa tem potencial, mas ainda opera no modo reativo. Existem oportunidades claras de crescimento com ganho de margem.',
    }
  }
  if (total <= 48) {
    return {
      perfil: 'Base Formada — Deixando Dinheiro na Mesa',
      descricao:
        'Você já tem estrutura. O problema é que ainda existem lacunas críticas que comprometem sua margem e impedem o crescimento consistente.',
    }
  }
  return {
    perfil: 'Empresa Madura — Foco em Escala',
    descricao:
      'Sua operação está bem estruturada. O próximo passo é escalar com consistência, proteger a margem e construir ativos de longo prazo.',
  }
}

export function calcularResultado(respostas: Respostas): ResultadoDiagnostico {
  const scores = {} as Record<Fase, ScoreFase>

  for (const fase of FASES_ORDEM) {
    const perguntas = PERGUNTAS[fase]
    const score = perguntas.reduce((acc, pergunta) => {
      const nivel: Nivel = respostas[pergunta.id] ?? 1
      return acc + nivel
    }, 0)
    scores[fase] = classificarFase(score)
  }

  const scoreTotal = FASES_ORDEM.reduce((acc, fase) => acc + scores[fase].score, 0)
  const { perfil, descricao } = classificarPerfil(scoreTotal)

  return {
    scores,
    scoreTotal,
    perfilGeral: perfil,
    descricaoPerfil: descricao,
    respostas,
  }
}

export function faseMaisCritica(scores: Record<Fase, ScoreFase>): Fase {
  return FASES_ORDEM.reduce((min, fase) =>
    scores[fase].score < scores[min].score ? fase : min
  )
}
