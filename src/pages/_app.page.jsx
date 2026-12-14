import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import '../styles/global.css';

const NAV = [
  { href: '/', label: 'Início' },
  { href: '/paciente', label: 'Paciente' },
  { href: '/medico', label: 'Médico' },
  { href: '/consentimento', label: 'Consentimento' },
];

// Moldura da demo: aviso fixo de projeto acadêmico e navegação entre os módulos.
export default function App({ Component, pageProps }) {
  const { pathname } = useRouter();
  return (
    <>
      <Head>
        <title>Helix | Demonstração acadêmica</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Demonstração acadêmica do Helix, plataforma de farmacogenômica. Dados fictícios." />
        <meta name="robots" content="noindex" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </Head>
      <p className="aviso" role="note">
        Demonstração acadêmica (FIAP). Dados fictícios, nada do que você marcar é enviado. Sem vínculo com a Unimed.
      </p>
      <header className="topo">
        <Link href="/" className="marca">Helix.</Link>
        <nav aria-label="Módulos">
          {NAV.map(n => (
            <Link key={n.href} href={n.href} aria-current={pathname === n.href ? 'page' : undefined}>{n.label}</Link>
          ))}
        </nav>
      </header>
      <main className="conteudo">
        <Component {...pageProps} />
      </main>
    </>
  );
}
