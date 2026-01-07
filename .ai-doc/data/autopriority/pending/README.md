# Pending AutoPriority Criteria
Este diretório armazena critérios sugeridos (drafts) aguardando confirmação humana. Cada arquivo `.json` possui a estrutura completa de um critério:

```json
{
  "id": "nome_sugerido",
  "description": "Explicação",
  "condition": { ... },
  "weight": 0,
  "status": "pending",
  "history": [ { ... } ]
}
```

Para aprovar: `npm run ai:auto-priority:apply -- --file pending/<arquivo>.json`.
