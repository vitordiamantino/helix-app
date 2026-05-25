# Análise de Viabilidade — RNF08: Integração com Laboratório Genômico

**Data:** 28/05/2026
**Status:** ❌ INVIÁVEL no escopo atual — Dados mockados aprovados para Sprint 1
**Responsável:** Equipe de Engenharia Helix

---

## Requisito Original

Integração em tempo real com laboratório genômico parceiro para receber automaticamente os resultados de sequenciamento dos ~80 genes farmacogenômicos diretamente no perfil Helix do paciente após o processamento do kit salivar.

## Barreiras Identificadas

### 1. Contrato Comercial
- Nenhum laboratório genômico pode disponibilizar API sem contrato comercial vigente
- Processo de negociação e assinatura: estimativa de 3 a 6 meses
- Custo por sequenciamento: variável (sob NDA com parceiros)

### 2. Requisitos Regulatórios
- Laboratório precisa de certificação ANVISA (RDC 302/2005) para testes genéticos
- Dados genômicos exigem DPO homologado no laboratório e na operadora
- Protocolo de transmissão exige auditoria de segurança conjunta

### 3. Padrão de Interoperabilidade
- Integração clínica requer implementação do protocolo **HL7 FHIR R4** em ambas as pontas
- Implementação de HL7 FHIR estimada em 2 a 3 sprints adicionais

### 4. Conclusão
A integração real é **inviável** no escopo e prazo do projeto.

## Solução Alternativa Aprovada

**Dados genômicos mockados para Sprint 1:**
- Arquivo de mock criado em `src/mocks/genomic-data.json`
- Estrutura do JSON é idêntica ao que a integração real retornaria
- Permite desenvolvimento e validação completos da interface e lógica de cruzamento
- A arquitetura backend já prevê o endpoint de recebimento de dados do laboratório para futura integração real

## Estrutura do JSON de Dados Genômicos Mockados

```json
{
  "paciente_id": "HLX-00441",
  "genes": [
    { "gene": "CYP2D6", "variante": "*4/*4", "fenótipo": "metabolizador_lento", "alerta": false },
    { "gene": "CYP2C9", "variante": "*3/*3", "fenótipo": "metabolizador_lento", "alerta": true },
    { "gene": "TPMT", "variante": "*1/*1", "fenótipo": "metabolizador_normal", "alerta": false },
    { "gene": "HLA-B", "variante": "*5801", "fenótipo": "risco_hipersensibilidade", "alerta": true }
  ]
}
```

Ver arquivo completo em `src/mocks/genomic-data.json`.
