export type Tela =
  | 'welcome'
  | 'dados'
  | 'fase-b'
  | 'fase-k'
  | 'fase-s'
  | 'fase-g'
  | 'loading'
  | 'resultado'

export type Fase = 'B' | 'K' | 'S' | 'G'

export type Nivel = 1 | 2 | 3

export interface Opcao {
  texto: string
  nivel: Nivel
  emoji: string
}

export interface Pergunta {
  id: string
  texto: string
  opcoes: Opcao[]
}

export interface DadosUsuario {
  nome: string
  whatsapp: string
  email: string
  setor: string
  faturamento: string
  sintomas: string
}

export type Respostas = Record<string, Nivel>

export interface ScoreFase {
  score: number
  nivel: 'Estruturação' | 'Desenvolvimento' | 'Escala'
  descricao: string
}

export interface ResultadoDiagnostico {
  scores: Record<Fase, ScoreFase>
  scoreTotal: number
  perfilGeral: string
  descricaoPerfil: string
  respostas: Respostas
}
