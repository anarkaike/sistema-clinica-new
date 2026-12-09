#!/usr/bin/env python3
"""
Script para adicionar chaves faltantes do pt-BR no en-US
Traduz automaticamente valores simples PT → EN
"""

import json
import re
from pathlib import Path

# Dicionário de traduções PT → EN
TRANSLATIONS = {
    # Ações
    'salvar': 'save', 'cancelar': 'cancel', 'editar': 'edit', 'excluir': 'delete',
    'criar': 'create', 'adicionar': 'add', 'remover': 'remove', 'enviar': 'send',
    'aplicar': 'apply', 'fechar': 'close', 'ver': 'view', 'visualizar': 'view',
    'analisar': 'analyze', 'confirmar': 'confirm', 'limpar': 'clear',
    'atualizar': 'update', 'sincronizar': 'sync', 'copiar': 'copy',
    'exportar': 'export', 'importar': 'import', 'restaurar': 'restore',
    'gerar': 'generate', 'buscar': 'search', 'filtrar': 'filter',
    
    # Status
    'ativo': 'active', 'inativo': 'inactive', 'pendente': 'pending',
    'confirmado': 'confirmed', 'cancelado': 'cancelled', 'concluído': 'completed',
    
    # Campos
    'nome': 'name', 'email': 'email', 'e-mail': 'email', 'telefone': 'phone',
    'endereço': 'address', 'descrição': 'description', 'título': 'title',
    'subtítulo': 'subtitle', 'imagem': 'image', 'cor': 'color', 'ícone': 'icon',
    'data': 'date', 'hora': 'time', 'valor': 'value', 'preço': 'price',
    'total': 'total', 'quantidade': 'quantity', 'status': 'status',
    
    # UI
    'carregando': 'loading', 'carregando...': 'loading...', 'filtros': 'filters',
    'ações': 'actions', 'anterior': 'previous', 'próximo': 'next',
    'página': 'page', 'de': 'of', 'todos': 'all', 'nenhum': 'none',
    'sim': 'yes', 'não': 'no', 'obrigatório': 'required',
    
    # Mensagens
    'sucesso': 'success', 'erro': 'error', 'aviso': 'warning',
    'informação': 'info', 'nenhum resultado encontrado': 'no results found',
    'nenhum registro encontrado': 'no records found',
    
    # Outros
    'usuário': 'user', 'usuários': 'users', 'paciente': 'patient',
    'pacientes': 'patients', 'procedimento': 'procedure',
    'procedimentos': 'procedures', 'configurações': 'settings',
    'relatório': 'report', 'relatórios': 'reports', 'dashboard': 'dashboard',
}

def translate_simple(text):
    """Traduz texto simples PT → EN"""
    if not isinstance(text, str):
        return text
    
    lower = text.lower().strip()
    
    # Tradução direta
    if lower in TRANSLATIONS:
        # Preservar capitalização
        if text and text[0].isupper():
            return TRANSLATIONS[lower].capitalize()
        return TRANSLATIONS[lower]
    
    # Tradução parcial
    result = text
    for pt, en in TRANSLATIONS.items():
        if pt in lower:
            result = re.sub(re.escape(pt), en, result, flags=re.IGNORECASE)
    
    return result

def load_missing_keys():
    """Carrega lista de chaves faltantes"""
    path = Path('storage/app/private/reports/missing-keys-en-US.txt')
    with open(path) as f:
        return [line.strip() for line in f if line.strip()]

def get_value_from_pt_br(key):
    """Busca valor de uma chave no pt-BR.ts"""
    pt_br_path = Path('resources/js/i18n/messages/pt-BR.ts')
    content = pt_br_path.read_text()
    
    # Extrair objeto principal
    match = re.search(r'const\s+\w+:\s*\w+\s*=\s*(\{[\s\S]*\});?\s*export', content)
    if not match:
        return None
    
    # Navegar pela estrutura
    keys = key.split('.')
    
    # Usar regex para encontrar o valor
    # Simplificado: procurar pela última chave
    last_key = keys[-1]
    pattern = rf"['\"]?{re.escape(last_key)}['\"]?\s*:\s*['\"]([^'\"]*)['\"]"
    
    value_match = re.search(pattern, content)
    if value_match:
        return value_match.group(1)
    
    return None

def add_keys_to_en_us(missing_keys):
    """Adiciona chaves faltantes ao en-US.ts"""
    en_us_path = Path('resources/js/i18n/messages/en-US.ts')
    content = en_us_path.read_text()
    
    added = 0
    skipped = 0
    
    for key in missing_keys[:100]:  # Processar primeiras 100 para teste
        pt_value = get_value_from_pt_br(key)
        
        if not pt_value:
            print(f"⏭️  {key}: valor não encontrado em pt-BR")
            skipped += 1
            continue
        
        en_value = translate_simple(pt_value)
        
        # Adicionar ao arquivo (simplificado - apenas log por enquanto)
        if en_value != pt_value:
            print(f"✅ {key}: \"{pt_value}\" → \"{en_value}\"")
            added += 1
        else:
            print(f"⏭️  {key}: \"{pt_value}\" (sem tradução)")
            skipped += 1
    
    print(f"\n📊 Resumo:")
    print(f"✅ Traduzidas: {added}")
    print(f"⏭️  Puladas: {skipped}")
    print(f"📝 Total processado: {added + skipped}")

if __name__ == '__main__':
    print("🤖 Iniciando tradução PT-BR → EN-US...\n")
    
    missing_keys = load_missing_keys()
    print(f"📝 Total de chaves faltantes: {len(missing_keys)}\n")
    
    add_keys_to_en_us(missing_keys)
