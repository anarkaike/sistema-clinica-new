FROM node:20-alpine AS node-build
WORKDIR /app
COPY package.json package-lock.json* ./
RUN [ -f package-lock.json ] && npm ci || npm install
COPY resources ./resources
COPY vite.config.js ./vite.config.js
COPY public ./public
RUN npm run build

FROM richarvey/nginx-php-fpm:3.1.6
ENV WEBROOT /var/www/html/public
ENV PHP_ERRORS_STDERR 1
ENV RUN_SCRIPTS 1
ENV REAL_IP_HEADER 1
ENV SKIP_COMPOSER 1
WORKDIR /var/www/html
COPY . .
COPY --from=node-build /app/public/build ./public/build
<<<<<<< Updated upstream
=======
COPY scripts /scripts
RUN chmod +x /scripts/*.sh || true
COPY conf/nginx/nginx-site.conf /etc/nginx/sites-enabled/default.conf
>>>>>>> Stashed changes
