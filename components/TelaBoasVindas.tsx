'use client'

import DrBackstageAvatar from './DrBackstageAvatar'

interface Props {
  onIniciar: () => void
}

function BackgroundElements() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Grid dots */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(22,201,106,0.18) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Green orbs */}
      <div className="absolute top-[-80px] left-[-80px] w-[400px] h-[400px] rounded-full bg-green-500/5 blur-3xl" />
      <div className="absolute bottom-[-100px] right-[-80px] w-[500px] h-[500px] rounded-full bg-green-500/6 blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-green-500/3 blur-3xl" />

      {/* Floating crosses */}
      {[
        { top: '8%', left: '5%', size: 18, opacity: 0.15 },
        { top: '15%', right: '8%', size: 14, opacity: 0.12 },
        { top: '40%', left: '3%', size: 10, opacity: 0.1 },
        { top: '60%', right: '5%', size: 16, opacity: 0.13 },
        { bottom: '20%', left: '8%', size: 12, opacity: 0.1 },
        { bottom: '10%', right: '12%', size: 20, opacity: 0.14 },
        { top: '25%', left: '20%', size: 8, opacity: 0.08 },
        { top: '70%', right: '20%', size: 10, opacity: 0.09 },
      ].map((pos, i) => (
        <div
          key={i}
          className="absolute"
          style={{ ...pos, opacity: pos.opacity }}
        >
          <svg width={pos.size} height={pos.size} viewBox="0 0 24 24" fill="#16C96A">
            <path d="M10 2h4v8h8v4h-8v8h-4v-8H2v-4h8z" />
          </svg>
        </div>
      ))}

      {/* ECG line */}
      <svg
        className="absolute bottom-32 left-0 w-full opacity-10"
        height="60"
        viewBox="0 0 1200 60"
        preserveAspectRatio="none"
      >
        <polyline
          points="0,30 100,30 150,30 180,5 200,55 220,20 240,30 300,30 400,30 450,30 480,5 500,55 520,20 540,30 600,30 700,30 750,30 780,5 800,55 820,20 840,30 900,30 1000,30 1050,30 1080,5 1100,55 1120,20 1140,30 1200,30"
          fill="none"
          stroke="#16C96A"
          strokeWidth="2"
        />
      </svg>
    </div>
  )
}

export default function TelaBoasVindas({ onIniciar }: Props) {
  return (
    <div className="min-h-screen relative overflow-hidden bg-black">
      <BackgroundElements />

      {/* ===== HERO ===== */}
      <section className="relative z-10 flex flex-col items-center justify-center px-6 pt-20 pb-12">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/30 bg-gold/10 mb-10">
          <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
          <span className="text-gold text-sm font-medium tracking-wide">Backstage Grow · Consultório Empresarial</span>
        </div>

        {/* Doctor + Title */}
        <div className="flex flex-col lg:flex-row items-center gap-10 max-w-5xl w-full">
          {/* Doctor illustration */}
          <div className="flex-shrink-0 animate-float">
            <div className="relative">
              {/* Glow behind doctor */}
              <div className="absolute inset-0 rounded-full bg-gold/10 blur-3xl scale-110" />
              <DrBackstageAvatar size={260} />
            </div>
          </div>

          {/* Text */}
          <div className="text-center lg:text-left max-w-xl">
            <h1 className="text-6xl md:text-7xl font-black tracking-tight mb-3">
              <span className="text-white">Dr.</span>{' '}
              <span className="animate-shimmer">Backstage</span>
            </h1>
            <p className="text-xl text-white/50 font-medium mb-4">
              O médico que o seu negócio precisava
            </p>
            <p className="text-white/40 text-base leading-relaxed mb-8">
              Diagnóstico completo em 4 áreas críticas. Receita médica personalizada gerada por IA.
              Tudo em menos de 5 minutos.
            </p>

            {/* Stats */}
            <div className="flex items-center justify-center lg:justify-start gap-8 mb-8">
              {[
                { label: 'Exames', value: '4' },
                { label: 'Perguntas', value: '20' },
                { label: 'Minutos', value: '~5' },
              ].map(({ label, value }) => (
                <div key={label} className="text-center">
                  <div className="text-3xl font-bold text-gold">{value}</div>
                  <div className="text-xs text-white/30 uppercase tracking-widest mt-1">{label}</div>
                </div>
              ))}
            </div>

            <button
              onClick={onIniciar}
              className="group inline-flex items-center gap-3 px-8 py-4 bg-gold text-white font-bold text-lg rounded-2xl hover:bg-gold-light transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-gold/30"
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

            <p className="text-white/20 text-sm mt-4">
              100% gratuito · Resultado na hora · Sem cartão de crédito
            </p>
          </div>
        </div>
      </section>

      {/* ===== O QUE É ===== */}
      <section className="relative z-10 px-6 py-16 max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="h-px flex-1 bg-white/10" />
          <span className="text-white/30 text-xs uppercase tracking-widest">O que é</span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl border border-white/8 bg-white/3">
            <div className="w-10 h-10 rounded-xl bg-gold/15 flex items-center justify-center mb-4">
              <span className="text-xl">🔬</span>
            </div>
            <h3 className="text-white font-bold text-lg mb-2">Um diagnóstico empresarial real</h3>
            <p className="text-white/50 text-sm leading-relaxed">
              Dr. Backstage aplica 20 perguntas clínicas em 4 áreas vitais do seu negócio:
              Branding, KPIs, Social Selling e Crescimento. Cada resposta revela um sintoma.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-white/8 bg-white/3">
            <div className="w-10 h-10 rounded-xl bg-gold/15 flex items-center justify-center mb-4">
              <span className="text-xl">📋</span>
            </div>
            <h3 className="text-white font-bold text-lg mb-2">Uma receita médica personalizada</h3>
            <p className="text-white/50 text-sm leading-relaxed">
              No final da consulta, você recebe uma prescrição com diagnóstico clínico, sintomas
              identificados e doses de ação específicas para o seu negócio.
            </p>
          </div>
        </div>
      </section>

      {/* ===== POR QUE EXISTE ===== */}
      <section className="relative z-10 px-6 py-12 max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="h-px flex-1 bg-white/10" />
          <span className="text-white/30 text-xs uppercase tracking-widest">Por que existe</span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <div className="p-8 rounded-2xl border border-gold/15 bg-gold/4 mb-6">
          <p className="text-white/70 text-base leading-relaxed mb-4">
            A maioria das empresas do setor de eventos cresce no feeling — sem dados, sem
            posicionamento claro, sem sistema. Cresce até travar.
          </p>
          <p className="text-white/70 text-base leading-relaxed mb-4">
            Quando trava, os donos não sabem <span className="text-white font-medium">onde está o problema</span>.
            Contratam mais vendedores. Fazem mais posts. Baixam o preço. E o negócio continua doente.
          </p>
          <p className="text-white/60 text-base leading-relaxed">
            O Dr. Backstage foi criado para dar a você o mesmo diagnóstico que as empresas parceiras da
            Backstage Grow pagam caro para ter — <span className="text-gold font-medium">de graça, em 5 minutos</span>.
          </p>
        </div>

        {/* 3 reasons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              icon: '🎯',
              title: 'Clareza',
              desc: 'Saber exatamente onde seu negócio está doente — não adivinhar.',
            },
            {
              icon: '💊',
              title: 'Prescrição',
              desc: 'Receber ações concretas, não conselhos genéricos de internet.',
            },
            {
              icon: '🚀',
              title: 'Direção',
              desc: 'Sair da consulta sabendo qual é o primeiro passo da semana.',
            },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="p-5 rounded-xl border border-white/8 bg-white/2 text-center">
              <div className="text-2xl mb-3">{icon}</div>
              <h4 className="text-white font-semibold mb-2">{title}</h4>
              <p className="text-white/40 text-xs leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== COMO FUNCIONA ===== */}
      <section className="relative z-10 px-6 py-12 max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="h-px flex-1 bg-white/10" />
          <span className="text-white/30 text-xs uppercase tracking-widest">Como funciona</span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <div className="flex flex-col sm:flex-row items-start gap-0">
          {[
            { num: '01', icon: '📝', title: 'Preencha a ficha', desc: 'Dados básicos do paciente para personalizar a consulta.' },
            { num: '02', icon: '🔬', title: 'Responda os exames', desc: '20 perguntas em 4 áreas. Cada resposta é um dado clínico real.' },
            { num: '03', icon: '📋', title: 'Receba a receita', desc: 'Dr. Backstage emite sua prescrição personalizada com IA.' },
          ].map(({ num, icon, title, desc }, idx) => (
            <div key={num} className="flex flex-1 items-start gap-0">
              <div className="flex flex-col items-center flex-1">
                <div className="w-14 h-14 rounded-2xl border border-gold/30 bg-gold/8 flex flex-col items-center justify-center mb-3">
                  <span className="text-xl">{icon}</span>
                </div>
                <h4 className="text-white font-semibold text-sm mb-1 text-center">{title}</h4>
                <p className="text-white/35 text-xs text-center leading-relaxed max-w-[160px]">{desc}</p>
              </div>
              {idx < 2 && (
                <div className="flex items-start pt-7 px-2">
                  <div className="w-8 h-px bg-white/15 mt-0" />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="relative z-10 px-6 py-16 text-center">
        <div className="max-w-lg mx-auto">
          <div className="p-8 rounded-3xl border border-gold/20 bg-gold/4">
            <div className="text-4xl mb-4">🩺</div>
            <h2 className="text-2xl font-bold text-white mb-3">
              Pronto para a consulta?
            </h2>
            <p className="text-white/40 text-sm mb-8 leading-relaxed">
              Descubra o que está travando seu negócio. Gratuito. Sem enrolação.
              Dr. Backstage está à disposição.
            </p>
            <button
              onClick={onIniciar}
              className="group w-full inline-flex items-center justify-center gap-3 px-8 py-4 bg-gold text-white font-bold text-lg rounded-2xl hover:bg-gold-light transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-gold/30"
            >
              Iniciar minha consulta agora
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
            <p className="text-white/20 text-xs mt-4">
              100% gratuito · Receita gerada por IA · Resultado na hora
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <div className="relative z-10 text-center pb-10">
        <p className="text-white/15 text-xs">
          Dr. Backstage é um produto da Backstage Grow · CRM-EMP 0001
        </p>
      </div>
    </div>
  )
}
