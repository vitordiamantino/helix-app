# Política de Controle de Acesso Baseado em Papel (RBAC)

**Versão:** 1.0 | **Data:** 28/05/2026

---

## Papéis do Sistema

### PACIENTE
- Acessa: próprio perfil genômico, próprios medicamentos, própria jornada do kit salivar, histórico de consultas
- Não acessa: dados de outros pacientes, painel médico, dashboard da operadora

### MEDICO_COOPERADO
- Acessa: lista de pacientes vinculados à própria agenda do dia, alertas de prescrição dos seus pacientes, perfil Helix resumido do paciente durante consulta
- Não acessa: dados de pacientes fora da sua agenda, dados históricos além dos últimos 12 meses (exceto com justificativa), dashboard da operadora

### GESTOR_OPERADORA
- Acessa: dashboard agregado com KPIs, relatórios de sinistralidade, métricas de adesão e ROI
- Não acessa: dados individuais de pacientes ou médicos

### ADMIN_HELIX
- Acessa: todos os dados do sistema para fins de suporte e manutenção
- Restrição: todo acesso é auditado com justificativa obrigatória (`src/middleware/auditLog.js`)
- Autenticação: requer MFA obrigatório + VPN

## Regras de Acesso do Médico aos Dados Genômicos

O médico cooperado só pode visualizar o perfil Helix de um paciente quando:
1. O paciente está agendado na sua agenda do dia **OU**
2. O paciente está internado em leito sob responsabilidade do médico **OU**
3. O paciente autorizou explicitamente o acesso via consentimento específico no app

Qualquer acesso fora dessas condições é bloqueado automaticamente e gera alerta de segurança.

## Implementação

Middleware de verificação de papel: `src/middleware/auditLog.js`
Papéis definidos como enum no modelo de usuário do banco de dados.
