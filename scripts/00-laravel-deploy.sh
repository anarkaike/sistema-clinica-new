#!/usr/bin/env bash
set -e
if [ ! -d "/var/www/html/vendor" ]; then
  composer install --no-dev --prefer-dist --no-interaction --optimize-autoloader --working-dir=/var/www/html --no-scripts
fi
php -r "file_exists('/var/www/html/.env') || copy('/var/www/html/.env.example','/var/www/html/.env');"
php artisan key:generate --force
php artisan package:discover --ansi || true
php artisan config:cache
php artisan route:cache
if [ "${RUN_MIGRATIONS:-1}" = "1" ]; then php artisan migrate --force; fi
