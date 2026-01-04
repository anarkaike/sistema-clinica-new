# 🆔 Identidades (.ai-doc/data/identity)

> Fonte da verdade para personas de IA e associação com desenvolvedores.

---

## 📂 Estrutura
- `identities.json` → banco ativo/arquivado.
- `legacy/` → fichas antigas (somente referência histórica).
- `../live-state/presence.json` → estado atual (identidade + dev + horário).
- `../../docs/10--tasks/11--coffe-break/identifications/` → fichas Markdown públicas.

---

## 🔧 Como registrar uma nova identidade
1. **Adicionar ao banco**
   ```json
   {
     "persona": "AI-NOME",
     "dev": "Pessoa",
     "theme": "Tema ou referência",
     "registered_at": "YYYY-MM-DDTHH:MM:SSZ",
     "status": "active"
   }
   ```
2. **Criar ficha pública**
   - Copie um template de identificação para `docs/10--tasks/11--coffe-break/identifications/AI-NOME.md`.
3. **Atualizar presence**
   - Ajuste `.ai-doc/data/live-state/presence.json` ou execute o workflow de greeting.
4. **Rodar validação**
   ```bash
   node .ai-doc/kernel/scripts/system/validate-identities.js
   ```

---

## ♻️ Arquivamento
1. Mover o objeto do array `active` para `archived` em `identities.json`.
2. Atualizar `status` para `archived`.
3. Opcional: mover ficha para `legacy/` (ou manter para histórico público).

---

## ✅ Checklist rápido
- [ ] `identities.json` atualizado
- [ ] Ficha em `identifications/`
- [ ] `presence.json` sincronizado
- [ ] Script de validação executado sem erros
- [ ] Greeting protocol rodado quando iniciar nova sessão
