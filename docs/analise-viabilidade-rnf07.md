# Análise de Viabilidade — RNF07: Validação Automática de CRM via API do CFM

**Data:** 28/05/2026
**Status:** ❌ INVIÁVEL — Solução alternativa aprovada
**Responsável:** Equipe de Engenharia Helix

---

## Requisito Original

Validar automaticamente o CRM de médicos cooperados consultando a API do Conselho Federal de Medicina (CFM) em tempo real, com retorno em até 2 horas.

## Investigação Realizada

### 1. Pesquisa de API Pública do CFM
- Consultado o portal oficial: `https://portal.cfm.org.br`
- Consultada a página de serviços para desenvolvedores: não existe documentação de API pública
- Tentativa de acesso ao webservice do CFM: retorna erro 403 (acesso negado)

### 2. Alternativas Pesquisadas
- **Scraping do portal CFM:** tecnicamente possível, porém viola os Termos de Uso do portal e pode ser bloqueado a qualquer momento
- **Parceria via convênio institucional com CFM:** requer processo formal de convênio institucional entre Unimed e CFM, com prazo estimado de 6 a 12 meses
- **API de terceiros (serviços pagos):** nenhum serviço confiável e homologado encontrado para validação programática de CRM

### 3. Conclusão
A validação automática de CRM por API é **inviável** no escopo e prazo deste projeto por ausência de API pública confiável do CFM.

## Solução Alternativa Aprovada

**Validação semi-automática com fluxo interno:**

1. Médico submete formulário com CRM e dados pessoais
2. Sistema registra a solicitação com status "Pendente de Validação"
3. Membro da equipe Unimed verifica manualmente no portal CFM (`https://portal.cfm.org.br/busca-medicos`)
4. Após confirmação, operador aprova no painel administrativo interno
5. Sistema envia e-mail automático com credenciais de acesso ao portal Helix Cooperado
6. Prazo total de resposta: até 2 horas (SLA interno)

## Impacto no Projeto

- RF10 permanece viável com a solução alternativa
- Necessidade de criar painel administrativo interno para aprovação de médicos (sprint futura)
- SLA de 2 horas é mantido via processo operacional, não automação
