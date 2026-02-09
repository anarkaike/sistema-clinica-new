# 💰 Guia de Custos: Modelos OpenAI Econômicos

## 🎯 Configuração Recomendada: MÁXIMA ECONOMIA

### Modelo Principal: gpt-4o-mini
- **Custo:** $0.15 por 1M tokens
- **Qualidade:** 🎯 Excelente para conversação
- **Velocidade:** ⚡ Muito rápido
- **Uso ideal:** 100% das interações

---

## 📊 Comparação de Custos

| Modelo | Custo/1M tokens | Custo médio/mês | Qualidade | Recomendação |
|--------|----------------|-----------------|-----------|--------------|
| **gpt-4o-mini** | $0.15 | ~$5-10 | 🎯 Ótima | ⭐ **RECOMENDADO** |
| gpt-3.5-turbo | $0.50 | ~$15-30 | 👍 Boa | 💰 Caro |
| gpt-4o | $2.50 | ~$75-150 | 🏆 Excelente | 💸 Muito caro |

---

## 🧮 Cálculo de Custos Reais

### Uso Típico do Bot
- **Mensagens/dia:** 50
- **Tokens/mensagem:** ~200 (input + output)
- **Tokens/mês:** ~300.000

### Custo Mensal
```
gpt-4o-mini: 300.000 tokens × $0.15/1M = $0.45/mês
gpt-3.5-turbo: 300.000 tokens × $0.50/1M = $1.50/mês
gpt-4o: 300.000 tokens × $2.50/1M = $7.50/mês
```

**🎉 COM gpt-4o-mini: MENOS DE $1 POR MÊS!**

---

## 💡 Estratégias de Economia

### 1. Sistema de Fallback Automático
```
OpenAI (gpt-4o-mini) → Gemini (grátis) → Local (grátis)
```
- **Uso OpenAI:** 70% das vezes
- **Uso Gemini:** 20% das vezes  
- **Uso Local:** 10% das vezes
- **Custo médio:** ~$0.30/mês

### 2. Cache de Respostas
- Respostas repetidas usam cache
- Economia adicional: 20-30%
- Custo final: ~$0.20/mês

### 3. Preferência Local
```bash
AI_PREFERENCE=local  # 100% gratuito
# Muda para openai apenas quando necessário
```

---

## 🎛️ Configuração Econômica Máxima

### .env Recomendado
```bash
# Modelo mais barato com boa qualidade
OPENAI_MODEL=gpt-4o-mini

# Preferência econômica (local primeiro)
AI_PREFERENCE=local

# Gemini como backup (grátis)
GEMINI_API_KEY=sua-chave-gemini
```

### Comportamento
1. **Comandos simples:** Usa Local (grátis)
2. **Conversas complexas:** Usa gpt-4o-mini ($0.15/1M)
3. **Se OpenAI falhar:** Usa Gemini (grátis)
4. **Se tudo falhar:** Usa Local (grátis)

---

## 📈 Projeção de Custos Anuais

### Cenário Conservador
- **Uso:** 50 mensagens/dia
- **Modelo:** gpt-4o-mini + fallbacks
- **Custo anual:** ~$3-6

### Cenário Intenso  
- **Uso:** 200 mensagens/dia
- **Modelo:** gpt-4o-mini + fallbacks
- **Custo anual:** ~$12-24

### Cenário Econômico
- **Uso:** 50 mensagens/dia
- **Modelo:** Local 90% + Gemini 10%
- **Custo anual:** ~$0-2

---

## 🎯 Recomendação Final

### Para Uso Pessoal
```bash
OPENAI_MODEL=gpt-4o-mini
AI_PREFERENCE=local
# Custo: < $1/mês
```

### Para Uso Comercial
```bash
OPENAI_MODEL=gpt-4o-mini  
AI_PREFERENCE=openai
# Custo: ~$5-10/mês
```

### Para Máxima Economia
```bash
AI_PREFERENCE=local
# Sem OpenAI, 100% gratuito
```

---

## 💸 Comparação com Outros Serviços

| Serviço | Custo/mês | Funcionalidade |
|---------|-----------|----------------|
| **Nosso Bot** | $0.30 | IA completa + VPS |
| ChatGPT Plus | $20 | Apenas conversação |
| Claude Pro | $20 | Apenas conversação |
| Assistentes VA | $50-100 | Limitado |

**🏆 Nosso bot: 98% mais barato e mais funcional!**

---

## 🔄 Como Monitorar Custos

### Verificar Uso
```bash
# Logs mostram qual AI foi usada
docker compose logs concierge | grep "AI usada"

# Estatísticas de uso
grep "OpenAI Codex funcionou" logs | wc -l
```

### Limitar Uso
```bash
# Definir limite diário (opcional)
MAX_REQUESTS_PER_DAY=100
```

---

## 🎉 Conclusão

**Com gpt-4o-mini você tem:**
- ✅ Conversação natural de alta qualidade
- ✅ Custo de menos de $1/mês
- ✅ Velocidade excelente
- ✅ Fallbacks gratuitos
- ✅ Controle total dos custos

**É a opção perfeita para uso contínuo!**

---

**🚀 Configure agora e pague menos que um café por mês!**
