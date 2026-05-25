# Arquitetura de Segurança — Helix

**Versão:** 1.0
**Data:** 27/05/2026

---

## 1. Classificação dos Dados

| Tipo de Dado | Classificação LGPD | Proteção Exigida |
|---|---|---|
| Nome, CPF, e-mail | Dado Pessoal | Criptografia em trânsito |
| Número da carteirinha | Dado Pessoal | Criptografia em trânsito |
| Condições de saúde | Dado Sensível | Criptografia em repouso + trânsito |
| Dados genômicos (genes, variantes) | Dado Sensível (Art. 11) | Criptografia AES-256 + auditoria de acesso |
| Prescrições médicas | Dado de Saúde Sensível | Criptografia em repouso + trânsito |

## 2. Criptografia em Repouso

- **Algoritmo:** AES-256-CBC
- **Escopo:** todos os campos de dados genômicos no MongoDB
- **Gerenciamento de chaves:** AWS KMS (Key Management Service)
- **Rotação de chaves:** semestral, automatizada

Implementação: `src/config/encryption.js`

## 3. Criptografia em Trânsito

- **Protocolo:** TLS 1.3 (mínimo TLS 1.2 para compatibilidade)
- **Certificado:** AWS Certificate Manager (renovação automática)
- **HSTS:** habilitado com max-age de 1 ano
- **Cipher suites:** apenas suites com Perfect Forward Secrecy (PFS)

Configuração: `docs/configuracao-tls.md`

## 4. Controle de Acesso (RBAC)

| Papel | Acesso Permitido |
|---|---|
| Paciente | Somente o próprio perfil genômico e medicamentos |
| Médico Cooperado | Perfil Helix de pacientes vinculados à sua agenda do dia |
| Operadora (gestor) | Dashboard agregado, sem acesso a dados individuais |
| Admin Helix | Todos os dados (acesso auditado e restrito) |

Política completa: `docs/politica-rbac.md`

## 5. Auditoria de Acesso

- Todo acesso a dados genômicos gera um registro imutável no log de auditoria
- Campos registrados: ID do usuário, papel, ID do paciente acessado, data/hora, endpoint, motivo (quando exigido)
- Retenção do log: 5 anos
- Implementação: `src/middleware/auditLog.js`

## 6. Autenticação

- **Tokens:** JWT com expiração de 8 horas (sessão ativa) e refresh token de 30 dias
- **Senhas:** hash com bcrypt (custo 12)
- **2FA:** código TOTP de 6 dígitos via e-mail para recuperação de senha
- **OAuth:** Google e Carteira Unimed via OAuth 2.0 + OpenID Connect
