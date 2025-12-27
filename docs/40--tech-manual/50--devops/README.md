# DevOps & Infraestrutura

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
