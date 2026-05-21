import type { Pergunta, Fase } from '@/types'

export const PERGUNTAS: Record<Fase, Pergunta[]> = {
  B: [
    {
      id: 'B01',
      texto:
        'Se eu perguntar para 3 dos seus clientes o que você faz e para quem, as respostas seriam parecidas?',
      opcoes: [
        { emoji: '🔴', texto: 'Cada um diria uma coisa diferente', nivel: 1 },
        { emoji: '🟡', texto: 'Parecidas, mas não idênticas', nivel: 2 },
        { emoji: '🟢', texto: 'Sim, meu posicionamento é claro e consistente', nivel: 3 },
      ],
    },
    {
      id: 'B02',
      texto: 'Qual é a diferença entre contratar você e o concorrente mais próximo?',
      opcoes: [
        { emoji: '🔴', texto: 'Atendimento e qualidade — igual a todo mundo', nivel: 1 },
        { emoji: '🟡', texto: 'Tenho um diferencial, mas não sei comunicar bem', nivel: 2 },
        { emoji: '🟢', texto: 'Diferencial específico, comprovável e percebido pelo cliente', nivel: 3 },
      ],
    },
    {
      id: 'B03',
      texto: 'Com que frequência você perde cliente por preço sendo que sua entrega é melhor?',
      opcoes: [
        { emoji: '🔴', texto: 'Acontece sempre', nivel: 1 },
        { emoji: '🟡', texto: 'Acontece às vezes', nivel: 2 },
        { emoji: '🟢', texto: 'Raramente — o cliente paga pelo valor', nivel: 3 },
      ],
    },
    {
      id: 'B04',
      texto: 'Como está a identidade visual da sua empresa?',
      opcoes: [
        { emoji: '🔴', texto: 'Sem padrão — cada material tem um visual diferente', nivel: 1 },
        { emoji: '🟡', texto: 'Existe uma identidade, mas sem consistência', nivel: 2 },
        { emoji: '🟢', texto: 'Guia de marca definido e aplicado em todos os pontos de contato', nivel: 3 },
      ],
    },
    {
      id: 'B05',
      texto: 'Como você forma o preço dos seus serviços?',
      opcoes: [
        { emoji: '🔴', texto: 'Por feeling ou comparando com o mercado', nivel: 1 },
        { emoji: '🟡', texto: 'Tenho um critério, mas não é totalmente estruturado', nivel: 2 },
        { emoji: '🟢', texto: 'Custo + margem desejada com critério claro', nivel: 3 },
      ],
    },
  ],

  K: [
    {
      id: 'K01',
      texto: 'Você sabe qual foi a margem líquida do seu negócio no último mês?',
      opcoes: [
        { emoji: '🔴', texto: 'Não sei ou confundo com faturamento', nivel: 1 },
        { emoji: '🟡', texto: 'Tenho uma estimativa, mas sem precisão', nivel: 2 },
        { emoji: '🟢', texto: 'Sei o número e de onde veio', nivel: 3 },
      ],
    },
    {
      id: 'K02',
      texto: 'Você sabe qual projeto te deu mais margem no último trimestre?',
      opcoes: [
        { emoji: '🔴', texto: 'Não tenho esse controle por projeto', nivel: 1 },
        { emoji: '🟡', texto: 'Tenho uma ideia geral, mas sem dados precisos', nivel: 2 },
        { emoji: '🟢', texto: 'Sim, consigo identificar e entendo o porquê', nivel: 3 },
      ],
    },
    {
      id: 'K03',
      texto: 'Você sabe seu ponto de equilíbrio mensal?',
      opcoes: [
        { emoji: '🔴', texto: 'Não sei ou tenho estimativa vaga', nivel: 1 },
        { emoji: '🟡', texto: 'Sei aproximadamente', nivel: 2 },
        { emoji: '🟢', texto: 'Sei o número exato e uso para precificar', nivel: 3 },
      ],
    },
    {
      id: 'K04',
      texto: 'Você acompanha sua taxa de conversão de propostas?',
      opcoes: [
        { emoji: '🔴', texto: 'Não acompanho', nivel: 1 },
        { emoji: '🟡', texto: 'Acompanho informalmente, sem registro', nivel: 2 },
        { emoji: '🟢', texto: 'Registro e monitoro ativamente', nivel: 3 },
      ],
    },
    {
      id: 'K05',
      texto: 'Você tem rotina de análise dos seus números?',
      opcoes: [
        { emoji: '🔴', texto: 'Só olho quando há problema', nivel: 1 },
        { emoji: '🟡', texto: 'Olho às vezes, sem rotina definida', nivel: 2 },
        { emoji: '🟢', texto: 'Revisão semanal ou quinzenal estruturada', nivel: 3 },
      ],
    },
  ],

  S: [
    {
      id: 'S01',
      texto:
        'Se um cliente potencial te pesquisar agora no Instagram ou Google, o que ele encontra?',
      opcoes: [
        { emoji: '🔴', texto: 'Não sei ou o perfil está desatualizado', nivel: 1 },
        { emoji: '🟡', texto: 'Tem presença, mas não reflete meu posicionamento', nivel: 2 },
        { emoji: '🟢', texto: 'Presença atualizada e alinhada com minha proposta de valor', nivel: 3 },
      ],
    },
    {
      id: 'S02',
      texto: 'Seu conteúdo fala mais sobre você ou sobre os problemas do seu cliente?',
      opcoes: [
        { emoji: '🔴', texto: 'Sobre meus serviços e bastidores', nivel: 1 },
        { emoji: '🟡', texto: 'Misto', nivel: 2 },
        { emoji: '🟢', texto: 'Majoritariamente sobre resultados e dores do público', nivel: 3 },
      ],
    },
    {
      id: 'S03',
      texto: 'Nos últimos 3 meses, quantos leads vieram de canal digital?',
      opcoes: [
        { emoji: '🔴', texto: 'Não sei rastrear ou o digital não me traz clientes', nivel: 1 },
        { emoji: '🟡', texto: 'Trouxe alguns, mas sem rastreamento preciso', nivel: 2 },
        { emoji: '🟢', texto: 'Sei o número e canal de origem de cada lead', nivel: 3 },
      ],
    },
    {
      id: 'S04',
      texto:
        'Você tem oferta de entrada digital para capturar leads antes de estarem prontos para comprar?',
      opcoes: [
        { emoji: '🔴', texto: 'Não — todo contato vai direto para proposta', nivel: 1 },
        { emoji: '🟡', texto: 'Tenho algo, mas não está estruturado', nivel: 2 },
        { emoji: '🟢', texto: 'Lead magnet ou oferta de entrada funcionando', nivel: 3 },
      ],
    },
    {
      id: 'S05',
      texto: 'Como você nutre os leads que ainda não estão prontos para comprar?',
      opcoes: [
        { emoji: '🔴', texto: 'Se não responder em 2 dias, desisto', nivel: 1 },
        { emoji: '🟡', texto: 'Faço follow-ups, mas sem sequência definida', nivel: 2 },
        { emoji: '🟢', texto: 'Sequência de nutrição estruturada', nivel: 3 },
      ],
    },
  ],

  G: [
    {
      id: 'G01',
      texto:
        'Se você tirar férias 2 semanas sem celular, o que acontece com o negócio?',
      opcoes: [
        { emoji: '🔴', texto: 'Para ou perderia clientes', nivel: 1 },
        { emoji: '🟡', texto: 'Funcionaria com dificuldade', nivel: 2 },
        { emoji: '🟢', texto: 'Funcionaria normalmente', nivel: 3 },
      ],
    },
    {
      id: 'G02',
      texto: 'Os processos do seu negócio estão documentados?',
      opcoes: [
        { emoji: '🔴', texto: 'Está tudo na cabeça das pessoas', nivel: 1 },
        { emoji: '🟡', texto: 'Alguns processos documentados', nivel: 2 },
        { emoji: '🟢', texto: 'SOPs e checklists para os processos críticos', nivel: 3 },
      ],
    },
    {
      id: 'G03',
      texto: 'Quando algo dá errado, vocês corrigem o processo ou só resolvem o problema?',
      opcoes: [
        { emoji: '🔴', texto: 'Resolvemos e seguimos em frente', nivel: 1 },
        { emoji: '🟡', texto: 'Às vezes discutimos, mas raramente formalizamos', nivel: 2 },
        { emoji: '🟢', texto: 'Temos retrospectiva e registro de lições aprendidas', nivel: 3 },
      ],
    },
    {
      id: 'G04',
      texto: 'Seu time sabe as prioridades do negócio para os próximos 3 meses?',
      opcoes: [
        { emoji: '🔴', texto: 'Cada um diria uma coisa diferente', nivel: 1 },
        { emoji: '🟡', texto: 'Sabem em linhas gerais, mas sem clareza', nivel: 2 },
        { emoji: '🟢', texto: 'Metas claras comunicadas e revisadas com frequência', nivel: 3 },
      ],
    },
    {
      id: 'G05',
      texto: 'Você tem rituais recorrentes de gestão?',
      opcoes: [
        { emoji: '🔴', texto: 'Reunião só quando há problema', nivel: 1 },
        { emoji: '🟡', texto: 'Faço às vezes, sem regularidade', nivel: 2 },
        { emoji: '🟢', texto: 'Weekly de resultados e monthly de estratégia estruturados', nivel: 3 },
      ],
    },
  ],
}

export const FASES_ORDEM: Fase[] = ['B', 'K', 'S', 'G']

export const FASE_INFO: Record<Fase, { nome: string; subtitulo: string; cor: string; tela: string }> = {
  B: {
    nome: 'B — Branding',
    subtitulo: 'Posicionamento, identidade e proposta de valor',
    cor: '#8B5CF6',
    tela: 'fase-b',
  },
  K: {
    nome: 'K — KPIs',
    subtitulo: 'Indicadores financeiros e métricas de desempenho',
    cor: '#3B82F6',
    tela: 'fase-k',
  },
  S: {
    nome: 'S — Social Selling',
    subtitulo: 'Presença digital, geração e nutrição de leads',
    cor: '#06B6D4',
    tela: 'fase-s',
  },
  G: {
    nome: 'Grow — Monitoramento',
    subtitulo: 'Processos, gestão e escalabilidade',
    cor: '#10B981',
    tela: 'fase-g',
  },
}

export const SETORES = [
  'Espaço de eventos',
  'Produtora / Agência de eventos',
  'Fornecedor (buffet, decor, AV, iluminação, cenografia)',
  'Tecnologia para eventos',
  'Entretenimento (shows, teatro, apresentações)',
  'Feiras e convenções',
  'Outro',
]

export const FATURAMENTOS = [
  'Até R$20 mil',
  'R$20 mil a R$50 mil',
  'R$50 mil a R$100 mil',
  'R$100 mil a R$300 mil',
  'R$300 mil a R$500 mil',
  'Acima de R$500 mil',
]
