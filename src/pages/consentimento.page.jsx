import { useState } from 'react';
import Link from 'next/link';
import { StepProgress } from '../components/StepProgress';
import Passo4Consentimento from './Cadastro/Passo4Consentimento';

// Passo 4 do cadastro (RF09). Na demo o registro fica só na tela: nada é enviado.
export default function Consentimento() {
  const [registro, setRegistro] = useState(null);

  if (registro) {
    const aceitos = Object.entries(registro.consentimentos).filter(([, v]) => v).map(([k]) => k.replace(/_/g, ' '));
    return (
      <section className="card" aria-live="polite">
        <h1>Perfil ativado (demonstração)</h1>
        <p>Em produção este registro iria para a trilha de auditoria. Aqui ele não sai do seu navegador.</p>
        <ul className="lista">
          {aceitos.map(c => <li key={c}><div><strong>{c}</strong></div><span className="selo ok">Concedido</span></li>)}
        </ul>
        <p className="suave">Termo versão {registro.versao_termo}</p>
        <div className="acoes">
          <button type="button" className="btn-outline" onClick={() => setRegistro(null)}>Refazer</button>
          <Link href="/paciente" className="btn-primary">Ver o perfil do paciente</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="card">
      <StepProgress passoAtual={4} />
      <Passo4Consentimento onConfirmar={setRegistro} onVoltar={() => history.back()} />
    </section>
  );
}
