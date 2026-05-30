'use client'

import type { DadosUsuario, ResultadoDiagnostico } from '@/types'
import { FASE_INFO, FASES_ORDEM } from '@/lib/quiz-data'

interface Props {
  dados: DadosUsuario
  resultado: ResultadoDiagnostico
  planoAcao: string
  onReiniciar: () => void
}

const NIVEL_COR: Record<string, string> = {
  'Estruturação': '#EF4444',
  'Desenvolvimento': '#60A5FA',
  'Escala': '#22C55E',
}

const NIVEL_BG: Record<string, string> = {
  'Estruturação': 'rgba(239,68,68,0.1)',
  'Desenvolvimento': 'rgba(96,165,250,0.1)',
  'Escala': 'rgba(34,197,94,0.1)',
}

const NIVEL_SINTOMA: Record<string, string> = {
  'Estruturação': 'Crítico',
  'Desenvolvimento': 'Moderado',
  'Escala': 'Estável',
}

function ScoreBar({ score, max = 15, cor }: { score: number; max?: number; cor: string }) {
  const pct = Math.round((score / max) * 100)
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-2 bg-surface-2 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${pct}%`, backgroundColor: cor }}
        />
      </div>
      <span className="text-sm font-semibold text-white/70 w-10 text-right">
        {score}/{max}
      </span>
    </div>
  )
}

function formatarReceita(texto: string): React.ReactNode[] {
  const linhas = texto.split('\n')
  return linhas.map((linha, i) => {
    if (!linha.trim()) return <div key={i} className="h-3" />

    if (linha.startsWith('## ')) {
      return (
        <h3 key={i} className="text-lg font-bold text-white mt-6 mb-2">
          {linha.replace('## ', '')}
        </h3>
      )
    }
    if (linha.startsWith('# ')) {
      return (
        <h2 key={i} className="text-xl font-bold text-gold mt-6 mb-3">
          {linha.replace('# ', '')}
        </h2>
      )
    }

    if (linha.includes('**')) {
      const parts = linha.split('**')
      return (
        <p key={i} className="text-white/80 leading-relaxed">
          {parts.map((part, j) =>
            j % 2 === 1 ? (
              <strong key={j} className="text-white font-semibold">
                {part}
              </strong>
            ) : (
              part
            )
          )}
        </p>
      )
    }

    if (linha.startsWith('- ') || linha.startsWith('• ')) {
      return (
        <div key={i} className="flex gap-3 text-white/75 leading-relaxed">
          <span className="text-gold mt-1 flex-shrink-0">▸</span>
          <span>{linha.replace(/^[-•]\s/, '')}</span>
        </div>
      )
    }

    // Plano 90 dias — "Semana 1-2:", "Mês 2:", etc.
    if (/^(Semana|M[eê]s)\s/i.test(linha) && linha.includes(':')) {
      const colonIdx = linha.indexOf(':')
      const label = linha.slice(0, colonIdx + 1)
      const content = linha.slice(colonIdx + 1)
      return (
        <div key={i} className="flex gap-3 text-white/75 leading-relaxed">
          <span className="text-gold font-semibold flex-shrink-0 min-w-[90px]">{label}</span>
          <span>{content}</span>
        </div>
      )
    }

    const emojiRegex = /^[\u{1F300}-\u{1F9FF}]/u
    if (emojiRegex.test(linha)) {
      return (
        <p key={i} className="text-white font-semibold mt-4 mb-1">
          {linha}
        </p>
      )
    }

    return (
      <p key={i} className="text-white/75 leading-relaxed">
        {linha}
      </p>
    )
  })
}

export default function TelaResultado({ dados, resultado, planoAcao, onReiniciar }: Props) {
  const { scores, scoreTotal, perfilGeral, descricaoPerfil } = resultado

  const fasesOrdenadas = [...FASES_ORDEM].sort(
    (a, b) => scores[a].score - scores[b].score
  )

  const dataConsulta = new Date().toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })

  return (
    <div className="min-h-screen px-6 py-12">
      <div className="max-w-3xl mx-auto animate-fade-in-up">

        {/* Receita Header */}
        <div className="mb-8 p-6 rounded-2xl border border-gold/30 bg-surface" style={{ background: 'rgba(22,201,106,0.04)' }}>
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gold/15 border border-gold/25 flex items-center justify-center">
                <span className="text-2xl">🩺</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Dr. Backstage</h1>
                <p className="text-xs text-gold/70 tracking-widest uppercase">CRM-EMP 0001 · Consultório Empresarial</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-white/30 uppercase tracking-widest">Data da consulta</p>
              <p className="text-sm text-white/60 mt-0.5">{dataConsulta}</p>
            </div>
          </div>

          <div className="h-px bg-gold/15 mb-4" />

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-white/30 text-xs uppercase tracking-widest mb-0.5">Paciente</p>
              <p className="text-white font-semibold">{dados.nome}</p>
            </div>
            <div>
              <p className="text-white/30 text-xs uppercase tracking-widest mb-0.5">Setor</p>
              <p className="text-white/80">{dados.setor}</p>
            </div>
            <div>
              <p className="text-white/30 text-xs uppercase tracking-widest mb-0.5">Faturamento</p>
              <p className="text-white/80">{dados.faturamento}</p>
            </div>
            <div>
              <p className="text-white/30 text-xs uppercase tracking-widest mb-0.5">Score Geral</p>
              <p className="text-white font-semibold">{scoreTotal}/60 pontos</p>
            </div>
          </div>
        </div>

        {/* Print / Download PDF */}
        <div className="no-print flex justify-end mb-6">
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/15 bg-white/5 text-white/50 text-sm hover:bg-white/10 hover:text-white/80 transition-all duration-200"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Imprimir / Salvar como PDF
          </button>
        </div>

        {/* Diagnóstico Geral */}
        <div className="mb-8 p-6 rounded-2xl border border-gold/25" style={{ background: 'rgba(22,201,106,0.06)' }}>
          <p className="text-xs text-gold/70 uppercase tracking-widest font-medium mb-2">
            📋 Diagnóstico Geral
          </p>
          <h2 className="text-xl font-bold text-white mb-2">{perfilGeral}</h2>
          <p className="text-white/60 text-sm leading-relaxed">{descricaoPerfil}</p>
        </div>

        {/* Sintomas identificados */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-5">
            <div className="h-px flex-1 bg-border" />
            <h2 className="text-xs font-semibold text-white/40 uppercase tracking-widest">
              Sintomas Identificados
            </h2>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {fasesOrdenadas.map((fase) => {
              const info = FASE_INFO[fase]
              const score = scores[fase]
              return (
                <div
                  key={fase}
                  className="p-5 rounded-2xl border border-border bg-surface"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <div
                        className="text-xs font-semibold uppercase tracking-widest mb-0.5"
                        style={{ color: info.cor }}
                      >
                        {info.nome}
                      </div>
                      <p className="text-white/40 text-xs">{info.subtitulo}</p>
                    </div>
                    <span
                      className="text-xs font-semibold px-2.5 py-1 rounded-full"
                      style={{
                        color: NIVEL_COR[score.nivel],
                        backgroundColor: NIVEL_BG[score.nivel],
                      }}
                    >
                      {NIVEL_SINTOMA[score.nivel]}
                    </span>
                  </div>
                  <ScoreBar score={score.score} cor={info.cor} />
                  <p className="text-white/40 text-xs mt-2">{score.descricao}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Receita Médica */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px flex-1 bg-border" />
            <h2 className="text-base font-semibold text-gold uppercase tracking-widest">
              ℞ Prescrição Médica
            </h2>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="p-6 md:p-8 rounded-2xl border border-border bg-surface space-y-2">
            {formatarReceita(planoAcao)}
          </div>

          {/* Assinatura */}
          <div className="mt-4 flex items-center justify-end gap-3 px-2">
            <div className="text-right">
              <p className="text-xs text-white/30">Ass. Dr. Backstage</p>
              <p className="text-xs text-white/20">Backstage Grow · CRM-EMP 0001</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center">
              <span className="text-lg">🩺</span>
            </div>
          </div>
        </div>

        {/* CTA — Tratamento */}
        <div className="no-print p-6 rounded-2xl border border-gold/20 text-center" style={{ background: 'rgba(22,201,106,0.05)' }}>
          <p className="text-xs text-gold/60 uppercase tracking-widest mb-3">Tratamento Recomendado</p>
          <h3 className="text-lg font-bold text-white mb-2">
            Quer iniciar o tratamento com acompanhamento?
          </h3>
          <p className="text-white/50 text-sm mb-6">
            A Backstage Grow implementa cada prescrição junto com você — do diagnóstico à cura.
          </p>
          <a
            href={`https://api.whatsapp.com/send/?phone=551198577077&text=Ol%C3%A1%21+Acabei+de+fazer+a+consulta+com+o+Dr.+Backstage+e+quero+iniciar+o+tratamento+com+a+Backstage+Grow.&type=phone_number&app_absent=0`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gold text-white font-semibold rounded-xl hover:bg-gold-light transition-all duration-300 hover:shadow-lg hover:shadow-gold/20 text-sm"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Quero iniciar o tratamento
          </a>
        </div>

        {/* Reiniciar */}
        <div className="no-print text-center mt-8">
          <button
            onClick={onReiniciar}
            className="text-white/30 text-sm hover:text-white/60 transition-colors underline underline-offset-4"
          >
            Refazer a consulta
          </button>
        </div>
      </div>
    </div>
  )
}
