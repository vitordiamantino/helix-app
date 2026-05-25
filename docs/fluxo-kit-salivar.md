# Fluxo de Dados — Jornada do Kit Salivar

**Versão:** 1.0 | **Data:** 29/05/2026

---

## Passos da Jornada

```
[Paciente ativa perfil Helix]
        │
        ▼
[Laboratório despacha kit pelos Correios]
  → Sistema registra código de rastreamento
        │
        ▼
[PASSO 1] Kit despachado pelos Correios
  → API Correios (Rastro) consultada a cada 4h
  → Status "Em trânsito" exibido no app
        │
        ▼
[PASSO 2] Kit entregue ao paciente
  → Webhook de entrega dos Correios atualiza status
  → Notificação push enviada ao paciente (RF11)
  → Status: "Recebeu o kit"
        │
        ▼
[PASSO 3] Paciente lê as instruções no app
  → Evento registrado quando o paciente abre a tela de instruções
  → Status: "Leu as instruções"
        │
        ▼
[PASSO 4] Paciente realiza a coleta salivar
  → Guia de vídeo exibido (~5 min)
  → Paciente confirma conclusão da coleta
  → Status: "Coleta realizada"
        │
        ▼
[PASSO 5] Paciente envia o kit pelos Correios
  → Logística reversa inclusa (etiqueta pré-paga)
  → Sistema aguarda rastreamento do envio
  → Status: "Kit enviado ao laboratório"
        │
        ▼
[Laboratório processa o kit — ~15 dias]
  → Quando concluído: dados genômicos integrados ao perfil Helix
  → Notificação push: "Seu perfil Helix está pronto!"
```

## Integração com API dos Correios

- **Endpoint:** API Rastro (https://rastreamento.correios.com.br/app/index.php)
- **Consulta:** a cada 4 horas por kit ativo
- **Campos utilizados:** `codigoObjeto`, `eventos[0].descricao`, `eventos[0].dataHora`
- **Tratamento de falha:** se API Correios indisponível, exibe último status conhecido com timestamp

## Modelo de Dados do Kit

```json
{
  "kit_id": "KIT-HLX-00441-K2",
  "paciente_id": "HLX-00441",
  "codigo_rastreamento_envio": "JD123456789BR",
  "codigo_rastreamento_retorno": "JD987654321BR",
  "status_atual": "passo_3_instrucoes_lidas",
  "passos": [
    { "passo": 1, "descricao": "Kit despachado", "concluido": true, "data": "2026-05-12T08:00:00Z" },
    { "passo": 2, "descricao": "Kit entregue", "concluido": true, "data": "2026-05-13T14:32:00Z" },
    { "passo": 3, "descricao": "Instruções lidas", "concluido": true, "data": "2026-05-13T19:10:00Z" },
    { "passo": 4, "descricao": "Coleta realizada", "concluido": false, "data": null },
    { "passo": 5, "descricao": "Kit enviado ao lab", "concluido": false, "data": null }
  ]
}
```
