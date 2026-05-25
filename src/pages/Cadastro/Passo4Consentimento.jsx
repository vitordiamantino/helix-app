import React, { useState } from 'react';

const VERSAO_TERMO = '1.0-2026-06-01';

// Passo 4 do wizard de cadastro — Consentimento Genômico LGPD Art. 11
// RF09 — Consentimento Genômico
export default function Passo4Consentimento({ onConfirmar, onVoltar }) {
  const [consentimentos, setConsentimentos] = useState({
    coleta_armazenamento: false,     // obrigatório
    integracao_prontuario: false,    // obrigatório
    pesquisa_cientifica: false,      // opcional
    programa_familiar: false,        // opcional
  });

  const podeAtivar =
    consentimentos.coleta_armazenamento && consentimentos.integracao_prontuario;

  function toggleConsentimento(tipo) {
    setConsentimentos(prev => ({ ...prev, [tipo]: !prev[tipo] }));
  }

  function handleConfirmar() {
    onConfirmar({
      consentimentos,
      versao_termo: VERSAO_TERMO,
      registrado_em: new Date().toISOString(),
    });
  }

  return (
    <div className="passo-container">
      <div className="lgpd-badge">LGPD Art. 11 — Dado genético sensível</div>

      <h2>Consentimento genômico</h2>
      <p>Leia e aceite os termos antes de prosseguir</p>

      <fieldset>
        <legend className="sr-only">Termos de consentimento</legend>

        <ConsentimentoItem
          id="coleta_armazenamento"
          obrigatorio
          checked={consentimentos.coleta_armazenamento}
          onChange={() => toggleConsentimento('coleta_armazenamento')}
          label="Coleta e armazenamento genômico"
          descricao="Autorizo a Unimed a sequenciar, armazenar e processar meu material genético conforme LGPD Art. 11."
        />

        <ConsentimentoItem
          id="integracao_prontuario"
          obrigatorio
          checked={consentimentos.integracao_prontuario}
          onChange={() => toggleConsentimento('integracao_prontuario')}
          label="Integração ao prontuário médico"
          descricao="Meu perfil Helix pode ser acessado por médicos cooperados da rede Unimed durante consultas."
        />

        <ConsentimentoItem
          id="pesquisa_cientifica"
          checked={consentimentos.pesquisa_cientifica}
          onChange={() => toggleConsentimento('pesquisa_cientifica')}
          label="Pesquisa científica (opcional)"
          descricao="Dados anonimizados podem ser usados em estudos farmacogenômicos aprovados pelo CEP."
        />

        <ConsentimentoItem
          id="programa_familiar"
          checked={consentimentos.programa_familiar}
          onChange={() => toggleConsentimento('programa_familiar')}
          label="Programa Genoma Familiar (opcional)"
          descricao="Permitir convite de dependentes para o programa de genoma familiar."
        />
      </fieldset>

      <p style={{ fontSize: 12, color: '#475569' }}>
        Você pode revogar estes consentimentos a qualquer momento em{' '}
        <strong>Configurações &gt; Privacidade Genômica</strong>
      </p>

      <button type="button" className="link-btn" style={{ fontSize: 12 }}>
        Ver termos completos
      </button>

      <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
        <button type="button" onClick={onVoltar} className="btn-outline">Voltar</button>
        <button
          type="button"
          onClick={handleConfirmar}
          disabled={!podeAtivar}
          className="btn-primary"
        >
          Ativar perfil Helix
        </button>
      </div>
    </div>
  );
}

function ConsentimentoItem({ id, obrigatorio, checked, onChange, label, descricao }) {
  return (
    <label htmlFor={id} style={{ display: 'flex', gap: 12, marginBottom: 16, cursor: 'pointer' }}>
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        style={{ width: 20, height: 20, marginTop: 2 }}
        aria-required={obrigatorio}
      />
      <div>
        <span style={{ fontWeight: '600', fontSize: 14 }}>
          {label}
          {obrigatorio && <span style={{ color: '#DC2626' }}> *</span>}
        </span>
        <p style={{ fontSize: 13, color: '#475569', marginTop: 2 }}>{descricao}</p>
      </div>
    </label>
  );
}
