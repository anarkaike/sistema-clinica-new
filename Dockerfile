FROM node:20-alpine AS node-build
WORKDIR /app
ENV NPM_CONFIG_LEGACY_PEER_DEPS=true
COPY package.json ./
COPY packages ./packages
RUN npm pkg delete dependencies.@ai-agent-ide-context-sync/root
RUN npm install --no-package-lock
COPY resources ./resources
COPY vite.config.js ./vite.config.js
COPY public ./public
COPY scripts ./scripts
RUN npm run build

FROM composer:2 AS php-build
WORKDIR /app
COPY composer.json composer.lock ./
COPY app ./app
COPY config ./config
COPY bootstrap ./bootstrap
COPY routes ./routes
COPY database ./database
COPY resources/lang ./resources/lang
RUN composer install --prefer-dist --no-interaction --optimize-autoloader --no-scripts --ignore-platform-req=ext-bcmath --ignore-platform-req=php

FROM richarvey/nginx-php-fpm:3.1.6
ENV WEBROOT /var/www/html/public
ENV PHP_ERRORS_STDERR 1
ENV RUN_SCRIPTS 1
ENV REAL_IP_HEADER 1
ENV SKIP_COMPOSER 1
# Imagem base não possui apt-get; usar apk (Alpine) e instalar dependências do pgsql
RUN apk add --no-cache postgresql-dev \
 && docker-php-ext-install pdo_pgsql \
 && docker-php-ext-install bcmath
WORKDIR /var/www/html
COPY . .
# COPY .env .
RUN rm -f bootstrap/cache/config.php \
    bootstrap/cache/packages.php \
    bootstrap/cache/services.php
COPY --from=node-build /app/public/build ./public/build
COPY --from=php-build /app/vendor ./vendor

COPY scripts /scripts
RUN chmod +x /scripts/*.sh || true
COPY conf/nginx/nginx-site.conf /etc/nginx/sites-enabled/default.conf
