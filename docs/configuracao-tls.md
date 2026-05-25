# Configuração TLS — Helix

**Versão:** 1.0 | **Data:** 28/05/2026

---

## Protocolo e Versão

- **Protocolo mínimo:** TLS 1.2 (para compatibilidade com dispositivos mais antigos)
- **Protocolo preferencial:** TLS 1.3 (padrão para todas as conexões modernas)
- TLS 1.0 e 1.1 completamente desabilitados

## Certificado

- **Provedor:** AWS Certificate Manager (ACM)
- **Tipo:** Certificado público — domínio `helix.unimed.com.br` e `*.helix.unimed.com.br`
- **Renovação:** automática pelo ACM (sem downtime)
- **Algoritmo:** RSA 2048 bits (compatível) + ECDSA P-256 (performance)

## HSTS (HTTP Strict Transport Security)

```
Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
```

- `max-age`: 1 ano (365 dias)
- `includeSubDomains`: aplica a todos os subdomínios
- `preload`: cadastrado na lista de preload do Chrome/Firefox

## Cipher Suites Permitidas (TLS 1.3)

Apenas suites com Perfect Forward Secrecy (PFS):
- `TLS_AES_256_GCM_SHA384`
- `TLS_CHACHA20_POLY1305_SHA256`
- `TLS_AES_128_GCM_SHA256`

Cipher suites desabilitadas: todas sem PFS, RC4, 3DES, MD5.

## Headers de Segurança HTTP

```
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Content-Security-Policy: default-src 'self'; ...
Referrer-Policy: strict-origin-when-cross-origin
```

## Validação

Ferramenta de validação: SSL Labs (https://www.ssllabs.com/ssltest/)
Meta: nota A+ no SSL Labs antes do lançamento em produção.
