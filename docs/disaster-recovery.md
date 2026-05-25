# Plano de Disaster Recovery — Helix

**Versão:** 1.0 | **Data:** 28/05/2026

---

## Objetivos

| Métrica | Meta |
|---|---|
| RTO (tempo até restaurar o serviço) | 30 minutos |
| RPO (perda máxima de dados aceitável) | 1 hora |

## Cenários e Procedimentos

### Cenário 1 — Falha de uma Zona de Disponibilidade AWS
**Detecção:** AWS Route 53 health checks + CloudWatch alarmes
**Resposta automática:** Load Balancer redireciona tráfego para a zona saudável em < 30 segundos
**Ação humana:** monitorar via AWS Console; nenhuma ação necessária se automação funcionar

### Cenário 2 — Falha do Banco de Dados Principal (PostgreSQL)
**Detecção:** CloudWatch alarme em < 1 minuto
**Resposta automática:** RDS Multi-AZ promove standby para primary em 1–2 minutos
**Ação humana:** verificar aplicação após failover; notificar DBA e gerente de TI

### Cenário 3 — Incidente de Segurança (vazamento de dados)
**Detecção:** GuardDuty (AWS) + log de auditoria anômalo
**Resposta imediata:** isolar instâncias comprometidas; revogar tokens JWT ativos
**Comunicação:** notificar ANPD em até 72h (LGPD Art. 48); notificar titulares afetados
**Responsável:** DPO + CISO + CEO

### Cenário 4 — Exclusão Acidental de Dados
**Detecção:** monitoramento de volume no banco + alert de DBA
**Recuperação:** restore do último backup (RPO ≤ 1h) em ambiente de staging; validação; restauração em produção
**Tempo estimado:** 20–30 minutos

## Teste Semestral de DR

- Próximo teste: 01/11/2026
- Responsável: Equipe de Infraestrutura
- Critério de aprovação: restore completo concluído dentro do RTO (30 min) com integridade dos dados validada
