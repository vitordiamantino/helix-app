# Fluxo de Notificações Push — RF11

**Versão:** 1.0 | **Data:** 30/05/2026

---

## Provedor

**Firebase Cloud Messaging (FCM)** para Android e APNs (via FCM) para iOS.

Configuração: `src/services/notifications/`

## Eventos e Notificações

### Para o Paciente

| Evento | Título | Corpo | Trigger |
|---|---|---|---|
| Kit despachado pelo laboratório | "Seu kit Helix está a caminho!" | "Acompanhe a entrega pelo app. Prazo: 3–5 dias úteis." | Laboratório registra despacho |
| Kit entregue pelos Correios | "Kit Helix entregue! 📦" | "Abra o app para ver as instruções de coleta." | Webhook dos Correios |
| Sequenciamento concluído | "Análise genômica concluída ✅" | "Seu perfil Helix está sendo preparado. Fique de olho!" | Laboratório envia resultado |
| Perfil Helix disponível | "Seu perfil Helix está pronto! 🧬" | "Acesse agora para ver seus genes e compatibilidade de medicamentos." | Integração com perfil concluída |

### Para o Médico Cooperado

| Evento | Título | Corpo | Trigger |
|---|---|---|---|
| Alerta de prescrição pendente | "⚠ Alerta Helix: [Nome do Paciente]" | "Verificar prescrição de [Medicamento] — interação genômica detectada." | Motor de cruzamento gera alerta |

## Preferências do Usuário

O paciente pode desativar tipos específicos de notificação em:
**Configurações > Notificações**

- ✅ Atualizações do kit (padrão: ativo)
- ✅ Perfil genômico pronto (padrão: ativo)
- ⬜ Novidades e comunicados Unimed (padrão: inativo)

Para médicos, as notificações de alerta não podem ser desativadas (segurança clínica).

## Estrutura do Payload FCM

```json
{
  "to": "<device_token>",
  "notification": {
    "title": "⚠ Alerta Helix: Ana C. Ferreira",
    "body": "Verificar prescrição de Varfarina — interação CYP2C9 detectada."
  },
  "data": {
    "tipo": "alerta_prescricao",
    "alerta_id": "ALT-2026-00123",
    "paciente_id": "HLX-00441"
  }
}
```
