#!/usr/bin/env bash
set -e
if [ ! -d "/var/www/html/vendor" ]; then
  composer install --no-dev --prefer-dist --no-interaction --optimize-autoloader --working-dir=/var/www/html --no-scripts --ignore-platform-req=php
fi
php -r "file_exists('/var/www/html/.env') || copy('/var/www/html/.env.example.render','/var/www/html/.env');"
# Use APP_KEY from environment if provided, otherwise generate
if [ -n "$APP_KEY" ]; then
  php artisan key:force --key=${APP_KEY}
else
  php artisan key:generate --force
fi
php artisan package:discover --ansi || true
php artisan config:cache
php artisan route:cache
if [ "${RUN_MIGRATIONS:-1}" = "1" ]; then php artisan migrate --force; fi
