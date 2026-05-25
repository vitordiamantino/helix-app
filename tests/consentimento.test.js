// Testes do fluxo de consentimento genômico — RF09 / LGPD Art. 11
const { render, screen, fireEvent } = require('@testing-library/react');
const Passo4Consentimento = require('../src/pages/Cadastro/Passo4Consentimento').default;

describe('RF09 — Consentimento Genômico (LGPD Art. 11)', () => {
  test('botão "Ativar perfil Helix" fica desabilitado sem os consentimentos obrigatórios', () => {
    render(<Passo4Consentimento onConfirmar={jest.fn()} onVoltar={jest.fn()} />);
    expect(screen.getByRole('button', { name: /ativar perfil helix/i })).toBeDisabled();
  });

  test('botão fica habilitado somente após marcar os dois consentimentos obrigatórios', () => {
    render(<Passo4Consentimento onConfirmar={jest.fn()} onVoltar={jest.fn()} />);

    fireEvent.click(screen.getByLabelText(/coleta e armazenamento genômico/i));
    expect(screen.getByRole('button', { name: /ativar perfil helix/i })).toBeDisabled();

    fireEvent.click(screen.getByLabelText(/integração ao prontuário médico/i));
    expect(screen.getByRole('button', { name: /ativar perfil helix/i })).not.toBeDisabled();
  });

  test('consentimentos opcionais podem ser marcados independentemente', () => {
    render(<Passo4Consentimento onConfirmar={jest.fn()} onVoltar={jest.fn()} />);

    const checkPesquisa = screen.getByLabelText(/pesquisa científica/i);
    fireEvent.click(checkPesquisa);
    expect(checkPesquisa).toBeChecked();

    const checkFamiliar = screen.getByLabelText(/programa genoma familiar/i);
    fireEvent.click(checkFamiliar);
    expect(checkFamiliar).toBeChecked();
  });

  test('onConfirmar é chamado com todos os dados de consentimento ao ativar', () => {
    const onConfirmar = jest.fn();
    render(<Passo4Consentimento onConfirmar={onConfirmar} onVoltar={jest.fn()} />);

    fireEvent.click(screen.getByLabelText(/coleta e armazenamento genômico/i));
    fireEvent.click(screen.getByLabelText(/integração ao prontuário médico/i));
    fireEvent.click(screen.getByRole('button', { name: /ativar perfil helix/i }));

    expect(onConfirmar).toHaveBeenCalledWith(
      expect.objectContaining({
        consentimentos: expect.objectContaining({
          coleta_armazenamento: true,
          integracao_prontuario: true,
        }),
        versao_termo: expect.any(String),
        registrado_em: expect.any(String),
      })
    );
  });

  test('exibe referência à LGPD Art. 11 na tela', () => {
    render(<Passo4Consentimento onConfirmar={jest.fn()} onVoltar={jest.fn()} />);
    expect(screen.getByText(/lgpd art. 11/i)).toBeInTheDocument();
  });
});
