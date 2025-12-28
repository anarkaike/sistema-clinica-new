#!/bin/bash

# Configurações
MAX_WORKERS=4
NODE_OPTIONS="--max-old-space-size=4096"

# Função para obter arquivos alterados
get_changed_test_files() {
  # Verifica se há parâmetro com o commit de referência
  local base_commit="${1:-HEAD~1}"

  # Obtém arquivos alterados que são testes
  local changed_files=$(git diff --name-only --relative --diff-filter=AMR "$base_commit" HEAD |
    grep -E '.*\.(spec|test)\.(ts|js|vue)$' |
    grep -v 'node_modules' |
    sort -u)

  echo "$changed_files"
}

# Função para executar testes
execute_tests() {
  local files=$1

  if [ -z "$files" ]; then
    echo "✅ Nenhum teste modificado encontrado."
    exit 0
  fi

  echo "🔍 Testes modificados encontrados:"
  echo "$files" | sed 's/^/  /'

  # Converte quebras de linha em espaços
  local test_files=$(echo "$files" | tr '\n' ' ')

  echo "\n🚀 Executando testes..."

  # Executa os testes em paralelo
  NODE_OPTIONS="$NODE_OPTIONS" npx vitest run $test_files \
    --no-isolate \
    --threads $MAX_WORKERS \
    --silent \
    --no-coverage \
    --passWithNoTests \
    --bail 1

  local exit_code=$?

  if [ $exit_code -eq 0 ]; then
    echo "\n✅ Todos os testes passaram!"
  else
    echo "\n❌ Alguns testes falharam."
  fi

  exit $exit_code
}

# Verifica se está em um repositório git
if ! git rev-parse --is-inside-work-tree > /dev/null 2>&1; then
  echo "❌ Erro: Este não é um repositório Git."
  exit 1
fi

# Executa os testes modificados
changed_files=$(get_changed_test_files "$1")
execute_tests "$changed_files"
