# 🌍 Sistema de Tradução i18n - Guia Rápido

> **Sistema completo de gerenciamento de traduções multi-idioma**

## 🚀 Uso Rápido

### Problema: Encontrei texto literal na interface (ex: "sales.titlePage")

```bash
# Solução completa em 4 comandos:
node scripts/find-missing-i18n-keys.js
node scripts/add-all-missing-keys.js
node scripts/translate-placeholders-to-pt.js
node scripts/complete-translations.js
```

### Problema: Adicionei novas chaves em pt-BR.ts

```bash
# Propagar para todos os idiomas:
node scripts/complete-translations.js
```

### Validação

```bash
# Sempre valide após mudanças:
node scripts/check-messages-translations.js
```

## 📚 Scripts Disponíveis

| Script | Função | Quando Usar |
|--------|--------|-------------|
| `check-messages-translations.js` | Valida consistência entre idiomas | Após qualquer mudança |
| `find-missing-i18n-keys.js` | Detecta chaves usadas mas não traduzidas | Quando encontrar texto literal |
| `add-all-missing-keys.js` | Adiciona chaves faltantes automaticamente | Após detectar chaves faltantes |
| `translate-placeholders-to-pt.js` | Traduz placeholders para português | Após adicionar chaves |
| `complete-translations.js` | Sincroniza todos os idiomas | **SEMPRE** após modificar traduções |

## 🎯 Idiomas Suportados

- 🇧🇷 `pt-BR` - Português (Brasil) - **Idioma fonte**
- 🇺🇸 `en-US` - English (United States)
- 🇪🇸 `es-ES` - Español (España)
- 🇩🇪 `de-DE` - Deutsch (Deutschland)
- 🇫🇷 `fr-FR` - Français (France)
- 🇮🇹 `it-IT` - Italiano (Italia)
- 🇯🇵 `ja-JP` - 日本語 (日本)
- 🇨🇳 `zh-CN` - 中文 (中国)

## ⚡ Fluxos Comuns

### 1. Correção de Chaves Faltantes (Mais Comum)

```bash
# Detectar
node scripts/find-missing-i18n-keys.js

# Corrigir
node scripts/add-all-missing-keys.js
node scripts/translate-placeholders-to-pt.js
node scripts/complete-translations.js

# Validar
node scripts/check-messages-translations.js
```

### 2. Adicionar Nova Feature com Textos

```bash
# 1. Adicione as chaves em pt-BR.ts manualmente
# 2. Propague para todos os idiomas
node scripts/complete-translations.js

# 3. Valide
node scripts/check-messages-translations.js
```

### 3. Auditoria Periódica

```bash
# Verificar se há chaves usadas mas não traduzidas
node scripts/find-missing-i18n-keys.js

# Se encontrar problemas, siga o Fluxo 1
```

## 📖 Documentação Completa

Consulte: `node_modules/ai-agent-ide-context-sync/modules/core/i18n/instruction.md`

## 🐛 Troubleshooting

### ❌ Chave aparece literal na interface

```bash
node scripts/find-missing-i18n-keys.js
node scripts/add-all-missing-keys.js
node scripts/translate-placeholders-to-pt.js
node scripts/complete-translations.js
```

### ❌ Idiomas com chaves diferentes

```bash
node scripts/complete-translations.js
```

### ❌ Muitos placeholders em inglês

```bash
node scripts/translate-placeholders-to-pt.js
node scripts/complete-translations.js
```

## ⚠️ Regras Importantes

1. **pt-BR é a fonte de verdade** - Sempre adicione novas chaves lá primeiro
2. **Nunca edite múltiplos idiomas manualmente** - Use os scripts
3. **Sempre valide após mudanças** - Execute `check-messages-translations.js`
4. **Preserve placeholders** - Mantenha `{name}`, `{count}`, etc.
5. **Mantenha termos técnicos** - API, Dashboard, Email permanecem em inglês

## 📊 Status Atual

- **Total de chaves:** 2.176
- **Idiomas:** 8
- **Cobertura:** 100% ✅
- **Última sincronização:** 2026-01-10

---

**Para mais detalhes:** `node_modules/ai-agent-ide-context-sync/modules/core/i18n/instruction.md`
