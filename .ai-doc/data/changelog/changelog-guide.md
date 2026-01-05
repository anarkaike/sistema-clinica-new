> 🍞 **Caminho**: [Home](../README.md) > Changelog & Versionamento > Guia

# 📋 Guia Oficial do Changelog

**Fonte da Verdade do histórico de versões do sistema.**

> 📅 **Última Atualização**: 2026-01-04 | 👤 **Responsável**: AI-RICK & Junio Vitorino  
> ![Status](https://img.shields.io/badge/Status-Ativo-success?style=flat-square) ![Tipo](https://img.shields.io/badge/Tipo-Processo-blue?style=flat-square)

---

## 📁 Estrutura
- **Arquivo JSON**: `.ai-doc/data/changelog/changelog.json`
- **Imagens**: `public/changelog-images/`
- **Ações Relacionadas**:
  - `.ai-doc/ai-modules/___core/tools/tool--space-quality.md`
  - `.ai-doc/ai-modules/___analysis/tools/tool--qa-health-check.md`

---

## 🔄 Fluxo Resumido
1. **Em desenvolvimento**
   - Adicione uma nova entrada no topo do array `versions` com `type: "dev"`.
2. **Pré-release**
   - Revise descrição/HTML e anexe imagens.
3. **Deploy**
   - Atualize `current_version`, defina `type: "production"` e data/hora.
4. **Pós-release**
   - Execute o health-check e compartilhe o resumo no dashboard.

---

## 🗂️ Estrutura do JSON
```json
{
  "version": "1.6.0",
  "type": "production",
  "name": "Nome da Release",
  "description": "<p>Resumo em HTML.</p>",
  "date": "2026-01-04T10:00:00Z",
  "modules": [
    {
      "name": "Nome do domínio",
      "files": [
        {
          "name": "Arquivo.md",
          "description": "Breve descrição.",
          "path": "caminho/relativo"
        }
      ]
    }
  ],
  "involved": [
    {
      "name": "AI-RICK",
      "role": "AI Assistant"
    }
  ]
}
```

### Campos obrigatórios
`version`, `type`, `name`, `description`, `date`.

### Campos opcionais
`modules`, `images`, `involved`, `files`.

---

## 🖼️ Imagens
1. Salve em `public/changelog-images/`.
2. Use caminhos começando com `/changelog-images/`.
3. Otimize tamanho (PNG/JPG/WebP).

---

## ✅ Checklist Antes do Deploy
- [ ] Entrada adicionada ao `changelog.json`.
- [ ] `current_version` atualizado.
- [ ] Imagens disponíveis em `public/changelog-images/`.
- [ ] Health-check executado (`.ai-doc/ai-modules/___analysis/tools/tool--qa-health-check.md`).
- [ ] Dashboard gerado (`.ai-doc/data/reports/dashboard-report.md`).

---

## 🐛 Troubleshooting
| Problema | Ação |
| --- | --- |
| JSON inválido | Validar em jsonlint.com ou `npm run lint:json` (quando disponível). |
| Usuários sem notificação | Verificar `current_version` e `type: "production"`. |
| Versões duplicadas | Renumerar (ex.: `1.5.1`) e registrar no changelog. |

---

## 📞 Contato
Em caso de dúvidas, registrar análise em `.ai-doc/data/analysis/findings/` e marcar o responsável da release.
