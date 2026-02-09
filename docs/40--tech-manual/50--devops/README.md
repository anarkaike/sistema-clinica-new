---
title: DevOps & Infraestrutura
subtitle: Deploy, Docker e Manutenção
description: Guia para implantação, monitoramento e manutenção da infraestrutura do sistema.
author: Sistema Clínica Team
status: done
---

> 🍞 **Caminho**: [Home](../../../README.md) > [Tech Manual](../README.md) > DevOps

# 🔧 DevOps & Infraestrutura

![Status](https://img.shields.io/badge/Status-Active-brightgreen)

**Guia para implantação, monitoramento e manutenção da infraestrutura do sistema.**

> 📅 **Última Atualização**: 2025-12-27 | 👤 **Autor**: Sistema Clínica Team

---

> 🔗 **Relacionados**: [Render Blueprint](render-blueprint.md)
> 📑 **Índice**: [Pipeline de Deploy](#-pipeline-de-deploy) • [Docker](#-docker) • [Comandos Úteis](#-comandos-úteis)


## 🚀 Pipeline de Deploy

### Ambientes
1.  **Local**: Docker Compose (`docker-compose.yml`).
2.  **Staging**: Servidor de homologação (Branch `develop`).
3.  **Production**: Ambiente real (Branch `main`).

## 🐳 Docker
O projeto é conteinerizado.
*   **App**: PHP-FPM 8.2
*   **Webserver**: Nginx
*   **DB**: **[PostgreSQL 16](../../55--tech-stack/postgresql.md)**
*   **Cache**: Redis

## 🔧 Comandos Úteis

### Instalação
```bash
composer install
npm install
php artisan key:generate
php artisan migrate --seed
```

### Manutenção
```bash
# Limpar cache
php artisan optimize:clear

# Rodar filas
php artisan queue:work
```

### ✅ Health-check HTTPS
```bash
scripts/health-check-https.sh
```

### 🌐 Proxy Público (Nginx)
- **Config**: `/root/projects/conf/nginx-proxy.conf`
- **Compose**: `/root/projects/nginx-simple-proxy.yml`
- **Certificados**: `/root/projects/letsencrypt` (montado em `/etc/letsencrypt` no proxy)

## 🛡 Segurança
*   Nunca commite arquivos `.env`.
*   Use `php artisan config:cache` em produção.
*   Rotação de logs é configurada via Docker.

