import Link from 'next/link';

const MODULOS = [
  {
    href: '/paciente',
    titulo: 'App do paciente',
    texto: 'Perfil genômico com os genes mapeados e a compatibilidade de cada medicamento em uso.',
  },
  {
    href: '/medico',
    titulo: 'Portal do médico',
    texto: 'Prescrições do dia cruzadas com o perfil do paciente, com alerta e alternativas.',
  },
  {
    href: '/consentimento',
    titulo: 'Consentimento genômico',
    texto: 'Último passo do cadastro: termos obrigatórios e opcionais, conforme a LGPD, art. 11.',
  },
];

export default function Inicio() {
  return (
    <>
      <section className="hero">
        <p className="sobretitulo">O cuidado começa no DNA</p>
        <h1>O perfil genético do paciente ao lado da prescrição.</h1>
        <p className="lead">
          O Helix cruza os genes que mudam a resposta a um remédio com o que o médico está receitando, e avisa
          antes da interação acontecer.
        </p>
      </section>

      <ul className="modulos">
        {MODULOS.map(m => (
          <li key={m.href}>
            <Link href={m.href} className="card modulo">
              <h2>{m.titulo}</h2>
              <p>{m.texto}</p>
              <span className="seta" aria-hidden="true">Abrir</span>
            </Link>
          </li>
        ))}
      </ul>

      <p className="nota">
        O dashboard da operadora está descrito na documentação do projeto e não faz parte desta demonstração.{' '}
        <a href="https://github.com/vitordiamantino/helix-app">Código e documentação no GitHub</a>.
      </p>
    </>
  );
}
