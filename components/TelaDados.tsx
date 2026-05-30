'use client'

import { useState } from 'react'
import type { DadosUsuario } from '@/types'
import { SETORES, FATURAMENTOS } from '@/lib/quiz-data'

interface Props {
  onAvancar: (dados: DadosUsuario) => void
}

function formatarWhatsApp(valor: string): string {
  const nums = valor.replace(/\D/g, '').slice(0, 11)
  if (nums.length <= 2) return nums.length ? `(${nums}` : ''
  if (nums.length <= 7) return `(${nums.slice(0, 2)}) ${nums.slice(2)}`
  return `(${nums.slice(0, 2)}) ${nums.slice(2, 7)}-${nums.slice(7)}`
}

function validarEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export default function TelaDados({ onAvancar }: Props) {
  const [dados, setDados] = useState<DadosUsuario>({
    nome: '',
    whatsapp: '',
    email: '',
    setor: '',
    faturamento: '',
    sintomas: '',
  })
  const [errors, setErrors] = useState<Partial<Record<keyof DadosUsuario, string>>>({})

  function atualizar(campo: keyof DadosUsuario, valor: string) {
    setDados((prev) => ({ ...prev, [campo]: valor }))
    if (errors[campo]) setErrors((prev) => ({ ...prev, [campo]: undefined }))
  }

  function validar(): boolean {
    const novosErros: Partial<Record<keyof DadosUsuario, string>> = {}

    if (dados.nome.trim().length < 3) novosErros.nome = 'Insira seu nome completo'
    if (dados.whatsapp.replace(/\D/g, '').length < 10) novosErros.whatsapp = 'WhatsApp inválido'
    if (!validarEmail(dados.email)) novosErros.email = 'E-mail inválido'
    if (!dados.setor) novosErros.setor = 'Selecione seu setor'
    if (!dados.faturamento) novosErros.faturamento = 'Selecione seu faturamento'
    if (dados.sintomas.trim().length < 10) novosErros.sintomas = 'Descreva os sintomas com mais detalhes (mínimo 10 caracteres)'

    setErrors(novosErros)
    return Object.keys(novosErros).length === 0
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (validar()) onAvancar(dados)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-16">
      <div className="w-full max-w-lg animate-fade-in-up">
        {/* Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-gold/30 bg-gold/10 mb-6">
            <span className="text-gold text-xs font-medium tracking-wide">🩺 Ficha do Paciente</span>
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">Dados do Paciente</h2>
          <p className="text-white/50">
            Dr. Backstage precisa dessas informações para emitir sua receita personalizada.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Nome */}
          <Field label="Nome completo" error={errors.nome}>
            <input
              type="text"
              placeholder="Seu nome"
              value={dados.nome}
              onChange={(e) => atualizar('nome', e.target.value)}
              className={inputClass(!!errors.nome)}
            />
          </Field>

          {/* WhatsApp */}
          <Field label="WhatsApp" error={errors.whatsapp}>
            <input
              type="tel"
              placeholder="(00) 00000-0000"
              value={dados.whatsapp}
              onChange={(e) => atualizar('whatsapp', formatarWhatsApp(e.target.value))}
              className={inputClass(!!errors.whatsapp)}
              maxLength={15}
            />
          </Field>

          {/* Email */}
          <Field label="E-mail" error={errors.email}>
            <input
              type="email"
              placeholder="seu@email.com"
              value={dados.email}
              onChange={(e) => atualizar('email', e.target.value)}
              className={inputClass(!!errors.email)}
            />
          </Field>

          {/* Setor */}
          <Field label="Setor de atuação" error={errors.setor}>
            <select
              value={dados.setor}
              onChange={(e) => atualizar('setor', e.target.value)}
              className={selectClass(!!errors.setor)}
            >
              <option value="" disabled>Selecione seu setor</option>
              {SETORES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </Field>

          {/* Faturamento */}
          <Field label="Média de faturamento mensal" error={errors.faturamento}>
            <select
              value={dados.faturamento}
              onChange={(e) => atualizar('faturamento', e.target.value)}
              className={selectClass(!!errors.faturamento)}
            >
              <option value="" disabled>Selecione a faixa</option>
              {FATURAMENTOS.map((f) => (
                <option key={f} value={f}>{f}</option>
              ))}
            </select>
          </Field>

          {/* Sintomas (Triagem) */}
          <Field label="Quais são os principais desafios ou sintomas que a sua empresa enfrenta hoje?" error={errors.sintomas}>
            <textarea
              placeholder="Descreva o que não está funcionando bem, onde a empresa trava, perda de margem, etc..."
              value={dados.sintomas}
              onChange={(e) => atualizar('sintomas', e.target.value)}
              className={`${inputClass(!!errors.sintomas)} min-h-[100px] resize-y py-4`}
            />
          </Field>

          {/* Submit */}
          <button
            type="submit"
            className="group w-full flex items-center justify-center gap-3 px-6 py-4 bg-gold text-white font-semibold text-base rounded-2xl hover:bg-gold-light transition-all duration-300 hover:shadow-xl hover:shadow-gold/25 mt-2"
          >
            Iniciar minha consulta
            <svg
              className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>

          <p className="text-center text-white/30 text-xs pt-1">
            Seus dados são confidenciais e não serão compartilhados.
          </p>
        </form>
      </div>
    </div>
  )
}

function Field({
  label,
  error,
  children,
}: {
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-white/70">{label}</label>
      {children}
      {error && <p className="text-red-400 text-xs">{error}</p>}
    </div>
  )
}

function inputClass(hasError: boolean) {
  return `w-full px-4 py-3 rounded-xl bg-surface border ${
    hasError ? 'border-red-500/60' : 'border-border'
  } text-white placeholder-white/30 focus:outline-none focus:border-gold/60 focus:ring-1 focus:ring-gold/20 transition-colors`
}

function selectClass(hasError: boolean) {
  return `w-full px-4 py-3 rounded-xl bg-surface border ${
    hasError ? 'border-red-500/60' : 'border-border'
  } text-white focus:outline-none focus:border-gold/60 focus:ring-1 focus:ring-gold/20 transition-colors appearance-none cursor-pointer`
}
