---
title: Deploy com Render
subtitle: Blueprint de Infraestrutura
description: Guia para deploy automatizado no Render usando Blueprint.
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../../README.md) > [Tech Manual](../README.md) > [DevOps](README.md) > Render Blueprint

# 🚀 Deploy com Render (Blueprint)

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

**Guia para deploy automatizado no Render usando Blueprint.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team

---

> 🔗 **Relacionados**: [DevOps](README.md)
> 📑 **Índice**: [Visão Geral](#-visão-geral) • [Passos](#-passos) • [Notas](#-notas)


## Visão Geral
- `render.yaml` define três recursos:
  - **Web Service**: `sistema-clinica-new`
  - **Background Worker**: `sistema-clinica-queue` (`php artisan queue:work --sleep=1 --tries=3 --no-interaction`)
  - **Cron Job**: `sistema-clinica-schedule` (a cada minuto, `php artisan schedule:run`)
  - **Health Check**: `GET /api/ping` (rota definida em `routes/api.php`)

## Passos
1. Crie um **Env Group** no Render com as variáveis de ambiente (use `.env.example.render` de referência).
2. No projeto, escolha “Generate Blueprint” e selecione este repositório.
3. Confirme a criação dos recursos e associe o Env Group aos três (Web/Worker/Cron).
4. Ajuste plano/região conforme necessidade.
5. Faça deploy; o Worker iniciará a fila e o Cron executará o scheduler.

## Notas

> [!NOTE]
> **Mail Service**: O MailerSend requer domínio verificado e `MAIL_FROM_ADDRESS` no mesmo domínio. Opcional: configurar SMTP como fallback em `.env`.

- **Fila**: monitore com `php artisan queue:retry` e logs do Render.
- **Cron**: o `schedule:run` deve rodar a cada minuto; não use cron do sistema no Docker.
- **Redis**: se usar `REDIS_CLIENT=phpredis`, o container já inclui `php-redis`. Ajuste `REDIS_HOST` e mude `QUEUE_CONNECTION=redis` se quiser fila no Redis.

