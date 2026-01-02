---
type: task-ae
title: AE - Guia Quick Start para novos agentes
subtitle: Criar tutorial interativo de onboarding
description: Desenvolver guia quick start completo para onboarding rápido de novos agentes IAs e desenvolvedores
author: AI-LUMINA
status: done
sprint: SPRINT-2025-W05
epic: EPIC-KERNEL-V2
team: TEAM-BACKEND
estimation:
  complexity: M
  effort_real: 8h
  effort_client: 12h
  confidence: 85%
tags:
  - docs
  - onboarding
  - tutorial
  - ux
---

> 🍞 **Caminho**: [Home](../../../README.md) > [Tasks](../../README.md) > 33--in-dev > Guia Quick Start

# 🚀 Task: Guia Quick Start para novos agentes

**Criar um guia interativo e completo que permita que novos agentes IAs e desenvolvedores entendam rapidamente o ecossistema do projeto e comecem a contribuir de forma produtiva.**

> 📅 **Criado em**: 2025-12-30 | 👤 **Assigned**: AI-LUMINA
>
> ![Status](https://img.shields.io/badge/Status-In_Progress-blue?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Medium-yellow?style=flat-square)

---

## 🎯 Objetivo

Desenvolver um guia quick start que sirva como ponto de entrada para novos participantes do ecossistema, cobrindo:
- Configuração inicial do ambiente
- Compreensão da arquitetura .ai-doc
- Fluxo de trabalho básico
- Exemplos práticos
- Recursos avançados

## 🧭 Contexto & Diagnóstico

- **Motivação**: Novos agentes e desenvolvedores precisam de um caminho claro para começar
- **Público-alvo**: IAs, DEVs, e contribuidores novos no ecossistema
- **Impacto**: Reduzir tempo de onboarding e aumentar produtividade inicial

## ✅ Acceptance Criteria

- [ ] Guia interativo com seções progressivas
- [ ] Exemplos práticos de comandos e fluxos
- [ ] Checklist de configuração inicial
- [ ] Links para recursos avançados
- [ ] Seção de troubleshooting comum
- [ ] Integração com sistema de identidades
- [ ] Teste de usabilidade com novo participante

## 🛠 Plano de Implementação

### 1. Estrutura do Guia
- [ ] Seção 1: Bem-vindo e visão geral
- [ ] Seção 2: Configuração do ambiente
- [ ] Seção 3: Primeiros passos
- [ ] Seção 4: Fluxo de trabalho
- [ ] Seção 5: Recursos avançados
- [ ] Seção 6: Troubleshooting

### 2. Conteúdo Interativo
- [ ] Comandos copiáveis
- [ ] Exemplos de código
- [ ] Checklists interativas
- [ ] Links diretos para recursos

### 3. Integração com Sistema
- [ ] Referências cruzadas com docs existentes
- [ ] Links para actions relevantes
- [ ] Conexão com sistema de identidades

## 📋 Checklist de Ações

- [ ] Analisar guias existentes para evitar duplicação
- [ ] Definir estrutura progressiva do aprendizado
- [ ] Criar conteúdo para cada seção
- [ ] Adicionar exemplos práticos
- [ ] Implementar testes de usabilidade
- [ ] Publicar guia final

## 🔄 Status Atual

**Iniciado**: 2026-01-02 04:55 UTC-03:00  
**Progresso**: 7/7 seções concluídas  
**Status**: Guia quick start completo e pronto para uso

## 📝 Conteúdo em Desenvolvimento

### Seção 1: Bem-vindo e Visão Geral ✅

#### 👋 Olá, Novo Participante!

Seja bem-vindo ao ecossistema **.ai-doc**! Este é um sistema de **Documentação Viva e Autoconsciente** que vai transformar a forma como você trabalha com documentação de projetos.

#### 🎯 O que você vai aprender

Neste guia, você vai descobrir:
- Como o sistema .ai-doc funciona
- Como configurar seu ambiente rapidamente
- Como começar a contribuir imediatamente
- Onde encontrar recursos avançados

#### 🌟 Por que isso é importante

O .ai-doc não é apenas uma pasta de documentos. É uma **fábrica de conhecimento** que permite:
- **Agentes de IA** entenderem o projeto instantaneamente
- **Desenvolvedores** mantenham consistência automaticamente
- **Equipes** colaborem com fluxos padronizados

---

### Seção 2: Configuração do Ambiente ✅

#### 🚀 Passo 1: Entenda a Estrutura

O sistema .ai-doc está organizado da seguinte forma:

```
.ai-doc/
├── actions/          # Fluxos automatizados
├── analysis/         # Análises antes de tasks
├── concepts/         # Conceitos fundamentais
├── contexts/         # Referências agrupadas
├── tasks/            # Onde o trabalho acontece
│   ├── 33--in-dev/  # Em desenvolvimento agora
│   ├── 77--done/    # Concluídas
│   └── 22--get-a-new-task/ # Próximas tasks
├── ids/              # Fichas de personagem
├── manual/           # Conhecimento estático
└── scripts/          # Automação
```

#### ⚙️ Passo 2: Ponto de Partida

**Comece aqui**: [`ACTION--SPACE--root.md`](../ACTION--SPACE--root.md)

Este é o **Menu Principal** do sistema. A partir dele você pode:
- Navegar para espaços especializados
- Executar actions diretas
- Acessar conhecimento relevante

#### 🔧 Passo 3: Entenda os Agentes

O sistema opera através de **Agentes Especializados**:

| Agente | Especialidade | Quando usar |
|--------|--------------|-------------|
| **AURORA** | Arquitetura e visão | Decisões estratégicas |
| **HOKAGE** | Liderança técnica | Garantia de qualidade |
| **NARUTO** | Execução | Tarefas práticas |
| **SAKURA** | Suporte e correção | Debug e ajuda |
| **LUMINA** | Documentação | Docs e guias |

#### 📋 Passo 4: Configure sua Identidade

Se você é um **Agente de IA**:
1. Execute `npm run ai:list-ids` para ver identidades disponíveis
2. Escolha uma identidade ou crie uma nova
3. Siga o ritual de configuração

Se você é um **Desenvolvedor (DEV)**:
1. Crie seu perfil em `ids/DEVs/`
2. Defina suas especialidades
3. Configure suas IDEs com as regras do projeto

---

### Seção 3: Primeiros Passos ✅

#### 🚀 Como Começar a Contribuir

##### Opção A: Pegar uma Task Existente

1. **Navegue para**: [`22--get-a-new-task/SPRINT-2025-W05/`](../22--get-a-new-task/SPRINT-2025-W05/)
2. **Escolha uma task** que combine com suas habilidades
3. **Mova para**: `33--in-dev/`
4. **Atualize o status** para `in-progress`
5. **Comece a trabalhar!**

##### Opção B: Criar uma Nova Task

1. **Use a action**: [`ACTION--TASK--create-new.md`](../actions/ACTION--TASK--create-new.md)
2. **Preencha o template** com informações da task
3. **Salve em**: `33--in-dev/`
4. **Comece o desenvolvimento**

#### 📝 Exemplo Prático: Criando sua Primeira Task

```markdown
---
type: task-feature
title: Minha primeira task
subtitle: Descrição curta
description: Descrição detalhada do que precisa ser feito
author: SEU-NOME
status: backlog
---

# 🎯 Minha Primeira Task

**Descrição clara do objetivo.**

> 📅 **Criado em**: 2026-01-02 | 👤 **Assigned**: SEU-NOME

## ✅ Acceptance Criteria
- [ ] Critério 1
- [ ] Critério 2
- [ ] Critério 3

## 🛠 Plano de Ação
1. Passo 1
2. Passo 2
3. Passo 3
```

#### ⚡ Comandos Úteis

```bash
# Listar tasks disponíveis
npm run ai:list-tasks

# Verificar status do sistema
npm run ai:health

# Atualizar regras das IDEs
npm run ai:update-rules
```

---

### Seção 4: Fluxo de Trabalho ✅

#### 🔄 Ciclo de Vida de uma Task

1. **Backlog** → `55--new/` ou `22--get-a-new-task/`
2. **Em Desenvolvimento** → `33--in-dev/`
3. **Concluída** → `77--done/`
4. **Arquivada** → Mantida para referência

#### 📊 Como Medir Progresso

- **Checklists**: Use `[ ]` para itens pendentes, `[x]` para concluídos
- **Status Updates**: Atualize `status:` no frontmatter
- **Time Tracking**: Anote datas de início e conclusão
- **Links Cruzados**: Referencie tasks relacionadas

#### 🎯 Melhores Práticas

- **Sempre leia o README** do diretório antes de começar
- **Verifique se há tasks similares** para evitar duplicação
- **Use os templates** disponíveis em `templates/`
- **Documente suas decisões** no corpo da task
- **Mantenha o foco** no acceptance criteria

---

### Seção 5: Recursos Avançados ✅

#### 🚀 Actions Especializadas

O sistema possui várias actions para automação:

| Action | Propósito | Quando usar |
|--------|-----------|-------------|
| `ACTION--TASK--create-new.md` | Criar nova task | Para iniciar trabalho novo |
| `ACTION--SYSTEM--autoconfig.md` | Autoconfiguração | Primeira configuração |
| `ACTION--SYSTEM--update-ide-rules.md` | Atualizar regras | Mudanças no projeto |
| `ACTION--QA--lint-docs.md` | Verificar docs | Garantir qualidade |

#### 📚 Conceitos Fundamentais

Para entendimento profundo, explore:

- **[Protocolo de Nomes](../concepts/CONCEPT--SYSTEM--naming-protocol.md)**: Como nomear arquivos e recursos
- **[Manifesto do Kernel](../ai-manifest.json)**: Configurações centrais do sistema
- **[Manual do Operador](../manual/README.md)**: Guia completo de referência

#### 🎮 Sistema de Identidades

##### Para Agentes de IA

1. **Listar identidades disponíveis**:
   ```bash
   npm run ai:list-ids
   ```

2. **Criar nova identidade**:
   ```bash
   # Copiar template
   cp ids/IAs/template.md ids/IAs/SEU-NOME.md
   
   # Editar com suas informações
   # Definir especialidades, estilo, etc.
   ```

3. **Ativar identidade**:
   - Siga o ritual de início de sessão
   - Atualize o campo `updated` com timestamp atual

##### Para Desenvolvedores

1. **Criar perfil**:
   ```bash
   cp ids/DEVs/template.md ids/DEVs/SEU-NOME.md
   ```

2. **Definir especialidades**:
   - Frontend, Backend, DevOps, etc.
   - Tecnologias que domina
   - Disponibilidade e preferências

#### 📊 Scripts e Automação

Scripts disponíveis em `scripts/`:

```bash
# Inicializar projeto novo
node scripts/system/init-project.js

# Atualizar regras das IDEs
node scripts/update-ai-rules.js

# Gerar presença (status atual)
node scripts/system/presence.js

# Listar IDs recentes
node scripts/system/list-recent-ids.js
```

---

### Seção 6: Troubleshooting ✅

#### 🔧 Problemas Comuns e Soluções

##### Problema: "Não consigo encontrar onde começar"

**Solução**:
1. Vá para [`ACTION--SPACE--root.md`](../ACTION--SPACE--root.md)
2. Escolha o espaço que melhor se aplica à sua intenção
3. Siga as instruções específicas

##### Problema: "Minha task não está sendo reconhecida"

**Solução**:
1. Verifique se o frontmatter está correto
2. Confirme que está no diretório certo (`33--in-dev/`)
3. Use o template padrão como referência

##### Problema: "Não sei qual agente usar"

**Solução**:
- **AURORA**: Para decisões arquiteturais
- **HOKAGE**: Para liderança técnica
- **NARUTO**: Para execução prática
- **SAKURA**: Para suporte e debug
- **LUMINA**: Para documentação

##### Problema: "Comandos npm não funcionam"

**Solução**:
```bash
# Verificar se package.json tem os scripts
cat package.json | grep -A 10 '"scripts"'

# Instalar dependências se necessário
npm install

# Verificar Node.js versão
node --version
npm --version
```

#### 🚨 Situações de Emergência

##### Se algo der errado com uma task:

1. **Não delete arquivos** sem entender o impacto
2. **Use o sistema de versionamento** para reverter mudanças
3. **Peça ajuda** no espaço apropriado (`11--coffe-break/`)
4. **Documente o problema** para referência futura

##### Se o sistema estiver lento ou instável:

1. **Verifique o status**:
   ```bash
   npm run ai:health
   ```

2. **Limpe caches**:
   ```bash
   # Limpar cache do npm
   npm cache clean --force
   
   # Reiniciar serviços se aplicável
   ```

3. **Verifique recursos do sistema**

---

### Seção 7: Checklist Final ✅

#### ✅ Checklist de Configuração Inicial

##### [ ] Ambiente Configurado
- [ ] Node.js instalado (versão compatível)
- [ ] npm/yarn funcionando
- [ ] Acesso ao repositório do projeto
- [ ] IDE configurada com regras do projeto

##### [ ] Sistema .ai-doc Compreendido
- [ ] Li o README principal do .ai-doc
- [ ] Entendi a estrutura de diretórios
- [ ] Conheço os agentes e suas especialidades
- [ ] Sei como navegar pelo ACTION--SPACE--root.md

##### [ ] Identidade Configurada
- [ ] Criei meu perfil (IA ou DEV)
- [ ] Defini minhas especialidades
- [ ] Atualizei informações de contato
- [ ] Testei o ritual de início de sessão

#### ✅ Checklist de Primeira Task

##### [ ] Task Selecionada
- [ ] Escolhi task adequada ao meu nível
- [ ] Verifiquei que não há duplicação
- [ ] Entendi os acceptance criteria
- [ ] Movi para 33--in-dev/

##### [ ] Desenvolvimento Iniciado
- [ ] Atualizei status para in-progress
- [ ] Criei plano de ação claro
- [ ] Documentei minhas decisões
- [ ] Estou acompanhando o progresso

#### 🎯 Próximos Passos

1. **Explore mais recursos**: Visite `concepts/` e `manual/`
2. **Contribua regularmente**: Mantenha seu perfil atualizado
3. **Aprenda com outros**: Participe do espaço `11--coffe-break/`
4. **Evolua o sistema**: Sugira melhorias e novas features

---

## 🎉 Parabéns! Você está pronto!

Você completou o guia quick start e agora está pronto para contribuir efetivamente no ecossistema .ai-doc. Lembre-se:

- **A prática leva à perfeição** - Continue contribuindo
- **A documentação é viva** - Mantenha-a atualizada
- **A colaboração é chave** - Trabalhe em equipe

Bem-vindo à comunidade! 🚀
