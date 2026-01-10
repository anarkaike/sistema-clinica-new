#!/bin/bash
# Script para configurar banco de dados de testes Postgres

set -e

echo "🗄️  Configurando banco de dados de testes Postgres..."

# Verificar se Postgres está instalado
if ! command -v psql &> /dev/null; then
    echo "❌ PostgreSQL não encontrado. Instale com: brew install postgresql"
    exit 1
fi

# Verificar se Postgres está rodando
if ! pg_isready &> /dev/null; then
    echo "⚠️  PostgreSQL não está rodando. Iniciando..."
    brew services start postgresql
    sleep 2
fi

# Criar banco de testes se não existir
echo "📦 Criando banco sistema_clinica_test..."
psql -U postgres -tc "SELECT 1 FROM pg_database WHERE datname = 'sistema_clinica_test'" | grep -q 1 || \
    psql -U postgres -c "CREATE DATABASE sistema_clinica_test;"

echo "✅ Banco de testes criado/verificado!"

# Rodar migrations
echo "🔄 Executando migrations..."
php artisan migrate --env=testing --force

# Rodar seeders
echo "🌱 Executando seeders..."
php artisan db:seed --env=testing --class=InitialAccessSeeder --force
php artisan db:seed --env=testing --class=UsersDemoSeeder --force
php artisan db:seed --env=testing --class=PatientsDemoSeeder --force

echo "✅ Banco de testes configurado com sucesso!"
echo "📊 Workers paralelos habilitados: 2 (Postgres)"
