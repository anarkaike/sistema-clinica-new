#!/usr/bin/env bash
set -e
composer install --no-dev --prefer-dist --no-interaction --optimize-autoloader --working-dir=/var/www/html
php artisan config:cache
php artisan route:cache
php artisan migrate --force
