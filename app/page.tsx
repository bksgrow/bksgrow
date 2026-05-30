'use client'

import { useState, useCallback } from 'react'
import type { Tela, Fase, DadosUsuario, Respostas, ResultadoDiagnostico } from '@/types'
import { FASES_ORDEM } from '@/lib/quiz-data'
import { calcularResultado } from '@/lib/scoring'
import { salvarLead } from '@/lib/supabase'

import TelaBoasVindas from '@/components/TelaBoasVindas'
import TelaDados from '@/components/TelaDados'
import TelaFase from '@/components/TelaFase'
import TelaLoading from '@/components/TelaLoading'
import TelaResultado from '@/components/TelaResultado'

const FASE_TELA: Record<Fase, Tela> = {
  B: 'fase-b',
  K: 'fase-k',
  S: 'fase-s',
  G: 'fase-g',
}

const TELA_FASE: Partial<Record<Tela, Fase>> = {
  'fase-b': 'B',
  'fase-k': 'K',
  'fase-s': 'S',
  'fase-g': 'G',
}

export default function Home() {
  const [tela, setTela] = useState<Tela>('welcome')
  const [dados, setDados] = useState<DadosUsuario | null>(null)
  const [respostas, setRespostas] = useState<Respostas>({})
  const [resultado, setResultado] = useState<ResultadoDiagnostico | null>(null)
  const [planoAcao, setPlanoAcao] = useState<string>('')

  function irParaTela(t: Tela) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setTela(t)
  }

  function handleIniciarQuiz() {
    irParaTela('dados')
  }

  function handleDadosSubmetidos(d: DadosUsuario) {
    setDados(d)
    irParaTela('fase-b')
  }

  function handleFaseConcluida(fase: Fase, novasRespostas: Respostas) {
    const todasRespostas = { ...respostas, ...novasRespostas }
    setRespostas(todasRespostas)

    const proximoIndex = FASES_ORDEM.indexOf(fase) + 1
    if (proximoIndex < FASES_ORDEM.length) {
      irParaTela(FASE_TELA[FASES_ORDEM[proximoIndex]])
    } else {
      irParaTela('loading')
      gerarPlano(todasRespostas)
    }
  }

  const gerarPlano = useCallback(
    async (todasRespostas: Respostas) => {
      if (!dados) return

      const res = calcularResultado(todasRespostas)
      setResultado(res)

      try {
        const response = await fetch('/api/gerar-plano', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ dados, resultado: res }),
        })

        const json = await response.json()
        const plano: string =
          json.plano ?? 'Não foi possível gerar o plano. Tente novamente.'

        setPlanoAcao(plano)

        salvarLead({
          nome: dados.nome,
          whatsapp: dados.whatsapp,
          email: dados.email,
          setor: dados.setor,
          faturamento: dados.faturamento,
          sintomas: dados.sintomas,
          respostas: todasRespostas,
          score_b: res.scores.B.score,
          score_k: res.scores.K.score,
          score_s: res.scores.S.score,
          score_g: res.scores.G.score,
          score_total: res.scoreTotal,
          nivel_b: res.scores.B.nivel,
          nivel_k: res.scores.K.nivel,
          nivel_s: res.scores.S.nivel,
          nivel_g: res.scores.G.nivel,
          perfil_geral: res.perfilGeral,
          plano_acao: plano,
        }).catch(console.error)

        irParaTela('resultado')
      } catch (err) {
        console.error(err)
        setPlanoAcao(
          'Não foi possível gerar seu plano de ação neste momento. Entre em contato com a Backstage Grow diretamente.'
        )
        irParaTela('resultado')
      }
    },
    [dados]
  )

  function handleReiniciar() {
    setTela('welcome')
    setDados(null)
    setRespostas({})
    setResultado(null)
    setPlanoAcao('')
    window.scrollTo({ top: 0 })
  }

  if (tela === 'welcome') {
    return <TelaBoasVindas onIniciar={handleIniciarQuiz} />
  }

  if (tela === 'dados') {
    return <TelaDados onAvancar={handleDadosSubmetidos} />
  }

  const faseAtual = TELA_FASE[tela]
  if (faseAtual) {
    return (
      <TelaFase
        key={faseAtual}
        fase={faseAtual}
        respostasAtuais={respostas}
        onConcluir={(novasRespostas) =>
          handleFaseConcluida(faseAtual, novasRespostas)
        }
      />
    )
  }

  if (tela === 'loading') {
    return <TelaLoading />
  }

  if (tela === 'resultado' && resultado && dados) {
    return (
      <TelaResultado
        dados={dados}
        resultado={resultado}
        planoAcao={planoAcao}
        onReiniciar={handleReiniciar}
      />
    )
  }

  return null
}
