import React, { useState, useEffect } from 'react';

// Tela de gerenciamento de consentimentos — RF09 e direitos-titular.md
export default function Privacidade({ pacienteId, onRevogar }) {
  const [consentimentos, setConsentimentos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    async function carregar() {
      const res = await fetch(`/api/consentimentos/${pacienteId}`);
      const data = await res.json();
      setConsentimentos(data);
      setCarregando(false);
    }
    carregar();
  }, [pacienteId]);

  async function handleRevogar(tipo) {
    if (!confirm('Deseja revogar este consentimento? Isso pode afetar funcionalidades do Helix.')) return;
    await fetch(`/api/consentimentos/${pacienteId}/${tipo}`, { method: 'DELETE' });
    onRevogar(tipo);
    setConsentimentos(prev =>
      prev.map(c => (c.tipo === tipo ? { ...c, concedido: false } : c))
    );
  }

  const obrigatorios = ['coleta_armazenamento_genomico', 'integracao_prontuario_medico'];

  return (
    <div className="privacidade-container">
      <h2>Privacidade Genômica</h2>
      <p>Gerencie seus consentimentos e exercite seus direitos LGPD.</p>

      {carregando ? (
        <p>Carregando...</p>
      ) : (
        <ul>
          {consentimentos.map(c => (
            <li key={c.tipo} style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <strong>{c.tipo.replace(/_/g, ' ')}</strong>
                  <p style={{ fontSize: 12, color: '#475569' }}>
                    {c.concedido ? `✅ Concedido em ${new Date(c.registrado_em).toLocaleDateString('pt-BR')}` : '❌ Revogado'}
                  </p>
                </div>

                {c.concedido && !obrigatorios.includes(c.tipo) && (
                  <button
                    onClick={() => handleRevogar(c.tipo)}
                    className="btn-outline-danger"
                    style={{ fontSize: 13, minHeight: 44 }}
                    aria-label={`Revogar consentimento: ${c.tipo.replace(/_/g, ' ')}`}
                  >
                    Revogar
                  </button>
                )}

                {c.concedido && obrigatorios.includes(c.tipo) && (
                  <span style={{ fontSize: 12, color: '#94A3B8' }}>Obrigatório</span>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      <div style={{ marginTop: 24, borderTop: '1px solid #E2E8F0', paddingTop: 16 }}>
        <h3>Outros direitos LGPD</h3>
        <button className="btn-outline" style={{ marginBottom: 8, minHeight: 44 }}>Exportar meus dados (portabilidade)</button>
        <button className="btn-outline-danger" style={{ minHeight: 44 }}>Solicitar exclusão da conta</button>
      </div>
    </div>
  );
}
