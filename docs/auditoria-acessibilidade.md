# Auditoria de Acessibilidade — WCAG 2.1 Nível AA

**Versão:** 1.0 | **Data:** 29/05/2026

---

## Componentes Auditados

| Componente | Contraste (4,5:1) | Área clicável (44px) | Alt text | Leitor de tela | Status |
|---|---|---|---|---|---|
| Botão "Entrar" (Login) | ✅ 7.2:1 | ✅ 48px | N/A (texto) | ✅ | Aprovado |
| Botão "Continuar" (Cadastro) | ✅ 7.2:1 | ✅ 48px | N/A (texto) | ✅ | Aprovado |
| Tags de genes (GeneTag) | ⚠️ 3.8:1 | ✅ 44px | ❌ Pendente | ⚠️ Parcial | Ajuste necessário |
| Badge "Alerta" (laranja) | ⚠️ 3.1:1 | ✅ 44px | ❌ Pendente | ❌ | Ajuste necessário |
| Badge "OK" (verde) | ✅ 4.7:1 | ✅ 44px | ❌ Pendente | ⚠️ Parcial | Alt text pendente |
| Ícones de navegação (tab bar) | N/A | ✅ 44px | ❌ Pendente | ❌ | Alt text pendente |
| Chips de condições de saúde | ✅ 5.1:1 | ✅ 44px | N/A (texto) | ✅ | Aprovado |
| Campos de formulário (inputs) | ✅ 8.0:1 | ✅ 44px | N/A (label) | ✅ | Aprovado |

## Itens de Ajuste Pendentes

1. **GeneTag:** ajustar cor de fundo para aumentar contraste de 3.8:1 para ≥ 4.5:1
2. **Badge Alerta (laranja):** ajustar shade do laranja (usar `#B45309` no lugar de `#F59E0B`)
3. **Ícones sem texto:** adicionar `aria-label` em todos os ícones da tab bar e ícones de ação
4. **Leitor de tela (GeneTag/Badge):** adicionar `accessibilityRole` e `accessibilityLabel` nos componentes React Native

## Ferramentas Utilizadas

- **Contrast Checker:** https://webaim.org/resources/contrastchecker/
- **Axe DevTools:** extensão Chrome para auditoria automatizada
- **Teste manual:** VoiceOver (iOS Simulator)

## Próximos Passos (Sprint 2)

- Corrigir os itens sinalizados acima
- Testar em dispositivo físico com VoiceOver e TalkBack
- Atingir 100% dos critérios WCAG 2.1 AA antes do lançamento
