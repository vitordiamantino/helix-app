import ListaPacientes from './PortalMedico/ListaPacientes';
import alertas from '../mocks/alertas.json';

const MEDICO = { nome: 'Dr. Carlos Almeida', crm: '85442', uf: 'SP', especialidade: 'Cardiologia', local: 'Consultório' };
const PACIENTES = [
  { id: '1', nome: 'Ana C. Ferreira', hlxId: 'HLX-00441', medicamentoPrincipal: 'Varfarina 5mg', statusHelix: 'alerta' },
  { id: '2', nome: 'João M. Santos', hlxId: 'HLX-00197', medicamentoPrincipal: 'Clopidogrel 75mg', statusHelix: 'alerta' },
  { id: '3', nome: 'Maria P. Lima', hlxId: 'HLX-00802', medicamentoPrincipal: 'Metformina 500mg', statusHelix: 'ok' },
  { id: '4', nome: 'Carlos R. Silva', hlxId: 'HLX-00568', medicamentoPrincipal: 'Sinvastatina 40mg', statusHelix: 'ok' },
];

// Portal do médico: lista do dia (RF07) e o alerta de prescrição do primeiro paciente.
export default function Medico() {
  const a = alertas[0];
  return (
    <>
      <section className="card">
        <ListaPacientes medico={MEDICO} data="Quarta, 20/05" pacientes={PACIENTES} />
      </section>

      <section className="card alerta">
        <p className="sobretitulo">Alerta de prescrição · {a.alerta_id}</p>
        <h2>{a.medicamento_prescrito.nome} {a.medicamento_prescrito.dose} para {a.paciente.nome}</h2>
        <p>
          <strong>{a.gene_impactado.gene} {a.gene_impactado.variante}.</strong> {a.risco.descricao}
        </p>
        <h3>Alternativas</h3>
        <ul className="lista">
          {a.alternativas.map(alt => (
            <li key={alt.nome}><div><strong>{alt.nome}</strong><span className="suave">{alt.motivo}</span></div></li>
          ))}
        </ul>
        <dl className="resumo">
          <div><dt>CPIC</dt><dd>{a.confianca.cpic}%</dd></div>
          <div><dt>PharmGKB</dt><dd>{a.confianca.pharmgkb}%</dd></div>
          <div><dt>Bula FDA</dt><dd>{a.confianca.fda_label}%</dd></div>
        </dl>
      </section>
    </>
  );
}
