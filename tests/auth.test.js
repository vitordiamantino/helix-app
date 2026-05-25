// Testes do fluxo de autenticação — RF01
const { render, screen, fireEvent, waitFor } = require('@testing-library/react');
const Login = require('../src/pages/Auth/Login').default;

describe('RF01 — Autenticação de Usuário', () => {
  describe('Tela de Login', () => {
    test('exibe campos de CPF/e-mail e senha', () => {
      render(<Login onLogin={jest.fn()} onEsqueceuSenha={jest.fn()} onCriarConta={jest.fn()} />);
      expect(screen.getByLabelText(/cpf ou e-mail/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/senha/i)).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /entrar/i })).toBeInTheDocument();
    });

    test('exibe opções de login social (Google e Carteira Unimed)', () => {
      render(<Login onLogin={jest.fn()} onEsqueceuSenha={jest.fn()} onCriarConta={jest.fn()} />);
      expect(screen.getByRole('button', { name: /google/i })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /carteira unimed/i })).toBeInTheDocument();
    });

    test('chama onLogin com identificador e senha ao submeter', async () => {
      const onLogin = jest.fn().mockResolvedValue(undefined);
      render(<Login onLogin={onLogin} onEsqueceuSenha={jest.fn()} onCriarConta={jest.fn()} />);

      fireEvent.change(screen.getByLabelText(/cpf ou e-mail/i), {
        target: { value: 'ana.carolina@email.com' },
      });
      fireEvent.change(screen.getByLabelText(/senha/i), {
        target: { value: 'Senha@12345' },
      });
      fireEvent.click(screen.getByRole('button', { name: /entrar/i }));

      await waitFor(() => {
        expect(onLogin).toHaveBeenCalledWith({
          identificador: 'ana.carolina@email.com',
          senha: 'Senha@12345',
        });
      });
    });

    test('exibe mensagem de erro quando login falha', async () => {
      const onLogin = jest.fn().mockRejectedValue(new Error('Credenciais inválidas'));
      render(<Login onLogin={onLogin} onEsqueceuSenha={jest.fn()} onCriarConta={jest.fn()} />);

      fireEvent.change(screen.getByLabelText(/cpf ou e-mail/i), { target: { value: 'usuario@email.com' } });
      fireEvent.change(screen.getByLabelText(/senha/i), { target: { value: 'senhaerrada' } });
      fireEvent.click(screen.getByRole('button', { name: /entrar/i }));

      await waitFor(() => {
        expect(screen.getByRole('alert')).toHaveTextContent(/cpf\/e-mail ou senha incorretos/i);
      });
    });

    test('chama onEsqueceuSenha ao clicar no link', () => {
      const onEsqueceuSenha = jest.fn();
      render(<Login onLogin={jest.fn()} onEsqueceuSenha={onEsqueceuSenha} onCriarConta={jest.fn()} />);
      fireEvent.click(screen.getByText(/esqueci minha senha/i));
      expect(onEsqueceuSenha).toHaveBeenCalled();
    });
  });
});
