const { Pool } = require('pg');

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// Registra acesso a dados genômicos conforme exigência LGPD Art. 37 e arquitetura-seguranca.md
async function registrarAcessoGenomic(req, pacienteId, motivo = null) {
  const { userId, userRole } = req.user;

  await pool.query(
    `INSERT INTO audit_log_genomico
      (usuario_id, papel_usuario, paciente_id, endpoint, ip_origem, motivo, criado_em)
     VALUES ($1, $2, $3, $4, $5, $6, NOW())`,
    [userId, userRole, pacienteId, req.originalUrl, req.ip, motivo]
  );
}

// Middleware Express: bloqueia acesso de médico a paciente fora da sua agenda
function verificarVinculoPacienteMedico(req, res, next) {
  const { userRole, userId } = req.user;
  const { pacienteId } = req.params;

  if (userRole === 'ADMIN_HELIX') {
    return next();
  }

  if (userRole === 'MEDICO_COOPERADO') {
    const pacienteNaAgenda = req.agenda?.some(p => p.id === pacienteId);

    if (!pacienteNaAgenda) {
      return res.status(403).json({
        erro: 'Acesso negado: paciente não está na sua agenda do dia.',
        codigo: 'ACESSO_FORA_DA_AGENDA',
      });
    }
  }

  next();
}

module.exports = { registrarAcessoGenomic, verificarVinculoPacienteMedico };
