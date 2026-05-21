'use client'

import { useState, useEffect } from 'react'
import type { Fase, Nivel, Respostas } from '@/types'
import { PERGUNTAS, FASE_INFO, FASES_ORDEM } from '@/lib/quiz-data'

interface Props {
  fase: Fase
  respostasAtuais: Respostas
  onConcluir: (respostas: Respostas) => void
}

const NIVEL_COR: Record<Nivel, string> = {
  1: '#EF4444',
  2: '#60A5FA',
  3: '#22C55E',
}

const NIVEL_BG: Record<Nivel, string> = {
  1: 'rgba(239,68,68,0.08)',
  2: 'rgba(96,165,250,0.08)',
  3: 'rgba(34,197,94,0.08)',
}

const NIVEL_BORDER_SELECTED: Record<Nivel, string> = {
  1: 'rgba(239,68,68,0.5)',
  2: 'rgba(96,165,250,0.5)',
  3: 'rgba(34,197,94,0.5)',
}

export default function TelaFase({ fase, respostasAtuais, onConcluir }: Props) {
  const info = FASE_INFO[fase]
  const perguntas = PERGUNTAS[fase]
  const faseIndex = FASES_ORDEM.indexOf(fase)
  const totalFases = FASES_ORDEM.length

  const [respostas, setRespostas] = useState<Respostas>(respostasAtuais)
  const [perguntaAtual, setPerguntaAtual] = useState(0)
  const [animando, setAnimando] = useState(false)

  const pergunta = perguntas[perguntaAtual]
  const respostaSelecionada = respostas[pergunta.id]

  // Progresso global: quantas perguntas já respondidas de todas as fases
  const perguntasAntes = faseIndex * 5
  const totalRespondidas = perguntasAntes + perguntaAtual
  const totalPerguntas = 20
  const progressoPct = Math.round((totalRespondidas / totalPerguntas) * 100)

  function selecionar(nivel: Nivel) {
    setRespostas((prev) => ({ ...prev, [pergunta.id]: nivel }))
  }

  function avancar() {
    if (!respostas[pergunta.id]) return

    if (perguntaAtual < perguntas.length - 1) {
      setAnimando(true)
      setTimeout(() => {
        setPerguntaAtual((p) => p + 1)
        setAnimando(false)
      }, 250)
    } else {
      onConcluir(respostas)
    }
  }

  function voltar() {
    if (perguntaAtual > 0) {
      setAnimando(true)
      setTimeout(() => {
        setPerguntaAtual((p) => p - 1)
        setAnimando(false)
      }, 250)
    }
  }

  const podeAvancar = !!respostas[pergunta.id]
  const isUltimaPergunta = perguntaAtual === perguntas.length - 1
  const isUltimaFase = fase === 'G'

  return (
    <div className="min-h-screen flex flex-col px-6 py-8">
      {/* Barra de progresso global */}
      <div className="max-w-2xl mx-auto w-full mb-8">
        <div className="flex items-center justify-between text-xs text-white/40 mb-2">
          <span>Fase {faseIndex + 1} de {totalFases} — {info.nome}</span>
          <span>{progressoPct}% concluído</span>
        </div>
        <div className="w-full h-1.5 bg-surface-2 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${progressoPct}%`,
              backgroundColor: info.cor,
            }}
          />
        </div>

        {/* Dots das fases */}
        <div className="flex items-center gap-2 mt-3">
          {FASES_ORDEM.map((f, i) => (
            <div key={f} className="flex items-center gap-2">
              <div
                className="w-2 h-2 rounded-full transition-all duration-300"
                style={{
                  backgroundColor:
                    i < faseIndex
                      ? FASE_INFO[f].cor
                      : i === faseIndex
                      ? FASE_INFO[f].cor
                      : '#2A2A2A',
                  opacity: i === faseIndex ? 1 : i < faseIndex ? 0.7 : 0.3,
                }}
              />
              {i < FASES_ORDEM.length - 1 && (
                <div
                  className="flex-1 h-px w-8"
                  style={{
                    backgroundColor: i < faseIndex ? FASE_INFO[f].cor : '#2A2A2A',
                    opacity: i < faseIndex ? 0.5 : 0.3,
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Card principal */}
      <div className="flex-1 flex flex-col items-center justify-center">
        <div
          className={`w-full max-w-2xl transition-all duration-250 ${
            animando ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
          }`}
        >
          {/* Header da fase */}
          <div className="mb-8">
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border mb-4"
              style={{
                borderColor: `${info.cor}40`,
                backgroundColor: `${info.cor}15`,
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: info.cor }}
              />
              <span
                className="text-xs font-medium tracking-wide"
                style={{ color: info.cor }}
              >
                {info.nome}
              </span>
            </div>

            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-white/30 text-sm">
                Pergunta {perguntaAtual + 1} de {perguntas.length}
              </span>
            </div>
            <h2 className="text-xl md:text-2xl font-semibold text-white leading-snug">
              {pergunta.texto}
            </h2>
          </div>

          {/* Opções */}
          <div className="space-y-3 mb-8">
            {pergunta.opcoes.map((opcao) => {
              const selecionada = respostaSelecionada === opcao.nivel
              return (
                <button
                  key={opcao.nivel}
                  onClick={() => selecionar(opcao.nivel)}
                  className="w-full text-left flex items-center gap-4 px-5 py-4 rounded-2xl border transition-all duration-200 hover:scale-[1.01] active:scale-[0.99]"
                  style={{
                    backgroundColor: selecionada ? NIVEL_BG[opcao.nivel] : '#141414',
                    borderColor: selecionada
                      ? NIVEL_BORDER_SELECTED[opcao.nivel]
                      : '#2A2A2A',
                  }}
                >
                  <span className="text-xl flex-shrink-0">{opcao.emoji}</span>
                  <span
                    className="text-sm md:text-base font-medium leading-snug"
                    style={{
                      color: selecionada ? '#FFFFFF' : 'rgba(255,255,255,0.65)',
                    }}
                  >
                    {opcao.texto}
                  </span>
                  {selecionada && (
                    <span
                      className="ml-auto flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: NIVEL_COR[opcao.nivel] }}
                    >
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                  )}
                </button>
              )
            })}
          </div>

          {/* Navegação */}
          <div className="flex items-center gap-3">
            {perguntaAtual > 0 && (
              <button
                onClick={voltar}
                className="flex items-center gap-2 px-5 py-3 rounded-xl border border-border text-white/50 hover:text-white hover:border-border-light transition-colors text-sm"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
                </svg>
                Voltar
              </button>
            )}
            <button
              onClick={avancar}
              disabled={!podeAvancar}
              className={`flex-1 flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-base transition-all duration-300 ${
                podeAvancar
                  ? 'bg-gold text-white hover:bg-gold-light hover:shadow-lg hover:shadow-gold/20'
                  : 'bg-surface-2 text-white/30 cursor-not-allowed'
              }`}
            >
              {isUltimaPergunta && isUltimaFase
                ? 'Gerar meu plano de ação'
                : isUltimaPergunta
                ? 'Próxima fase'
                : 'Próxima pergunta'}
              {podeAvancar && (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
