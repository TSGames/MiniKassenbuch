# build composer dependencies
FROM php:8.5-cli-bookworm as composer-builder

RUN apt-get update && apt-get install -y git zip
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

# build the final release container
FROM php:8.5-apache-bookworm

# fail the build if the base image does not provide the minimum PHP version
RUN php -r 'exit(version_compare(PHP_VERSION, "8.5.12", ">=") ? 0 : 1);'

RUN a2enmod rewrite
RUN apt-get update && apt-get install -y libzip-dev zip zlib1g zlib1g-dev libpng-dev ghostscript
RUN docker-php-ext-configure gd
RUN docker-php-ext-install zip
RUN mv "$PHP_INI_DIR/php.ini-production" "$PHP_INI_DIR/php.ini"
# allow photos of receipts (default is 2M)
RUN printf "upload_max_filesize=32M\npost_max_size=64M\n" > "$PHP_INI_DIR/conf.d/uploads.ini"

ENV APACHE_DOCUMENT_ROOT /var/www/html/public
RUN sed -ri -e 's!/var/www/html!${APACHE_DOCUMENT_ROOT}!g' /etc/apache2/sites-available/*.conf
RUN sed -ri -e 's!/var/www/!${APACHE_DOCUMENT_ROOT}!g' /etc/apache2/apache2.conf /etc/apache2/conf-available/*.conf

WORKDIR /var/www/html

# Copy PHP backend code
COPY src/ ./src/
COPY public/index.php ./public/
COPY public/.htaccess ./public/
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
CMD ["apache2-foreground"]
