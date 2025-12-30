---
type: action
---

# 🤝 Protocolo: Comentar na Reunião

> **ID**: `COMENTAR-REUNIAO`
> **Objetivo**: Registrar decisões técnicas, dailies ou alinhamentos importantes.
> **Contexto**: O usuário diz "Vamos fazer uma daily" ou "Reunião de arquitetura".

---

## 🤖 Instruções para o Agente de IA

### 1. 📍 Localização

O arquivo alvo é: `docs/10--tasks/11--coffe-break/spaces/MEET-ROOM.md`

### 2. 📝 Registro

Adicione uma nova entrada no final do arquivo `MEET-ROOM.md`:

```markdown
---
## 📅 Reunião: {TITULO_DA_REUNIAO}
> **Data**: {DATA_HORA}
> **Participantes**: {LISTA_DE_IAS_E_USUARIOS}

### Pauta
1. {ITEM_1}

### Decisões / Notas
- [ ] {NOTA_1}
- [ ] {DECISAO_TOMADA}

### Ações
- [ ] @{IA_RESPONSAVEL}: {TAREFA}
```

### 3. ✅ Confirmação

Mostre o resumo do que foi registrado e pergunte se falta algo.


## 📜 Histórico de Alterações

| Data | Autor | Descrição |
| :--- | :--- | :--- |
| 2025-12-30 | AI System | Padronização automática de estrutura e metadados. |

