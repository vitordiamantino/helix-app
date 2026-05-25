# ADR-001 — Decisão de Stack Tecnológica

**Data:** 27/05/2026
**Status:** Aprovado
**Decidido por:** Equipe de Engenharia Helix

---

## Contexto

O sistema Helix precisa atender três perfis de usuário distintos (paciente, médico, operadora) em plataformas diferentes (mobile e web), com compartilhamento máximo de lógica de negócio e manutenção simplificada.

## Decisão

### App Mobile — React Native
**Alternativas consideradas:** Flutter, Swift/Kotlin nativo

React Native foi escolhido por:
- Código compartilhado entre iOS e Android (redução de ~40% no esforço)
- Ecossistema maduro e documentação ampla
- Compatibilidade com iOS 14+ e Android 10+
- Facilidade de integração com Firebase FCM para notificações

### Portal Web — React + Next.js
**Alternativas consideradas:** Vue.js + Nuxt, Angular

Next.js foi escolhido por:
- Renderização híbrida (SSR para SEO + CSR para interatividade)
- Suporte nativo a rotas de API (backend leve integrado)
- Deploy simplificado em AWS Amplify

### Backend — Node.js + Express
**Alternativas consideradas:** Java Spring Boot, Python FastAPI

Node.js foi escolhido por:
- Mesmo ecossistema JavaScript do frontend (reduz curva de aprendizado)
- Performance adequada para APIs REST com operações I/O intensivas
- Ampla comunidade e suporte a TypeScript

### Banco de Dados
- **PostgreSQL** para dados cadastrais (estruturados, relacionais)
- **MongoDB** para dados genômicos (documentos flexíveis, variantes de genes)
- **Redis** para cache de resultados farmacogenômicos frequentes

## Breakpoints de Responsividade (Web)

| Nome | Largura |
|---|---|
| Mobile | 375px |
| Tablet | 768px |
| Desktop | 1280px |

## Consequências

- Time precisa ter proficiência em JavaScript/TypeScript em todas as camadas
- React Native pode exigir módulos nativos para funcionalidades específicas de biometria
- MongoDB requer cuidado especial para criptografia de campos sensíveis (dados genômicos)
