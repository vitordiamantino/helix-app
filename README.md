# Helix — Plataforma de Saúde Genômica Unimed

Sistema integrado de farmacogenômica que conecta o perfil genético do beneficiário à prescrição médica, prevenindo interações medicamentosas e reduzindo sinistralidade na rede Unimed.

## Visão Geral

O Helix é composto por três módulos principais:

| Módulo | Usuário | Descrição |
|---|---|---|
| App do Paciente | Beneficiário Unimed | Perfil genômico, jornada do kit salivar, compatibilidade de medicamentos |
| Portal Cooperado | Médico Unimed | Alertas de prescrição em tempo real cruzados com o perfil Helix do paciente |
| Dashboard Operadora | Gestão Unimed Nacional | KPIs de sinistralidade, adesão, custo evitado e ROI em tempo real |

## Demonstração navegável

Demo estática com dados fictícios: página inicial, app do paciente, portal do médico e consentimento genômico.
Não tem login, não tem back-end e nada do que é marcado na tela é enviado. Projeto acadêmico (FIAP), sem vínculo com a Unimed.

```
npm install
npm run dev      # http://localhost:3000
npm run build    # gera a pasta out/ (export estático)
```

Só os arquivos `*.page.jsx` em `src/pages/` viram rota; as demais telas continuam sendo componentes.

## Stack Tecnológica

Decisão documentada em [`docs/ADR-001-decisao-stack.md`](docs/ADR-001-decisao-stack.md)

| Camada | Tecnologia |
|---|---|
| App Mobile | React Native (iOS 14+ / Android 10+) |
| Web (portal e dashboard) | React + Next.js |
| Backend | Node.js + Express |
| Banco de Dados | PostgreSQL (dados cadastrais) + MongoDB (dados genômicos) |
| Cache | Redis |
| Autenticação | JWT + OAuth 2.0 |
| Notificações Push | Firebase Cloud Messaging (FCM) |
| Infraestrutura | AWS (multi-zona) |

## Estrutura do Repositório

```
helix-app/
├── docs/                        # Documentação técnica e decisões de arquitetura
│   ├── ADR-001-decisao-stack.md
│   ├── arquitetura-seguranca.md
│   ├── politica-privacidade.md
│   ├── politica-retencao.md
│   ├── direitos-titular.md
│   ├── infraestrutura.md
│   ├── politica-backup.md
│   ├── disaster-recovery.md
│   ├── politica-rbac.md
│   ├── configuracao-tls.md
│   ├── requisitos-nao-funcionais.md
│   ├── auditoria-acessibilidade.md
│   ├── analise-viabilidade-rnf07.md
│   ├── analise-viabilidade-rnf08.md
│   ├── fluxo-kit-salivar.md
│   ├── fontes-farmacogenomico.md
│   ├── modelo-alerta.md
│   └── fluxo-notificacoes.md
├── src/
│   ├── pages/
│   │   ├── Auth/                # Login, recuperação de senha
│   │   ├── Cadastro/            # Wizard de 4 passos
│   │   ├── Perfil/              # Perfil genômico do paciente
│   │   ├── PortalMedico/        # Lista de pacientes e alertas
│   │   └── Configuracoes/       # Privacidade e consentimentos
│   ├── components/
│   │   ├── StepProgress/        # Barra de progresso do wizard
│   │   ├── GeneTag/             # Tag de gene com badge de alerta
│   │   ├── PacienteTable/       # Tabela de pacientes do portal médico
│   │   ├── StatusBadge/         # Badge Alerta / OK
│   │   └── HistoricoRecente/    # Histórico de consultas
│   ├── config/
│   │   ├── encryption.js        # Configuração de criptografia AES-256
│   │   └── redis.js             # Configuração de cache Redis
│   ├── middleware/
│   │   └── auditLog.js          # Log de auditoria de acesso a dados genômicos
│   ├── models/
│   │   └── Consentimento.js     # Modelo de dados de consentimento LGPD
│   ├── mocks/
│   │   ├── genomic-data.json    # Dados genômicos simulados (Sprint 1)
│   │   ├── compatibilidade.json # Dados de compatibilidade farmacogenômica simulados
│   │   └── alertas.json         # Alertas de prescrição simulados
│   ├── services/
│   │   ├── auth/                # Autenticação e OAuth
│   │   └── notifications/       # Serviço de notificações push
│   └── styles/
│       ├── theme.js             # Design tokens (cores, tipografia, espaçamento)
│       └── breakpoints.js       # Breakpoints de responsividade
└── tests/
    ├── auth.test.js
    ├── cadastro.test.js
    ├── consentimento.test.js
    ├── lista-pacientes.test.js
    └── performance/
```

## Como Executar

```bash
# Instalar dependências
npm install

# Executar em modo desenvolvimento (web)
npm run dev

# Executar testes
npm test
```

## Requisitos

- Node.js 18+
- npm 9+

## Conformidade Legal

Este sistema trata dados genéticos, classificados como **dado sensível** pela LGPD Art. 11.
Toda a documentação de conformidade está em [`docs/politica-privacidade.md`](docs/politica-privacidade.md).

## Equipe

Projeto acadêmico — Disciplina de Sistemas de Informação
