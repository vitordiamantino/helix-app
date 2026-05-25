import React from 'react';

// Exibe tag de gene com badge de alerta (⚠) quando há variante de risco
// Evidência de RF03 — Perfil Genômico do Paciente
export function GeneTag({ gene, alerta = false }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4,
        padding: '3px 8px',
        borderRadius: 6,
        backgroundColor: alerta ? '#FEF3C7' : '#F1F5F9',
        color: alerta ? '#B45309' : '#334155',
        fontSize: 12,
        fontWeight: '600',
        border: alerta ? '1px solid #FDE68A' : '1px solid #E2E8F0',
        minHeight: 44, // WCAG 2.1 — área mínima de toque
      }}
      accessibilityLabel={`Gene ${gene}${alerta ? ', atenção: variante de risco ativo' : ''}`}
      role="status"
    >
      {gene}
      {alerta && <span aria-hidden="true"> ⚠</span>}
    </span>
  );
}
