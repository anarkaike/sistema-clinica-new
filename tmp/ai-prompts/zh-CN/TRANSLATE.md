# Tradução Automática: zh-CN (Chinese Simplified (China))

## Instruções

Este diretório contém 19 arquivos JSON com chaves i18n para traduzir de Português (Brasil) para Chinese Simplified (China).

### Para cada arquivo chunk-XXX.json:

1. Leia o arquivo
2. Traduza TODOS os valores do objeto `translations`
3. Salve o resultado em `chunk-XXX-translated.json`

### Regras de Tradução:

- ✅ Preserve TODOS os placeholders: `{count}`, `{name}`, `{date}`, etc.
- ✅ Preserve tags HTML se presentes
- ✅ Mantenha termos técnicos em inglês quando apropriado (API, Dashboard, Email)
- ✅ Use terminologia médica/clínica padrão do idioma alvo
- ✅ Mantenha o mesmo nível de formalidade
- ❌ NÃO altere as chaves (keys), apenas os valores (values)

### Formato de Saída:

```json
{
  "sourceLanguage": "pt-BR",
  "targetLanguage": "zh-CN",
  "targetLanguageName": "Chinese Simplified (China)",
  "chunkNumber": 1,
  "totalChunks": 19,
  "keysInChunk": 100,
  "translations": {
    "key1": "translated value 1",
    "key2": "translated value 2",
    ...
  }
}
```

### Comando para aplicar traduções:

Após traduzir todos os chunks, execute:
```bash
node scripts/apply-chunk-translations.js zh-CN
```
