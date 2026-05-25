// Testes do portal médico — lista de pacientes — RF07
const { render, screen, fireEvent } = require('@testing-library/react');
const ListaPacientes = require('../src/pages/PortalMedico/ListaPacientes').default;

const medicoMock = {
  nome: 'Dr. Carlos Almeida',
  crm: '85442',
  uf: 'SP',
  especialidade: 'Cardiologia',
  local: 'Consultório',
};

const pacientesMock = [
  { id: '1', nome: 'Ana C. Ferreira', hlxId: 'HLX-00441', medicamentoPrincipal: 'Varfarina 5mg', statusHelix: 'alerta' },
  { id: '2', nome: 'João M. Santos', hlxId: 'HLX-00197', medicamentoPrincipal: 'Clopidogrel 75mg', statusHelix: 'alerta' },
  { id: '3', nome: 'Maria P. Lima', hlxId: 'HLX-00802', medicamentoPrincipal: 'Metformina 500mg', statusHelix: 'ok' },
  { id: '4', nome: 'Carlos R. Silva', hlxId: 'HLX-00568', medicamentoPrincipal: 'Sinvastatina 40mg', statusHelix: 'ok' },
];

describe('RF07 — Portal Médico: Lista de Pacientes do Dia', () => {
  test('exibe todos os pacientes por padrão', () => {
    render(<ListaPacientes medico={medicoMock} data="Quarta, 20/05" pacientes={pacientesMock} />);
    expect(screen.getAllByRole('row')).toHaveLength(pacientesMock.length + 1); // +1 para o header
  });

  test('filtra somente pacientes com alerta ao clicar em "Alertas"', () => {
    render(<ListaPacientes medico={medicoMock} data="Quarta, 20/05" pacientes={pacientesMock} />);
    fireEvent.click(screen.getByRole('button', { name: /alertas 2/i }));
    expect(screen.getByText('Ana C. Ferreira')).toBeInTheDocument();
    expect(screen.queryByText('Maria P. Lima')).not.toBeInTheDocument();
  });

  test('filtra somente pacientes OK ao clicar em "OK"', () => {
    render(<ListaPacientes medico={medicoMock} data="Quarta, 20/05" pacientes={pacientesMock} />);
    fireEvent.click(screen.getByRole('button', { name: /ok 2/i }));
    expect(screen.getByText('Maria P. Lima')).toBeInTheDocument();
    expect(screen.queryByText('Ana C. Ferreira')).not.toBeInTheDocument();
  });

  test('exibe identificação do médico no cabeçalho', () => {
    render(<ListaPacientes medico={medicoMock} data="Quarta, 20/05" pacientes={pacientesMock} />);
    expect(screen.getByText(/dr. carlos almeida/i)).toBeInTheDocument();
    expect(screen.getByText(/cardiologia/i)).toBeInTheDocument();
  });

  test('botão "Ver pacientes com alerta" aparece quando há alertas', () => {
    render(<ListaPacientes medico={medicoMock} data="Quarta, 20/05" pacientes={pacientesMock} />);
    expect(screen.getByRole('button', { name: /ver pacientes com alerta/i })).toBeInTheDocument();
  });
});
