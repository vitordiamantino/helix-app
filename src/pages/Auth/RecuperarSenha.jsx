import React, { useState, useEffect } from 'react';

// Fluxo de recuperação de senha com código de 6 dígitos e timer de 5 minutos
// RF01 — Autenticação de Usuário
export default function RecuperarSenha({ emailCadastrado, onCodigoConfirmado, onVoltar }) {
  const [codigo, setCodigo] = useState(['', '', '', '', '', '']);
  const [novaSenha, setNovaSenha] = useState('');
  const [confirmaSenha, setConfirmaSenha] = useState('');
  const [segundosRestantes, setSegundosRestantes] = useState(5 * 60); // 5 minutos
  const [etapa, setEtapa] = useState('codigo'); // 'codigo' | 'nova-senha'
  const [erro, setErro] = useState('');

  useEffect(() => {
    if (segundosRestantes <= 0) return;
    const timer = setInterval(() => setSegundosRestantes(s => s - 1), 1000);
    return () => clearInterval(timer);
  }, [segundosRestantes]);

  const minutos = String(Math.floor(segundosRestantes / 60)).padStart(2, '0');
  const segundos = String(segundosRestantes % 60).padStart(2, '0');
  const timerExpirado = segundosRestantes <= 0;

  function validarSenha(senha) {
    return senha.length >= 10 && /[A-Z]/.test(senha) && /[\d\W]/.test(senha);
  }

  function handleRedefinir(e) {
    e.preventDefault();
    if (novaSenha !== confirmaSenha) {
      setErro('As senhas não coincidem.');
      return;
    }
    if (!validarSenha(novaSenha)) {
      setErro('Senha deve ter mínimo 10 caracteres, uma letra maiúscula e um número ou símbolo.');
      return;
    }
    onCodigoConfirmado({ codigo: codigo.join(''), novaSenha });
  }

  return (
    <div className="recuperar-container">
      <h2>Esqueceu sua senha?</h2>
      <p>Vamos te ajudar a recuperar o acesso</p>

      <div className="info-seguranca">
        Seu perfil genômico é protegido com criptografia de ponta a ponta. A recuperação exige verificação em duas etapas.
      </div>

      {etapa === 'codigo' && (
        <>
          <label>E-mail cadastrado</label>
          <input type="email" value={emailCadastrado} readOnly />

          <button type="button" className="btn-primary" disabled={timerExpirado}>
            Enviar código de verificação
          </button>

          <button type="button" className="link-btn" onClick={onVoltar}>
            Lembrei minha senha
          </button>

          <div className="codigo-inputs" aria-label="Digite o código de 6 dígitos">
            {codigo.map((digito, i) => (
              <input
                key={i}
                type="text"
                maxLength={1}
                value={digito}
                onChange={e => {
                  const novo = [...codigo];
                  novo[i] = e.target.value;
                  setCodigo(novo);
                }}
                style={{ width: 40, height: 48, textAlign: 'center', fontSize: 20 }}
              />
            ))}
          </div>

          <p aria-live="polite">
            Código expira em <strong>{minutos}:{segundos}</strong>
            {timerExpirado && ' — código expirado'}
          </p>

          <div className="outras-opcoes">
            <p>Outras opções</p>
            <button type="button" className="btn-outline">SMS para celular cadastrado</button>
            <button type="button" className="btn-outline">Validar pelo cartão Unimed</button>
          </div>

          <p>SUPORTE: 0800 722 4848</p>

          <button
            type="button"
            className="btn-primary"
            onClick={() => setEtapa('nova-senha')}
            disabled={codigo.join('').length < 6 || timerExpirado}
          >
            Confirmar código
          </button>
        </>
      )}

      {etapa === 'nova-senha' && (
        <form onSubmit={handleRedefinir}>
          <label htmlFor="nova-senha">Nova senha</label>
          <input
            id="nova-senha"
            type="password"
            placeholder="Mínimo 10 caracteres"
            value={novaSenha}
            onChange={e => setNovaSenha(e.target.value)}
            required
          />

          <label htmlFor="confirma-senha">Confirmar nova senha</label>
          <input
            id="confirma-senha"
            type="password"
            placeholder="Repita a senha"
            value={confirmaSenha}
            onChange={e => setConfirmaSenha(e.target.value)}
            required
          />

          <ul style={{ fontSize: 12, color: '#475569' }}>
            <li>Mínimo 10 caracteres</li>
            <li>Letra maiúscula</li>
            <li>Número ou símbolo</li>
          </ul>

          {erro && <p role="alert" className="erro">{erro}</p>}

          <button type="submit" className="btn-primary">Redefinir senha</button>
          <button type="button" className="link-btn">Não recebeu? Reenviar código</button>
        </form>
      )}
    </div>
  );
}
