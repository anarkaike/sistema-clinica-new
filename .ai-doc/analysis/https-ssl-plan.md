# Plano HTTPS - DEV/HMG/PROD

## Objetivo
Habilitar HTTPS público nos três ambientes com Let's Encrypt e proxy nginx.

## Checklist
- [x] Parar nginx do host para liberar porta 80.
- [x] Gerar certificados Let's Encrypt (dev/hmg/prod).
- [x] Subir proxy nginx com SSL + redirects.
- [x] Ajustar APP_URL/SESSION_SECURE_COOKIE por ambiente.
- [x] Limpar caches e validar HTTPS externo.

## Observações
- `tailscaled` foi parado para liberar a porta 443 durante a ativação do HTTPS.
