-- BKS Grow Diagnóstico — Migration
-- Execute no Supabase SQL Editor

CREATE TABLE IF NOT EXISTS diagnostico_leads (
  id          UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at  TIMESTAMPTZ DEFAULT NOW(),

  -- Dados do usuário
  nome        TEXT        NOT NULL,
  whatsapp    TEXT        NOT NULL,
  email       TEXT        NOT NULL,
  setor       TEXT        NOT NULL,
  faturamento TEXT        NOT NULL,
  sintomas    TEXT        NOT NULL DEFAULT '',

  -- Respostas brutas (JSON)
  respostas   JSONB       NOT NULL DEFAULT '{}',

  -- Scores por fase
  score_b     SMALLINT    NOT NULL CHECK (score_b BETWEEN 5 AND 15),
  score_k     SMALLINT    NOT NULL CHECK (score_k BETWEEN 5 AND 15),
  score_s     SMALLINT    NOT NULL CHECK (score_s BETWEEN 5 AND 15),
  score_g     SMALLINT    NOT NULL CHECK (score_g BETWEEN 5 AND 15),
  score_total SMALLINT    NOT NULL CHECK (score_total BETWEEN 20 AND 60),

  -- Níveis por fase
  nivel_b     TEXT        NOT NULL,
  nivel_k     TEXT        NOT NULL,
  nivel_s     TEXT        NOT NULL,
  nivel_g     TEXT        NOT NULL,

  -- Perfil geral
  perfil_geral TEXT       NOT NULL,

  -- Plano gerado pela IA
  plano_acao  TEXT        NOT NULL
);

-- Índice para busca por email
CREATE INDEX IF NOT EXISTS idx_diagnostico_leads_email ON diagnostico_leads (email);

-- Índice para busca por data
CREATE INDEX IF NOT EXISTS idx_diagnostico_leads_created ON diagnostico_leads (created_at DESC);

-- Row Level Security: permite apenas inserção pública (sem leitura pública)
ALTER TABLE diagnostico_leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "insert_public" ON diagnostico_leads
  FOR INSERT TO anon
  WITH CHECK (true);

-- Leitura apenas autenticada (para o painel da Backstage Grow)
CREATE POLICY "read_authenticated" ON diagnostico_leads
  FOR SELECT TO authenticated
  USING (true);
