FROM php:8.2-apache

# Installer extensions PHP nécessaires
RUN apt-get update && apt-get install -y --no-install-recommends libpq-dev unzip git && rm -rf /var/lib/apt/lists/*
RUN docker-php-ext-install pdo pdo_pgsql pgsql
# Activer mod_rewrite
RUN a2enmod rewrite

# Copier le code source
COPY src/ /var/www/html/

# Droits
RUN chown -R www-data:www-data /var/www/html

EXPOSE 80

