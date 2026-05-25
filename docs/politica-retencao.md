# Política de Retenção de Dados — Helix

**Versão:** 1.0 | **Data:** 27/05/2026

---

## Prazos de Retenção por Tipo de Dado

| Tipo de Dado | Prazo de Retenção | Justificativa |
|---|---|---|
| Dados genômicos (genes, variantes) | 20 anos após coleta | CFM — prontuário médico (Resolução 1.821/2007) |
| Histórico de prescrições e alertas | 20 anos | CFM — prontuário médico |
| Dados cadastrais do paciente | 5 anos após encerramento do plano | LGPD + Código de Defesa do Consumidor |
| Logs de acesso e auditoria | 5 anos | LGPD Art. 37 |
| Registros de consentimento | Duração do contrato + 5 anos | LGPD — comprovação de base legal |
| Dados de médicos cooperados | 5 anos após desligamento da rede | CFM — obrigação legal |

## Processo de Eliminação

Após o vencimento do prazo:
1. Dados são marcados para exclusão no sistema
2. Backup é sobrescrito no próximo ciclo de backup (RPO: 1h)
3. Registro de eliminação é mantido pelo prazo de 2 anos (sem o conteúdo)
4. DPO assina termo de eliminação confirmando a execução

## Exceções

- Dados objeto de investigação judicial ou administrativa são retidos até a conclusão do processo
- Dados de pesquisa científica (com consentimento específico) seguem o protocolo aprovado pelo CEP parceiro
