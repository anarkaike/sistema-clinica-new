# Tradução: fr-FR (French (France))

## 📋 Instruções para IA do Windsurf

Este diretório contém **20 chunks** com **990 chaves** para traduzir de **Português (Brasil)** para **French (France)**.

### ✅ Regras de Tradução:

1. **PRESERVE** todos os placeholders: `{count}`, `{name}`, `{date}`, etc.
2. **PRESERVE** tags HTML se presentes
3. **Mantenha** termos técnicos em inglês quando apropriado (API, Dashboard, Email)
4. **Use** terminologia médica/clínica padrão do idioma alvo
5. **Mantenha** o mesmo nível de formalidade
6. **NÃO altere** as chaves (keys), apenas os valores (values)

### 🤖 Como traduzir:

Para cada arquivo `chunk-XXX.json`:

1. Leia o objeto `translations`
2. Traduza TODOS os valores para French (France)
3. Salve como `chunk-XXX-translated.json` com a mesma estrutura:

```json
{
  "locale": "fr-FR",
  "languageName": "French (France)",
  "chunkNumber": 1,
  "totalChunks": 20,
  "keysInChunk": 50,
  "translations": {
    "key1": "translated value 1",
    "key2": "translated value 2"
  }
}
```

### 🚀 Após traduzir todos os chunks:

Execute:
```bash
node scripts/apply-final-translations.js fr-FR
```
