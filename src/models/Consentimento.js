const { Pool } = require('pg');
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// Tipos de consentimento conforme RF09 e politica-privacidade.md
const TIPOS_CONSENTIMENTO = {
  COLETA_ARMAZENAMENTO: 'coleta_armazenamento_genomico',  // obrigatório
  INTEGRACAO_PRONTUARIO: 'integracao_prontuario_medico',  // obrigatório
  PESQUISA_CIENTIFICA: 'pesquisa_cientifica_anonimizada', // opcional
  PROGRAMA_FAMILIAR: 'programa_genoma_familiar',          // opcional
};

async function registrarConsentimento(pacienteId, tipo, concedido, versaoTermo) {
  await pool.query(
    `INSERT INTO consentimentos
      (paciente_id, tipo, concedido, versao_termo, registrado_em)
     VALUES ($1, $2, $3, $4, NOW())`,
    [pacienteId, tipo, concedido, versaoTermo]
  );
}

async function revogarConsentimento(pacienteId, tipo) {
  await pool.query(
    `INSERT INTO consentimentos
      (paciente_id, tipo, concedido, versao_termo, registrado_em)
     VALUES ($1, $2, false, 'revogacao', NOW())`,
    [pacienteId, tipo]
  );
}

async function obterConsentimentosAtivos(pacienteId) {
  const result = await pool.query(
    `SELECT DISTINCT ON (tipo) tipo, concedido, versao_termo, registrado_em
     FROM consentimentos
     WHERE paciente_id = $1
     ORDER BY tipo, registrado_em DESC`,
    [pacienteId]
  );
  return result.rows;
}

async function temConsentimentosObrigatorios(pacienteId) {
  const consentimentos = await obterConsentimentosAtivos(pacienteId);
  const coleta = consentimentos.find(c => c.tipo === TIPOS_CONSENTIMENTO.COLETA_ARMAZENAMENTO);
  const prontuario = consentimentos.find(c => c.tipo === TIPOS_CONSENTIMENTO.INTEGRACAO_PRONTUARIO);
  return coleta?.concedido === true && prontuario?.concedido === true;
}

module.exports = {
  TIPOS_CONSENTIMENTO,
  registrarConsentimento,
  revogarConsentimento,
  obterConsentimentosAtivos,
  temConsentimentosObrigatorios,
};
