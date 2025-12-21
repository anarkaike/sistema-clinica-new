#!/bin/bash

# Script para selecionar arquivo .env e executar fresh + seeds
# Permite recriar bases de dados de ambientes remotos usando variáveis locais

set -e

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Função para exibir mensagem de erro
error() {
    echo -e "${RED}❌ Erro: $1${NC}" >&2
}

# Função para exibir mensagem de sucesso
success() {
    echo -e "${GREEN}✅ $1${NC}"
}

# Função para exibir mensagem de informação
info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

# Função para exibir mensagem de aviso
warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

# Verificar se estamos no diretório raiz do projeto
if [ ! -f "artisan" ]; then
    error "Este script deve ser executado no diretório raiz do projeto Laravel"
    exit 1
fi

# Fazer backup do .env original (será restaurado no final)
ORIGINAL_ENV_BACKUP=""
if [ -f ".env" ]; then
    ORIGINAL_ENV_BACKUP=".env.original.backup.$(date +%Y%m%d_%H%M%S)"
    cp .env "$ORIGINAL_ENV_BACKUP"
    success "Backup do .env original criado: $ORIGINAL_ENV_BACKUP"
else
    warning "Arquivo .env não encontrado. Será criado um novo."
fi

# Varrer dinamicamente todos os arquivos .env* disponíveis
# Excluir apenas: backups e examples
ENV_FILES=()
for file in .env*; do
    # Verificar se é arquivo (não diretório) e se existe
    if [ -f "$file" ]; then
        # Excluir apenas backups e examples
        if [[ ! "$file" =~ ^\.env\.(backup|original\.backup|example) ]]; then
            ENV_FILES+=("$file")
        fi
    fi
done

# Ordenar array (colocar .env primeiro, depois os outros)
IFS=$'\n' sorted=($(sort <<<"${ENV_FILES[*]}"))
unset IFS
ENV_FILES=()
# Adicionar .env primeiro se existir
if [[ " ${sorted[@]} " =~ " .env " ]]; then
    ENV_FILES+=(".env")
fi
# Adicionar os outros arquivos
for file in "${sorted[@]}"; do
    if [[ "$file" != ".env" ]]; then
        ENV_FILES+=("$file")
    fi
done

# Verificar se há arquivos .env disponíveis
if [ ${#ENV_FILES[@]} -eq 0 ]; then
    error "Nenhum arquivo .env alternativo encontrado. Crie pelo menos um arquivo .env.*"
    # Restaurar .env original se existir
    if [ -n "$ORIGINAL_ENV_BACKUP" ] && [ -f "$ORIGINAL_ENV_BACKUP" ]; then
        cp "$ORIGINAL_ENV_BACKUP" .env
        rm "$ORIGINAL_ENV_BACKUP"
    fi
    exit 1
fi

# Função para extrair informações chave de um arquivo .env
get_env_info() {
    local env_file="$1"
    local info_parts=()
    
    # APP_ENV
    if grep -q "^APP_ENV=" "$env_file" 2>/dev/null; then
        local app_env=$(grep "^APP_ENV=" "$env_file" | cut -d '=' -f2 | tr -d '"' | tr -d "'" | xargs)
        if [ -n "$app_env" ]; then
            info_parts+=("ENV:$app_env")
        fi
    fi
    
    # APP_DEBUG
    if grep -q "^APP_DEBUG=" "$env_file" 2>/dev/null; then
        local app_debug=$(grep "^APP_DEBUG=" "$env_file" | cut -d '=' -f2 | tr -d '"' | tr -d "'" | xargs)
        if [ -n "$app_debug" ]; then
            info_parts+=("DEBUG:$app_debug")
        fi
    fi
    
    # DB_HOST
    local db_host=""
    if grep -q "^DB_HOST=" "$env_file" 2>/dev/null; then
        db_host=$(grep "^DB_HOST=" "$env_file" | cut -d '=' -f2 | tr -d '"' | tr -d "'" | xargs)
    fi
    
    # DB_DATABASE
    local db_database=""
    if grep -q "^DB_DATABASE=" "$env_file" 2>/dev/null; then
        db_database=$(grep "^DB_DATABASE=" "$env_file" | cut -d '=' -f2 | tr -d '"' | tr -d "'" | xargs)
    fi
    
    # Combinar host e database
    if [ -n "$db_host" ] && [ -n "$db_database" ]; then
        info_parts+=("DB:$db_host/$db_database")
    elif [ -n "$db_database" ]; then
        info_parts+=("DB:$db_database")
    fi
    
    # Juntar todas as informações
    if [ ${#info_parts[@]} -gt 0 ]; then
        echo "($(IFS=,; echo "${info_parts[*]}"))"
    fi
}

# Exibir menu de opções
echo ""
info "═══════════════════════════════════════════════════════════"
info "  Seleção de Ambiente para Fresh Database"
info "═══════════════════════════════════════════════════════════"
echo ""

echo "Arquivos .env disponíveis:"
echo ""
for i in "${!ENV_FILES[@]}"; do
    env_file="${ENV_FILES[$i]}"
    env_info=$(get_env_info "$env_file")
    if [ -n "$env_info" ]; then
        echo "  $((i + 1)). $env_file $env_info"
    else
        echo "  $((i + 1)). $env_file"
    fi
done
echo "  0. Cancelar"
echo ""

# Solicitar seleção do usuário
read -p "Selecione o arquivo .env a usar (0 para cancelar): " SELECTION

# Validar seleção
if ! [[ "$SELECTION" =~ ^[0-9]+$ ]]; then
    error "Seleção inválida. Use apenas números."
    exit 1
fi

if [ "$SELECTION" -eq 0 ]; then
    info "Operação cancelada pelo usuário."
    exit 0
fi

if [ "$SELECTION" -lt 1 ] || [ "$SELECTION" -gt ${#ENV_FILES[@]} ]; then
    error "Seleção inválida. Escolha um número entre 1 e ${#ENV_FILES[@]}"
    exit 1
fi

# Obter arquivo selecionado
SELECTED_ENV="${ENV_FILES[$((SELECTION - 1))]}"

# Se selecionou o próprio .env, não precisa fazer backup/restauração
USE_TEMP_ENV=true
if [ "$SELECTED_ENV" = ".env" ]; then
    USE_TEMP_ENV=false
    # Remover backup já que não vamos usar
    if [ -n "$ORIGINAL_ENV_BACKUP" ] && [ -f "$ORIGINAL_ENV_BACKUP" ]; then
        rm "$ORIGINAL_ENV_BACKUP"
        ORIGINAL_ENV_BACKUP=""
    fi
fi

# Confirmar ação
echo ""
warning "⚠️  ATENÇÃO: Esta operação irá:"
warning "   1. Usar o arquivo: $SELECTED_ENV"
if [ "$USE_TEMP_ENV" = true ]; then
    warning "   2. Restaurar o arquivo .env original ao final"
    warning "   3. Executar 'php artisan migrate:fresh --seed'"
    warning "   4. DESTRUIR TODOS OS DADOS EXISTENTES NO BANCO DE DADOS"
else
    warning "   2. Executar 'php artisan migrate:fresh --seed'"
    warning "   3. DESTRUIR TODOS OS DADOS EXISTENTES NO BANCO DE DADOS"
fi
echo ""
read -p "Deseja continuar? (digite 'sim' para confirmar): " CONFIRM

if [ "$CONFIRM" != "sim" ]; then
    info "Operação cancelada."
    # Restaurar .env original se existir
    if [ -n "$ORIGINAL_ENV_BACKUP" ] && [ -f "$ORIGINAL_ENV_BACKUP" ]; then
        cp "$ORIGINAL_ENV_BACKUP" .env
        rm "$ORIGINAL_ENV_BACKUP"
    fi
    exit 0
fi

# Copiar arquivo .env selecionado temporariamente (se não for o próprio .env)
if [ "$USE_TEMP_ENV" = true ]; then
    info "Copiando $SELECTED_ENV para .env (temporário)..."
    cp "$SELECTED_ENV" .env
    success "Arquivo .env atualizado temporariamente!"
else
    info "Usando arquivo .env atual..."
fi

# Exibir informações do ambiente
echo ""
info "═══════════════════════════════════════════════════════════"
info "  Ambiente Selecionado: $SELECTED_ENV"
info "═══════════════════════════════════════════════════════════"
echo ""

# Extrair informações relevantes do .env (se existirem)
if grep -q "APP_NAME" .env 2>/dev/null; then
    APP_NAME=$(grep "APP_NAME" .env | cut -d '=' -f2 | tr -d '"' | tr -d "'" | xargs)
    info "APP_NAME: $APP_NAME"
fi

if grep -q "APP_ENV" .env 2>/dev/null; then
    APP_ENV=$(grep "APP_ENV" .env | cut -d '=' -f2 | tr -d '"' | tr -d "'" | xargs)
    info "APP_ENV: $APP_ENV"
fi

if grep -q "DB_DATABASE" .env 2>/dev/null; then
    DB_DATABASE=$(grep "DB_DATABASE" .env | cut -d '=' -f2 | tr -d '"' | tr -d "'" | xargs)
    info "DB_DATABASE: $DB_DATABASE"
fi

echo ""

# Executar migrate:fresh --seed
info "Executando migrate:fresh --seed..."
echo ""

# Função para restaurar .env original
restore_original_env() {
    if [ "$USE_TEMP_ENV" = true ] && [ -n "$ORIGINAL_ENV_BACKUP" ] && [ -f "$ORIGINAL_ENV_BACKUP" ]; then
        info "Restaurando arquivo .env original..."
        cp "$ORIGINAL_ENV_BACKUP" .env
        rm "$ORIGINAL_ENV_BACKUP"
        success "Arquivo .env original restaurado com sucesso!"
    fi
}

# Executar migrate:fresh --seed
if php artisan migrate:fresh --seed; then
    echo ""
    success "═══════════════════════════════════════════════════════════"
    success "  Database recriada com sucesso!"
    success "═══════════════════════════════════════════════════════════"
    echo ""
    info "As credenciais dos usuários demo foram exibidas acima."
    echo ""
    
    # Sempre restaurar .env original ao final
    restore_original_env
else
    echo ""
    error "Falha ao executar migrate:fresh --seed"
    error "Verifique os logs para mais detalhes"
    
    # Restaurar .env original mesmo em caso de erro
    restore_original_env
    
    exit 1
fi

