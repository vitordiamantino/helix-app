# Arquitetura de Infraestrutura — Helix

**Versão:** 1.0 | **Data:** 28/05/2026

---

## Provedor Cloud

**AWS (Amazon Web Services)** — Região principal: `sa-east-1` (São Paulo)

Escolhido por:
- Presença de data center no Brasil (conformidade com LGPD — dados em território nacional)
- Serviços gerenciados para banco de dados (RDS, DocumentDB), cache (ElastiCache) e segurança (KMS, WAF)
- SLA de 99,99% na maioria dos serviços

## Arquitetura Multi-Zona

```
Internet
    │
  AWS WAF (proteção contra ataques)
    │
  Application Load Balancer
  ├── Zona de Disponibilidade A (sa-east-1a)
  │   ├── App Server (EC2 Auto Scaling)
  │   ├── RDS PostgreSQL (primary)
  │   └── MongoDB (primary replica set)
  │
  └── Zona de Disponibilidade B (sa-east-1b)
      ├── App Server (EC2 Auto Scaling)
      ├── RDS PostgreSQL (standby — failover automático)
      └── MongoDB (secondary replica set)

ElastiCache Redis (cache compartilhado, multi-AZ)
S3 (assets estáticos + backups criptografados)
CloudFront (CDN — distribuição global de assets)
```

## SLA e RTO/RPO

| Métrica | Meta |
|---|---|
| Uptime | 99,9% (< 8,7h downtime/ano) |
| RTO (Recovery Time Objective) | 30 minutos |
| RPO (Recovery Point Objective) | 1 hora |

## Escalabilidade

- **Auto Scaling:** EC2 escala de 2 a 20 instâncias conforme CPU > 70%
- **Banco de dados:** RDS com réplicas de leitura para relatórios do dashboard da operadora
- **Cache:** Redis para resultados farmacogenômicos (TTL: 24h por perfil)
