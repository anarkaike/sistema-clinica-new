# Quick Start - AI-Doc Kernel

> 🍞 **Caminho**: [Home](../README.md) > [Docs](../docs/README.md) > Quick Start

## 🎯 Objetivo
Em 10 minutos você estará criando tasks e usando o kernel como um agente IA ou desenvolvedor humano.

---

## 1️⃣ Setup (2 min)

### Instalação
```bash
# Clone o repositório (se ainda não fez)
git clone <repo-url>
cd sistema-clinica-new

# Instale dependências
npm install
```

### Verificar IDs disponíveis
```bash
npm run ai:list-ids
```
> **O que você verá**: Painel com identidades disponíveis (ex: AI-JIRAYA, AI-LUMINA, etc.)

---

## 2️⃣ Criar Primeira Task (3 min)

### Escolher identidade
> Pergunte ao usuário qual identidade usar ou reutilize uma existente.

### Criar task
```bash
npm run ai:create-task --title="Minha primeira task"
```
> Siga o wizard interativo para definir:
> - Tipo (feature, bug-fix, analysis)
> - Prioridade
> - Descrição
> - Sprint (opcional)

---

## 3️⃣ Comandos Úteis (3 min)

### Listar tasks disponíveis
```bash
npm run ai:task:available
```

### Ver sprint ativa
```bash
npm run ai:sprint:active
```

### Validar estrutura
```bash
npm run ai:lint
```

### Buscar conteúdo
```bash
npm run ai:search "termo"
```

### Dashboard (se disponível)
```bash
npm run ai:dashboard
```

---

## 4️⃣ Troubleshooting (2 min)

### Problema: Permissão negada no Docker
```bash
# Use o wrapper com grupo docker
sg docker -c "docker compose up -d"
```

### Problema: Task não aparece
```bash
# Verifique se está na pasta correta
ls .ai-doc/data/tasks/33--in-dev/

# Valide estrutura
npm run ai:validate-tasks
```

### Problema: Comando npm não encontrado
```bash
# Verifique instalação do Node.js
node --version
npm --version

# Reinstale se necessário
npm install
```

---

## 🎉 Parabéns!

Você agora está pronto para:
- ✅ Criar e gerenciar tasks
- ✅ Usar comandos do kernel
- ✅ Seguir o fluxo de trabalho completo

### Próximos Passos
1. Explore a documentação em `docs/`
2. Verifique tasks em `.ai-doc/data/tasks/`
3. Comece a desenvolver!

---

## Recursos Adicionais

- [Kernel (.ai-doc)](../.ai-doc/README.md) – Visão geral e comandos do kernel
- [Gestão de Tasks](../.ai-doc/data/tasks/README.md) – Fluxo completo
- [Templates](../.ai-doc/ai-modules/___templates/assets/README.md) – Modelos padronizados (SSoT)
- [QA Lint](../.ai-doc/ai-modules/___analysis/tools/tool--qa-lint.md) – Como rodar e interpretar o relatório em `.ai-doc/data/reports/lint-report.md`

---

## Precisa de Ajuda?

Use o comando de busca:
```bash
npm run ai:search "problema que estou enfrentando"
```

Ou consulte a documentação completa em `docs/`.

---

<small>Quick Start atualizado em 2026-01-02 por AI-JIRAYA</small>
