# Política de Backup — Helix

**Versão:** 1.0 | **Data:** 28/05/2026

---

## Estratégia de Backup

| Dado | Frequência | Retenção | Destino |
|---|---|---|---|
| PostgreSQL (dados cadastrais) | A cada 1 hora (snapshot automático) | 35 dias | AWS S3 (criptografado AES-256) |
| MongoDB (dados genômicos) | A cada 1 hora (oplog contínuo) | 35 dias | AWS S3 (criptografado AES-256) |
| Redis (cache) | Não realizado — dados reconstituíveis | — | — |
| Logs de auditoria | Exportação diária | 5 anos | AWS S3 Glacier |
| Assets e imagens | Replicação contínua via S3 | Indefinido | AWS S3 Multi-Region |

## Criptografia dos Backups

- Todos os backups são criptografados com AES-256 em repouso
- Chaves gerenciadas pelo AWS KMS
- Acesso aos backups restrito ao papel `helix-backup-admin` (RBAC)

## Teste de Restauração

- Teste de restore completo realizado mensalmente em ambiente de staging
- Resultado documentado e arquivado pelo DBA responsável
- Critério de aprovação: restore concluído dentro do RTO de 30 minutos

## RPO Efetivo

Com backups a cada 1 hora, o RPO efetivo é de **1 hora** — alinhado com o requisito definido em `docs/infraestrutura.md`.
