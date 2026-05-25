import React from 'react';

const PASSOS = ['Identidade', 'Plano', 'Saúde', 'Genoma'];

// Barra de progresso do wizard de cadastro em 4 passos
// Evidência de RF02 — Cadastro de Beneficiário
export function StepProgress({ passoAtual }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 24 }}>
      {PASSOS.map((label, index) => {
        const numero = index + 1;
        const concluido = numero < passoAtual;
        const ativo = numero === passoAtual;

        return (
          <React.Fragment key={label}>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 4,
              }}
              accessibilityLabel={`Passo ${numero}: ${label}${concluido ? ', concluído' : ativo ? ', atual' : ', pendente'}`}
            >
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  backgroundColor: concluido || ativo ? '#1B5E4B' : '#E2E8F0',
                  color: concluido || ativo ? '#fff' : '#94A3B8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 13,
                  fontWeight: '700',
                }}
              >
                {concluido ? '✓' : numero}
              </div>
              <span style={{ fontSize: 10, color: ativo ? '#1B5E4B' : '#94A3B8', fontWeight: ativo ? '600' : '400' }}>
                {label.toUpperCase()}
              </span>
            </div>

            {index < PASSOS.length - 1 && (
              <div
                style={{
                  flex: 1,
                  height: 2,
                  backgroundColor: concluido ? '#1B5E4B' : '#E2E8F0',
                  marginBottom: 18,
                }}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
