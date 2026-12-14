import { GeneTag } from '../components/GeneTag';
import perfil from '../mocks/genomic-data.json';
import compat from '../mocks/compatibilidade.json';

const FENOTIPO = {
  metabolizador_lento: 'Metabolizador lento',
  metabolizador_rapido: 'Metabolizador rápido',
  metabolizador_normal: 'Metabolizador normal',
  risco_hipersensibilidade: 'Risco de hipersensibilidade',
  transporte_reduzido: 'Transporte reduzido',
};
const STATUS = {
  compativel: { label: 'Compatível', classe: 'ok' },
  monitorar: { label: 'Monitorar', classe: 'atencao' },
  evitar: { label: 'Evitar', classe: 'perigo' },
};

function Medicamentos({ titulo, itens }) {
  return (
    <section className="card">
      <h2>{titulo}</h2>
      <ul className="lista">
        {itens.map(m => {
          const s = STATUS[m.status] ?? STATUS.compativel;
          return (
            <li key={m.nome}>
              <div>
                <strong>{m.nome}</strong>
                <span className="suave">{m.posologia}{m.medico ? ` · ${m.medico}` : ''}</span>
                {m.observacao && <p className="obs">{m.observacao}</p>}
              </div>
              <span className={`selo ${s.classe}`}>{s.label}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

// App do paciente: perfil genômico (RF03) e compatibilidade de medicamentos.
export default function Paciente() {
  return (
    <>
      <header className="cabecalho">
        <p className="sobretitulo">App do paciente · {perfil.paciente_id}</p>
        <h1>{perfil.nome}</h1>
        <dl className="resumo">
          <div><dt>Genes mapeados</dt><dd>{perfil.genes_mapeados}</dd></div>
          <div><dt>Variantes ativas</dt><dd>{perfil.variantes_ativas}</dd></div>
          <div><dt>Painel</dt><dd>{perfil.versao_painel}</dd></div>
        </dl>
      </header>

      <section className="card">
        <h2>Perfil genômico</h2>
        <ul className="lista">
          {perfil.genes.map(g => (
            <li key={g.gene}>
              <div>
                <GeneTag gene={`${g.gene} ${g.variante}`} alerta={g.alerta} />
                <span className="suave">{FENOTIPO[g.fenotipo] ?? g.fenotipo}</span>
                <p className="obs">{g.descricao}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <Medicamentos titulo="Uso contínuo" itens={compat.medicamentos.uso_continuo} />
      <Medicamentos titulo="Uso eventual" itens={compat.medicamentos.uso_eventual} />
    </>
  );
}
