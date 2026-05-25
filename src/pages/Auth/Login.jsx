import React, { useState } from 'react';

// Tela de login — RF01: Autenticação de Usuário
// Referência visual: PDF de Protótipos — Tela Splash, Login e Recuperação de Senha
export default function Login({ onLogin, onEsqueceuSenha, onCriarConta }) {
  const [identificador, setIdentificador] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();
    setErro('');
    setCarregando(true);

    try {
      await onLogin({ identificador, senha });
    } catch {
      setErro('CPF/e-mail ou senha incorretos. Tente novamente.');
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="login-container">
      <div className="login-header">
        <h1>Helix.</h1>
        <p>O cuidado começa no DNA</p>
      </div>

      <form onSubmit={handleLogin}>
        <h2>Bem-vindo de volta</h2>
        <p>Acesse seu perfil genômico Unimed</p>

        <label htmlFor="identificador">CPF ou E-mail</label>
        <input
          id="identificador"
          type="text"
          placeholder="ana.carolina@email.com"
          value={identificador}
          onChange={e => setIdentificador(e.target.value)}
          required
          autoComplete="username"
        />

        <label htmlFor="senha">Senha</label>
        <input
          id="senha"
          type="password"
          placeholder="••••••••••"
          value={senha}
          onChange={e => setSenha(e.target.value)}
          required
          autoComplete="current-password"
        />

        <button type="button" onClick={onEsqueceuSenha} className="link-btn">
          Esqueci minha senha
        </button>

        {erro && <p role="alert" className="erro">{erro}</p>}

        <button type="submit" disabled={carregando} className="btn-primary">
          {carregando ? 'Entrando...' : 'Entrar'}
        </button>

        <div className="login-social">
          <p>ou acesse com</p>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="btn-social">Google</button>
            <button type="button" className="btn-social">Carteira Unimed</button>
          </div>
        </div>

        <p>
          Ainda não tem conta?{' '}
          <button type="button" onClick={onCriarConta} className="link-btn">
            Criar conta
          </button>
        </p>

        <p className="rodape-legal">UNIMED NACIONAL · LGPD ART. 11</p>
      </form>
    </div>
  );
}
