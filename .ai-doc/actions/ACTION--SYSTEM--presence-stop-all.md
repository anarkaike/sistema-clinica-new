---
type: action
---

# 🛑 Action: Encerrar Todas as Presenças Ativas

> **ID**: `ACTION--SYSTEM--presence-stop-all.md`  
> **Contexto**: Reinicializar o radar de presença quando múltiplas IDEs/agentes permanecerem ativos após handoff ou quando for necessário garantir um estado limpo antes de uma operação crítica.  
> **Gatilhos**:  
> - Final de dia / manutenção.  
> - Handoff coletivo.  
> - Antes de rodar auditorias ou scripts que dependem de `contexts/presence/`.

---

## ✅ Pré-requisitos

1. Verifique se não há operações em andamento que dependam das presenças atuais.  
2. Garanta que qualquer handoff relevante foi registrado na task/logbook antes de prosseguir.

---

## ⚙️ Execução

Escolha **uma** das superfícies abaixo:

### Via npm
```bash
npm run ai:presence:stop-all
```

### Via Composer
```bash
composer ai-presence-stop-all
```

Ambos os comandos invocam:
```bash
node .ai-doc/scripts/system/presence.js stop --all
```

---

## 📦 Pós-execução

1. Confirme o log `🛑 Presenças finalizadas em massa: N` no terminal.  
2. Execute `npm run ai:presence -- clean --max-age-hours 24` se quiser limpar arquivos obsoletos.  
3. Atualize o logbook ou a task ativa com uma nota indicando que o reset foi feito (inclua horário e motivo).

---

## 🧾 Histórico

| Data       | Autor              | Descrição                                   |
| ---------- | ------------------ | ------------------------------------------- |
| 2025-12-30 | AI-DOC-ARQUITETO   | Criação da ação e comandos npm/composer.    |
