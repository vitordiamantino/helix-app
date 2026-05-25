# Fontes de Dados Farmacogenômicos — Helix

**Versão:** 1.0 | **Data:** 29/05/2026

---

## Bancos de Dados Utilizados

### 1. CPIC (Clinical Pharmacogenomics Implementation Consortium)
- **URL:** https://cpicpgx.org
- **Acesso:** público, atualizado trimestralmente
- **Conteúdo:** diretrizes clínicas para pares gene-medicamento, doses recomendadas por fenótipo
- **Uso no Helix:** base principal para alertas de prescrição e sugestões de dose alternativa
- **Confiança do alerta:** exibida como "CPIC %%" na tela do médico

### 2. PharmGKB (Pharmacogenomics Knowledgebase)
- **URL:** https://www.pharmgkb.org
- **Acesso:** público (registro gratuito para fins acadêmicos/clínicos)
- **Conteúdo:** anotações de variantes, pathways farmacogenômicos, curadoria de evidências
- **Uso no Helix:** enriquecimento das anotações de variantes no perfil do paciente
- **Confiança do alerta:** exibida como "PharmGKB %%" na tela do médico

### 3. FDA Drug Label Database
- **URL:** https://www.accessdata.fda.gov/scripts/cder/daf/
- **Acesso:** público
- **Conteúdo:** bulas oficiais com informações farmacogenômicas quando disponíveis
- **Uso no Helix:** validação regulatória dos alertas (alerta tem base em bula aprovada)
- **Confiança do alerta:** exibida como "FDA label %%" na tela do médico

## Estratégia de Atualização

- Script de sincronização executado trimestralmente (alinhado com ciclo do CPIC)
- Toda atualização passa por revisão de farmacêutico responsável antes de ir a produção
- Versão do banco farmacogenômico exibida no rodapé do alerta de prescrição

## Sprint 1 — Dados Mockados

Para a Sprint 1, os dados farmacogenômicos são simulados em `src/mocks/compatibilidade.json` e `src/mocks/alertas.json`.
A estrutura dos mocks é idêntica à que será retornada pela integração real com os bancos acima.
