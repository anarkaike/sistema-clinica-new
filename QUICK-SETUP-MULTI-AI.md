# ⚡ Quick Setup: Multi-AI System

## 🎯 Configure em 2 Minutos

### 1. Copiar .env
```bash
cd /root/projects/concierge
cp .env.example .env
```

### 2. Editar .env
```bash
nano .env
```

### 3. Adicionar suas API Keys
```bash
# OpenAI (opcional, mas recomendado)
OPENAI_API_KEY=sk-sua-chave-openai-aqui

# Gemini (opcional, como fallback)
GEMINI_API_KEY=AIzaSuaChaveGeminiAqui

# Preferência (opcional)
AI_PREFERENCE=openai  # ou gemini, ou local
```

### 4. Reiniciar
```bash
docker compose restart concierge
```

### 5. Testar
```bash
# Mande "oi" para @JunioDevIA_bot
# Veja os logs: docker compose logs concierge --tail=10
```

---

## 🔧 Opções de Configuração

### Econômico (Recomendado)
```bash
AI_PREFERENCE=gemini
GEMINI_API_KEY=AIza...
# Custo: ~50% mais barato que OpenAI
```

### Máxima Qualidade
```bash
AI_PREFERENCE=openai
OPENAI_API_KEY=sk-...
# Melhor compreensão, mas mais caro
```

### Gratuito (Sem APIs)
```bash
AI_PREFERENCE=local
# Sem custos, 100% funcional
```

---

## 📊 Verificar Funcionamento

### Ver Logs
```bash
docker compose logs concierge | grep "Tentando"
# Deve mostrar qual AI está sendo usada
```

### Teste de Fallback
```bash
# Remova OPENAI_API_KEY do .env
# Reinicie e veja se cai para Gemini/Local
```

---

**🚀 Sistema pronto em 2 minutos!**
