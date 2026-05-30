import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? ''

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null

export interface LeadRecord {
  nome: string
  whatsapp: string
  email: string
  setor: string
  faturamento: string
  sintomas: string
  respostas: Record<string, number>
  score_b: number
  score_k: number
  score_s: number
  score_g: number
  score_total: number
  nivel_b: string
  nivel_k: string
  nivel_s: string
  nivel_g: string
  perfil_geral: string
  plano_acao: string
}

export async function salvarLead(data: LeadRecord): Promise<void> {
  if (!supabase) {
    console.warn('[Supabase] Client not configured — skipping lead save.')
    return
  }
  const { error } = await supabase.from('diagnostico_leads').insert([data])
  if (error) {
    console.error('[Supabase] Erro ao salvar lead:', error.message)
  }
}
