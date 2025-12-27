---
title: DevOps & Infraestrutura
subtitle: Deploy, Docker e Manutenção
description: Guia para implantação, monitoramento e manutenção da infraestrutura do sistema.
last_updated: 2025-12-27
author: Sistema Clínica Team
---

> 🏠 [Docs](../../README.md) > [Tech Manual](../README.md) > DevOps

# 🔧 DevOps & Infraestrutura

## 📑 Índice

| Recurso | Descrição |
| :--- | :--- |
| [Render Blueprint](render-blueprint.md) | Guia de deploy automatizado no Render |

## 📂 Visão Geral
Guia para implantação, monitoramento e manutenção da infraestrutura do sistema.

## 🚀 Pipeline de Deploy

### Ambientes
1.  **Local**: Docker Compose (`docker-compose.yml`).
2.  **Staging**: Servidor de homologação (Branch `develop`).
3.  **Production**: Ambiente real (Branch `main`).

## 🐳 Docker
O projeto é conteinerizado.
*   **App**: PHP-FPM 8.2
*   **Webserver**: Nginx
*   **DB**: PostgreSQL 16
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

## 🛡 Segurança
*   Nunca commite arquivos `.env`.
*   Use `php artisan config:cache` em produção.
*   Rotação de logs é configurada via Docker.

