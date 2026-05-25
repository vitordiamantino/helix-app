const Redis = require('ioredis');

const redis = new Redis({
  host: process.env.REDIS_HOST || 'localhost',
  port: process.env.REDIS_PORT || 6379,
  password: process.env.REDIS_PASSWORD,
  tls: process.env.NODE_ENV === 'production' ? {} : undefined,
});

// TTL de 24h para resultados de cruzamento farmacogenômico por paciente
const GENOMIC_CACHE_TTL = 60 * 60 * 24;

async function getCachedGenomicResult(pacienteId, medicamento) {
  const key = `genomic:${pacienteId}:${medicamento}`;
  const cached = await redis.get(key);
  return cached ? JSON.parse(cached) : null;
}

async function setCachedGenomicResult(pacienteId, medicamento, result) {
  const key = `genomic:${pacienteId}:${medicamento}`;
  await redis.setex(key, GENOMIC_CACHE_TTL, JSON.stringify(result));
}

// Invalida cache do paciente quando perfil genômico é atualizado
async function invalidatePatientCache(pacienteId) {
  const keys = await redis.keys(`genomic:${pacienteId}:*`);
  if (keys.length > 0) {
    await redis.del(...keys);
  }
}

module.exports = { redis, getCachedGenomicResult, setCachedGenomicResult, invalidatePatientCache };
