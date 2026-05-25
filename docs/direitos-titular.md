# Portal do Titular — Direitos LGPD

**Versão:** 1.0 | **Data:** 27/05/2026

---

## Direitos Garantidos (LGPD Art. 18)

### 1. Acesso aos Dados
- Caminho no app: Configurações > Privacidade Genômica > Ver meus dados
- Prazo de resposta: imediato (dados cadastrais) / até 15 dias (relatório completo genômico)
- Formato: PDF ou JSON estruturado

### 2. Correção de Dados
- Dados cadastrais: editáveis diretamente no perfil do app
- Dados genômicos: correção solicitada via suporte (`privacidade@helix.unimed.com.br`), com prazo de 15 dias

### 3. Eliminação de Dados
- Solicitação via: Configurações > Privacidade Genômica > Solicitar exclusão da conta
- Prazo: 15 dias para exclusão de dados não obrigatórios por lei
- Dados com prazo legal de retenção (ex: prontuário) são anonimizados, não excluídos

### 4. Portabilidade
- Formato disponível: JSON (estrutura HL7 FHIR R4 para dados de saúde)
- Solicitação via: Configurações > Privacidade Genômica > Exportar meus dados
- Prazo: até 15 dias

### 5. Revogação de Consentimento
- Consentimentos opcionais podem ser revogados a qualquer momento em:
  Configurações > Privacidade Genômica > Gerenciar consentimentos
- Consentimentos obrigatórios: a revogação implica no encerramento do uso do Helix
- Implementação: `src/pages/Configuracoes/Privacidade.jsx`

### 6. Informação sobre Compartilhamento
- O paciente pode ver a lista de médicos que acessaram seu perfil Helix nos últimos 12 meses
- Caminho: Configurações > Privacidade Genômica > Histórico de acessos ao meu perfil

## Contato do DPO

E-mail: `dpo@helix.unimed.com.br`
Prazo máximo de resposta: 15 dias (LGPD Art. 18, §5º)
