#!/bin/bash
echo "=========================================="
echo "🛠️  Corrigindo ambiente PHP/Composer..."
echo "=========================================="

# 1. Backup do arquivo .profile
if [ -f ~/.profile ]; then
    cp ~/.profile ~/.profile.bak_$(date +%s)
    echo "✅ Backup de ~/.profile criado."
    
    # 2. Remove linhas do MAMP do .profile
    sed -i '' '/MAMP/d' ~/.profile
    echo "✅ Referências ao MAMP removidas de ~/.profile."
else
    echo "ℹ️  Arquivo ~/.profile não encontrado (ok)."
fi

# 3. Tenta remover do .zshrc (caso exista algo lá)
if [ -f ~/.zshrc ]; then
    cp ~/.zshrc ~/.zshrc.bak_$(date +%s)
    sed -i '' '/MAMP/d' ~/.zshrc
    echo "✅ Varredura em ~/.zshrc concluída."
fi

# 4. Remove aliases da sessão atual (se possível)
echo "ℹ️  Tentando limpar aliases..."
unalias php 2>/dev/null
unalias composer 2>/dev/null
unalias pear 2>/dev/null
unalias pecl 2>/dev/null

echo "=========================================="
echo "🎉 SUCESSO! O ambiente foi limpo."
echo ""
echo "👉 Para aplicar as mudanças:"
echo "1. Feche TODAS as janelas do terminal."
echo "2. Abra um novo terminal."
echo "3. Digite 'which php' para confirmar (deve ser /opt/homebrew/bin/php)."
echo "=========================================="
