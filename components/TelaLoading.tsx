'use client'

import { useEffect, useState } from 'react'

const MENSAGENS = [
  'Analisando os sintomas do seu negócio...',
  'Revisando os exames do diagnóstico...',
  'Identificando as áreas críticas...',
  'Redigindo sua receita personalizada...',
  'Dr. Backstage está finalizando sua prescrição...',
  'Quase pronto — receita em preparação...',
]

export default function TelaLoading() {
  const [msgIndex, setMsgIndex] = useState(0)
  const [fade, setFade] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false)
      setTimeout(() => {
        setMsgIndex((i) => (i + 1) % MENSAGENS.length)
        setFade(true)
      }, 300)
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6">
      <div className="text-center max-w-md">
        {/* Animated rings */}
        <div className="relative w-24 h-24 mx-auto mb-10">
          <div className="absolute inset-0 rounded-full border-2 border-gold/20 animate-ping" />
          <div className="absolute inset-2 rounded-full border-2 border-gold/30 animate-ping [animation-delay:0.4s]" />
          <div className="absolute inset-4 rounded-full border-t-2 border-gold animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-3xl">🩺</span>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-white mb-1">Dr. Backstage está analisando</h2>
        <p className="text-white/40 text-sm mb-4">Consultório Empresarial · Backstage Grow</p>

        <p
          className="text-white/50 text-base transition-all duration-300"
          style={{ opacity: fade ? 1 : 0 }}
        >
          {MENSAGENS[msgIndex]}
        </p>

        {/* Progress bar (cosmetic) */}
        <div className="mt-10 w-64 mx-auto">
          <div className="h-1 bg-surface-2 rounded-full overflow-hidden">
            <div
              className="h-full bg-gold rounded-full w-1/4"
              style={{ animation: 'indeterminate 1.8s ease-in-out infinite' }}
            />
          </div>
        </div>

        <p className="text-white/25 text-sm mt-6">
          Preparando sua receita... isso pode levar alguns segundos.
        </p>
      </div>
    </div>
  )
}
