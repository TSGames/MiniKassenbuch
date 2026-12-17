# build composer dependencies
FROM php:8.5-cli-alpine as composer-builder

RUN apk add --no-cache git zip unzip curl
RUN curl -sS https://getcomposer.org/installer | php -- \
--install-dir=/usr/bin --filename=composer

COPY composer.json /var/www/html
WORKDIR /var/www/html
RUN composer install --ignore-platform-reqs

# build angular frontend
FROM node:20-alpine as frontend-builder

WORKDIR /app
COPY frontend/package*.json ./
RUN npm ci

COPY frontend/src ./src
COPY frontend/angular.json ./
COPY frontend/tsconfig*.json ./
COPY frontend/proxy.conf.json ./
COPY frontend/public ./public
RUN npm run build

# build the final release container (nginx + php-fpm on alpine)
FROM php:8.5-fpm-alpine

# fail the build if the base image does not provide the minimum PHP version
RUN php -r 'exit(version_compare(PHP_VERSION, "8.5.12", ">=") ? 0 : 1);'

RUN apk add --no-cache nginx supervisor ghostscript libpng libzip \
    && apk add --no-cache --virtual .build-deps $PHPIZE_DEPS libpng-dev libzip-dev zlib-dev \
    && docker-php-ext-configure gd \
    && docker-php-ext-install gd zip \
    && apk del .build-deps
RUN mv "$PHP_INI_DIR/php.ini-production" "$PHP_INI_DIR/php.ini"
# allow photos of receipts (default is 2M)
RUN printf "upload_max_filesize=32M\npost_max_size=64M\n" > "$PHP_INI_DIR/conf.d/uploads.ini"
# keep container env vars (e.g. SESSION_LIFETIME_DAYS) visible to php-fpm workers
RUN printf "[www]\nclear_env = no\n" > /usr/local/etc/php-fpm.d/zz-env.conf

COPY docker/nginx.conf /etc/nginx/nginx.conf
COPY docker/supervisord.conf /etc/supervisord.conf

WORKDIR /var/www/html

# Copy PHP backend code
COPY src/ ./src/
COPY public/index.php ./public/
COPY public/logo.png ./public/
COPY router.php ./

# Copy composer dependencies
COPY --from=composer-builder /var/www/html/vendor ./vendor

# Copy built Angular frontend (dist includes browser/ and root files)
COPY --from=frontend-builder /app/dist/mini-kassenbuch/browser ./public/browser
COPY --from=frontend-builder /app/dist/mini-kassenbuch/*.json ./public/

# Create data directory and set permissions
RUN mkdir -p data/documents && \
    chmod 755 data && \
    chmod 755 data/documents && \
    chown -R www-data:www-data data && \
    mkdir -p vendor/mpdf/mpdf/tmp/mpdf && \
    chown -R www-data:www-data vendor/mpdf/mpdf/tmp

# Log the PHP version on container startup
COPY docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh
RUN chmod +x /usr/local/bin/docker-entrypoint.sh
ENTRYPOINT ["docker-entrypoint.sh"]
EXPOSE 80
CMD ["supervisord", "-c", "/etc/supervisord.conf"]
