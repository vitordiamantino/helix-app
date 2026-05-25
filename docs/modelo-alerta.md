# Modelo de Dados — Alerta de Prescrição

**Versão:** 1.0 | **Data:** 29/05/2026

---

## Estrutura do Alerta

```json
{
  "alerta_id": "ALT-2026-00123",
  "paciente": {
    "id": "HLX-00441",
    "nome": "Ana Carolina Ferreira",
    "idade": 38,
    "condicao_principal": "Hipertensão"
  },
  "medicamento_prescrito": {
    "nome": "Varfarina",
    "dose": "5mg",
    "via": "oral",
    "frequencia": "1x ao dia"
  },
  "gene_impactado": {
    "gene": "CYP2C9",
    "variante": "*3/*3",
    "fenotipo": "metabolizador_lento"
  },
  "risco": {
    "descricao": "Paciente com variante CYP2C9*3/*3 (metabolizador lento). A dose de 5mg pode resultar em acúmulo excessivo e risco aumentado de sangramento. Dose sugerida: 1-2mg com monitoramento semanal do INR.",
    "nivel": "alto"
  },
  "alternativas": [
    { "nome": "Apixabana 5mg", "motivo": "sem interação CYP2C9" },
    { "nome": "Dabigatrana 110mg", "motivo": "sem interação CYP2C9" }
  ],
  "confianca": {
    "cpic": 92,
    "pharmgkb": 88,
    "fda_label": 100
  },
  "status": "pendente_decisao",
  "criado_em": "2026-05-20T14:32:00Z"
}
```

## Estados do Alerta

| Status | Descrição |
|---|---|
| `pendente_decisao` | Alerta exibido ao médico, aguardando ação |
| `prescrição_ajustada` | Médico optou por substituir o medicamento |
| `prescrito_com_justificativa` | Médico manteve a prescrição e registrou justificativa |
| `ignorado` | Médico fechou o alerta sem ação (registrado para auditoria) |

## Fluxo de Geração do Alerta

1. Médico inicia prescrição no portal
2. Sistema consulta perfil Helix do paciente (cache Redis primeiro, banco se miss)
3. Motor de cruzamento farmacogenômico verifica o medicamento contra os genes do paciente
4. Se interação encontrada: gera alerta e exibe antes de confirmar a prescrição
5. Resposta do alerta (status) é registrada no banco e no log de auditoria
