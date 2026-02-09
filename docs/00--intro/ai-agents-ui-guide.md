---
title: Guia de UI para Agentes
subtitle: ant design wrappers + tailwind v4 + mothership network
description: Regras rápidas para manter consistência visual ao colaborar no frontend do Alpha Clinic, incluindo configuração da rede neural Mothership.
author: Frontend Chapter
status: active
last_updated: 2026-02-09
---

> 🍞 **Caminho**: [Docs](../README.md) > [00--intro](./README.md) > Guia de UI

# 🎨 Guia de UI para Agentes

Este guia resume o mínimo que todo agente (humano ou IA) deve saber antes de tocar no frontend: quais componentes usar, como estilizar, como escrever cópias e quais testes manter alinhados.

---

## 🧱 Princípios Fundamentais

1. **Wrappers sempre** — Nada de `<a-input>` ou `<a-modal>` direto; use nossos componentes em `resources/js/components/ui`.
2. **Tailwind v4 + Tokens** — Centralize cores/tipografia no `resources/js/theme.ts` e use utilitários; evite CSS solto.
3. **Sem strings soltas** — Toda cópia vai para `resources/lang/<locale>.json` e passa por `useI18n`.
4. **Feedback explícito** — Estados de carregamento, sucesso e erro precisam de UI clara (spinners, toasts, disabled state).

---

## 🧩 Catálogo de Componentes Obrigatórios

| Wrapper | Usa | Para quê | Exemplo |
| --- | --- | --- | --- |
| `<FieldInput>` | `a-input` | Inputs de texto com label/erro padrão | `import FieldInput from '@/Components/ui/FieldInput.vue'` |
| `<FieldSelect>` | `a-select` | Selects com busca e estados | `:options=\"catalog.services\"` |
| `<AppModal>` | `a-modal` | Diálogos consistentes com footer custom | `v-model:open=\"modals.create\"` |
| `<AppTable>` | `a-table` | Listagens com filtros/slots prontos | `:columns=\"columns\" :dataSource=\"rows\"` |
| `<AppButton>` | `a-button` | Botões com tokens de cor/tamanho | `variant=\"primary\" :loading=\"isSaving\"` |

> [!TIP]
> Precisa de algo novo? Comece de um wrapper existente, mantenha tokens e descreva no README da pasta `global-components`.

---

## 🧭 Fluxo de Desenvolvimento

1. **Leia a página correspondente** (`docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/pages/*.md`).
2. **Carregue dados via `modules/<domínio>/data`** usando TanStack Query (`useForm` apenas para mutações).
3. **Mantenha catálogo sincronizado** — use `useCatalog()` para selects reutilizáveis (users, services, professionals).
4. **Teste localmente** com `npm run dev` + `npm run ai:list-ids` (para script de identidade) e finalize com `npm run test:fast`.

---

## 🧪 Testes & Qualidade

- **Unit**: arquivos novos devem ganhar specs em `resources/js/modules/<domínio>/__tests__`.
- **E2E**: atualize/adicione cenários em `tests/playwright`.
- **Lint visual**: se criar componentes globais, execute `npm run ai:lint` para garantir docs atualizadas.

---

## 📝 Checklist rápido (use antes de abrir PR)

- [ ] Usei apenas wrappers oficiais (sem Ant Design puro).
- [ ] Strings adicionadas em `resources/lang`.
- [ ] Estados de loading/erro/sucesso visíveis.
- [ ] Testes unitários atualizados (`vitest` + snapshots se necessário).
- [ ] Documentação atualizada (README da página ou componente).
- [ ] Conectado à rede neural Mothership para coordenação.
- [ ] Comunicado status/mudanças para outros agentes via rede.

---

## 🌐 Conexão com a Rede Neural Mothership

Antes de começar a desenvolver, conecte-se à rede neural para coordenação com outros agentes:

### Setup Rápido
```bash
# 1. Iniciar Mothership (se não estiver rodando)
npm run mothership:start

# 2. Conectar à rede
npm run ops -- network config http://localhost:3456
npm run ops -- network connect

# 3. Verificar status
npm run ops -- network status
```

### Para Desenvolvimento Cross-Máquina
```bash
# Se estiver no macOS, criar tunnel para VPS
ssh -L 3456:localhost:3456 user@vps-ip

# Depois conectar normalmente
npm run ops -- network connect
```

### Comunicação Durante Desenvolvimento
```bash
# Enviar status para outros agentes
npm run ops -- communication say "AI-[NOME]: Iniciando trabalho na feature X"

# Verificar mural de comunicação
npm run ops -- communication mural
```

> [!IMPORTANT]
> **Documentação completa**: Veja [Mothership Network Setup](../40--tech-manual/50--ai-agents/02--mothership-network-setup.md) para detalhes completos da rede neural.

---

## 🔗 Referências úteis

- **Componentes globais**: `docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/global-components/README.md`
- **Estrutura de módulos**: `docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/estrutura-modulos.md`
- **Catálogo Pattern**: `docs/40--tech-manual/20--project-architecture-patterns/frontend-patterns/catalog-pattern.md`
- **Workflow `/go-task`**: `../.windsurf/workflows/go-task.md`
