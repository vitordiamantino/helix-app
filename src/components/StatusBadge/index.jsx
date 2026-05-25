import React from 'react';

const estilos = {
  alerta: {
    backgroundColor: '#FEF3C7',
    color: '#B45309',
    border: '1px solid #FDE68A',
    label: '⚠ Alerta',
  },
  ok: {
    backgroundColor: '#DCFCE7',
    color: '#166534',
    border: '1px solid #BBF7D0',
    label: '✓ OK',
  },
};

// Badge de status para listagem de pacientes no portal médico
// Evidência de RF07 — Portal Médico: Lista de Pacientes
export function StatusBadge({ status }) {
  const estilo = estilos[status] ?? estilos.ok;

  return (
    <span
      style={{
        padding: '4px 10px',
        borderRadius: 9999,
        fontSize: 12,
        fontWeight: '600',
        ...estilo,
      }}
      accessibilityLabel={`Status Helix: ${estilo.label}`}
      role="status"
    >
      {estilo.label}
    </span>
  );
}
