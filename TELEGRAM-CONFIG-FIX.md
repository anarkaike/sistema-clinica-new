# 🔧 CONFIGURAÇÃO CORRETA DO TELEGRAM

## Problema Identificado
O token no seu .env não está correto. Você precisa usar o token real do seu bot.

## Passos para Corrigir:

### 1. Editar o arquivo .env
```bash
nano /root/projects/dev/sistema-clinica-new/.env
```

### 2. Localizar e substituir as variáveis:
```bash
# Substitua estas linhas:
TELEGRAM_BOT_TOKEN=your_teleg...
TELEGRAM_CHAT_ID=123456789

# Por estas (com valores reais):
TELEGRAM_BOT_TOKEN=8293088935:AAG_QpNy9l5c7SXBZBd5-C_vpFiZGO-3CVI
TELEGRAM_CHAT_ID=SEU_CHAT_ID_AQUI
```

### 3. Obter o Chat ID Correto:
1. **Envie uma mensagem para seu bot no Telegram**
2. Use este comando para obter o chat_id:
```bash
curl -s "https://api.telegram.org/bot8293088935:AAG_QpNy9l5c7SXBZBd5-C_vpFiZGO-3CVI/getUpdates" | jq '.result[-1].message.chat.id'
```

### 4. Após configurar:
```bash
# Testar novamente
node scripts/openhands-bot.js
```

## Importante:
- O token `8293088935:AAG_QpNy9l5c7SXBZBd5-C_vpFiZGO-3CVI` parece ser um user_id, não um bot token
- Bot tokens geralmente começam com números longos seguidos por ":"
- Formato correto: `123456789:ABCdefGHIjklMNOpqrsTUVwxyz`

## Como Obter um Token Correto:
1. Fale com @BotFather no Telegram
2. Envie /newbot
3. Siga as instruções
4. Copie o token fornecido pelo BotFather
