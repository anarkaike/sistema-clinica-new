# 🏥 Sistema Clínica - Ambiente de Desenvolvimento

## 📋 Informações do Projeto

- **Repositório:** https://github.com/anarkaike/sistema-clinica-new
- **Ambiente:** Desenvolvimento (`dev/`)
- **Framework:** Laravel + Vue.js + Vite
- **Node.js:** v22.22.0

## 🚀 Setup do Ambiente

### 1. Dependências Instaladas
```bash
npm install  # ✅ Concluído
```

### 2. Scripts Principais
- `npm run dev` - Servidor de desenvolvimento
- `npm run build` - Build para produção
- `npm run test` - Suite de testes
- `npm run test:e2e` - Testes E2E (Playwright)

### 3. Scripts AI Context Sync
- `npm run ai:status` - Status do AI Context
- `npm run ai:build` - Build das instruções AI
- `npm run ai:sync` - Sincronização de contexto

## 🔧 Configurações Especiais

### AI Agent Context Sync Integration
O projeto já possui integração com `ai-agent-ide-context-sync`:
- **Versão:** ^2.0.4 (package.json)
- **Link Global:** Usando versão de desenvolvimento linkada
- **Scripts:** Vários comandos `ai:*` disponíveis

### Testes Automatizados
- **Unit Tests:** Vitest
- **E2E Tests:** Playwright + Cypress
- **Coverage:** Relatórios disponíveis

## 📁 Estrutura de Arquivos Principais

```
sistema-clinica-new/
├── resources/js/          # Frontend Vue.js
├── app/                  # Backend Laravel
├── tests/                # Testes automatizados
├── scripts/              # Scripts utilitários
└── .ai-doc/             # Configurações AI Context
```

## 🔄 Próximos Passos

1. **Configurar variáveis de ambiente** (`.env`)
2. **Setup do banco de dados** Laravel
3. **Executar testes iniciais**
4. **Configurar AI Context Sync**

---
*Projeto clonado em: $(date)*
