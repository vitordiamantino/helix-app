# Requisitos Não Funcionais — Helix

**Versão:** 1.0 | **Data:** 27/05/2026

---

## RNF01 — Segurança e Criptografia
- Dados genômicos criptografados com AES-256 em repouso e TLS 1.3 em trânsito
- Detalhes em: `docs/arquitetura-seguranca.md`

## RNF02 — Conformidade LGPD
- Sistema classificado como controlador de dado sensível (LGPD Art. 11)
- Detalhes em: `docs/politica-privacidade.md`

## RNF03 — Performance

| Operação | Meta de Tempo de Resposta |
|---|---|
| Alerta de prescrição (cruzamento farmacogenômico) | ≤ 2 segundos (p95) |
| Dashboard da operadora (carregamento inicial) | ≤ 3 segundos |
| Tela inicial do app do paciente | ≤ 1,5 segundo |
| Autenticação (login) | ≤ 1 segundo |

**Estratégias implementadas:**
- Cache Redis para resultados farmacogenômicos (TTL: 24h por perfil de paciente)
- CDN (AWS CloudFront) para assets estáticos
- Paginação em todas as listagens com mais de 20 itens
- Lazy loading de dados secundários no dashboard

**Ferramenta de monitoramento:** AWS CloudWatch + k6 para testes de carga

## RNF04 — Disponibilidade
- SLA: 99,9% de uptime
- Detalhes de infraestrutura: `docs/infraestrutura.md`
- Detalhes de backup: `docs/politica-backup.md`
- Plano de disaster recovery: `docs/disaster-recovery.md`

## RNF05 — Acessibilidade
- Padrão: WCAG 2.1 nível AA
- Detalhes: `docs/auditoria-acessibilidade.md`

## RNF06 — Compatibilidade
- Decisão de stack: `docs/ADR-001-decisao-stack.md`
- Mobile: iOS 14+ e Android 10+
- Web: Chrome, Firefox, Safari e Edge (últimas 2 versões)
