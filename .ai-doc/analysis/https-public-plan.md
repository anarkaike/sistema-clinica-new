---
title: Plano — HTTPS Público (HMG/PROD)
status: in_progress
owner: AI-LYNX
updated: 2026-02-09
---

## 🎯 Objetivo
Habilitar HTTPS público (80/443) para HMG e PROD, mantendo acessos privados via Tailscale.

## ✅ Checklist
- [ ] Confirmar certificados Let's Encrypt no volume montado.
- [ ] Liberar porta 443 pública (tailscaled).
- [ ] Subir nginx-proxy em 80/443.
- [ ] Validar HTTPS com curl e navegador.
- [ ] Documentar padrão para novos serviços.

## 🔗 Evidências
- Nginx proxy config: /root/projects/conf/nginx-proxy.conf
- Compose: /root/projects/nginx-simple-proxy.yml
