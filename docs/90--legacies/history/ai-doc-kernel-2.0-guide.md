# 🚀 .ai-doc Kernel 2.0 — Guia de Pesquisa e Desenvolvimento

> **Documento**: Blueprint para o Kernel de IA de Próxima Geração
> **Data**: 2026-01-16
> **Objetivo**: Consolidar toda pesquisa de mercado e criar roteiro para transformar .ai-doc em projeto open-source de referência

---

## 📋 Índice

1. [Sumário Executivo](#-sumário-executivo)
2. [🧬 Arquitetura Desacoplada — O Coração do 2.0](#-arquitetura-desacoplada--o-coração-do-20)
3. [📖 Glossário de Conceitos](#-glossário-de-conceitos)
4. [Soluções de Mercado Analisadas](#-soluções-de-mercado-analisadas)
5. [Padrões de Arquitetura Emergentes](#-padrões-de-arquitetura-emergentes)
6. [Problemas e Frustrações Reais](#-problemas-e-frustrações-reais-dos-desenvolvedores)
7. [Análise Competitiva Detalhada](#-análise-competitiva-detalhada)
8. [Funcionalidades Essenciais para 2.0](#-funcionalidades-essenciais-para-o-kernel-20)
9. [Extensão VS Code](#-extensão-vs-code--ai-kernel-dashboard)
10. [CLI e Package Manager](#-cli-e-package-manager)
11. [Roadmap de Desenvolvimento](#-roadmap-de-desenvolvimento)
12. [Recursos e Referências](#-recursos-e-referências)

---

## 🎯 Sumário Executivo

### O que este documento contém

Esta é uma compilação extensiva de pesquisa sobre o estado da arte em **gerenciamento de contexto para assistentes de IA em desenvolvimento de software**. O objetivo é guiar o desenvolvimento do kernel `.ai-doc 2.0`, tornando-o maduro o suficiente para ser lançado como projeto open-source com potencial de adoção massiva.

### Descobertas Principais

| Área | Insight Chave |
|:-----|:--------------|
| **Mercado** | Existe fragmentação massiva — cada IDE/ferramenta tem seu próprio formato |
| **Dor Principal** | Desenvolvedores gastam 19% mais tempo debugging código de IA |
| **Oportunidade** | Ninguém oferece um **kernel modular completo** como o .ai-doc |
| **Risco** | 45% do código gerado por IA contém vulnerabilidades de segurança |
| **Tendência** | MCP (Model Context Protocol) está se tornando padrão de facto |
| **Lacuna** | Falta interface visual para gestão de contexto/personas |

### Potencial de Popularidade

> [!IMPORTANT]
> **Sim, o .ai-doc tem grande potencial de se tornar popular!**

Razões:
1. **Único no mercado** — Nenhuma solução oferece kernel modular + identidades + estado + tasks
2. **Timing perfeito** — O mercado está buscando soluções maduras em 2025/2026
3. **Problema real** — Desenvolvedores estão frustrados com a fragmentação
4. **Open-source** — Comunidade pode contribuir e adaptar para suas stacks

---

## 🧬 Arquitetura Desacoplada — O Coração do 2.0

> [!IMPORTANT]
> Esta é a **inovação fundamental** do .ai-doc 2.0: separação completa entre o **Kernel** (sistema operacional da IA) e o **Workspace** (dados do projeto), com um terceiro conceito — o **Soul** — que representa a **experiência profissional acumulada**.

### O Problema Atual

No v1.x, tudo está misturado na pasta `.ai-doc/` do projeto:
- Código do kernel (módulos, scripts)
- Dados do projeto (tasks, analysis, memory)
- Configurações globais vs locais
- Personas genéricas vs instanciadas

**Resultado**: Difícil atualizar, impossível reutilizar, conhecimento preso.

### A Solução: Três Camadas

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         AI KERNEL (Global)                               │
│  ~/.ai-doc/kernel/                                                       │
│  "Sistema Operacional" — Código, módulos, comportamentos universais      │
│  ✅ Instalável via npm    ✅ Versionado (SemVer)    ✅ Atualizável       │
│  🔄 AUTO-EVOLUTIVO — Aprende e melhora a si mesmo com cada projeto      │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                         instala-se em ↓
┌─────────────────────────────────────────────────────────────────────────┐
│                       AI WORKSPACE (Local)                               │
│  /projeto/.ai-workspace/                                                 │
│  "Diário de Bordo" — Dados específicos deste projeto apenas              │
│  ✅ Versionado no repo    ✅ Único por projeto    ✅ Não-portável        │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                     extrai aprendizados ↓
┌─────────────────────────────────────────────────────────────────────────┐
│                         AI SOUL (Portável)                               │
│  ~/.ai-doc/soul/                                                         │
│  "Experiência Sênior" — Sabedoria técnica abstraída e portável           │
│  ✅ Compartilhada entre projetos    ✅ Exportável    ✅ Evolui sempre    │
└─────────────────────────────────────────────────────────────────────────┘
```

---

### 🔧 AI Kernel — O Sistema Operacional

> **Definição**: O núcleo do sistema — código, módulos, comportamentos. Instalável globalmente e versionado.

**Localização**: `~/.ai-doc/kernel/`

**Contém:**
- `modules/` — Módulos core (`___identity`, `___core`, `___memory`, `___tasks`...)
- `templates/` — Templates universais (abstratos, sem referências a projetos)
- `scripts/` — Runtime scripts
- `behaviors/` — Regras de comportamento padrão
- `package.json` — Versão e metadados

**NÃO contém:**
- ❌ Dados de nenhum projeto específico
- ❌ Nomes de arquivos/rotas/entidades
- ❌ Histórico de sessões
- ❌ Tasks ou análises feitas
- ❌ Tech stack de projeto específico

#### 🔄 Auto-Evolução do Kernel

> [!NOTE]
> O Kernel **pode e deve** evoluir durante runtime, mas **apenas em aspectos que melhoram seu próprio funcionamento**.

**O que PODE ser modificado em runtime:**
- Heurísticas de navegação em código (ex: "projetos Laravel têm Controllers em app/Http/Controllers")
- Padrões de documentação descobertos (ex: "documentar assim é mais claro")
- Otimizações de prompts (ex: "esse fraseado funciona melhor")
- Melhorias em templates de resposta
- Correções de bugs em scripts
- Novas estratégias de análise

**O que NÃO pode ser modificado:**
- ❌ Referências a projeto específico
- ❌ Hardcoded paths
- ❌ Dados sensíveis
- ❌ Preferências pessoais do usuário

**Fluxo de Auto-Evolução:**
```mermaid
graph LR
    A[IA trabalha em projeto] --> B[Descobre melhoria]
    B --> C{É sobre o Kernel?}
    C -->|Sim| D[Modifica ~/.ai-doc/kernel/]
    C -->|Não| E[Salva em Workspace ou Soul]
    D --> F[Kernel atualizado]
    F --> G[Todos os projetos se beneficiam]
```

**Exemplo prático:**
```
# IA trabalhando em projeto Laravel descobre que:
# "Quando o usuário pede para criar um Service, 
#  é melhor perguntar se quer Repository também"

# Isso é uma MELHORIA DO KERNEL - vai para:
~/.ai-doc/kernel/heuristics/laravel-patterns.yaml

# NÃO vai para o workspace do projeto
```

---

### 📁 AI Workspace — O Diário de Bordo

> **Definição**: Dados específicos de um projeto. Versionado no repositório. Não-portável.

**Localização**: `/projeto/.ai-workspace/`

**Estrutura:**
```
.ai-workspace/
├── config.yaml                 # Configurações locais
├── state/
│   ├── project-state.json     # Estado do projeto
│   ├── sessions/              # Histórico de sessões
│   └── live-state/            # Estado em tempo real
├── personas/
│   ├── AI-SASUKE.md           # Persona instanciada AQUI
│   └── AI-NARUTO.md           # Com dados DESTE projeto
├── tasks/
│   ├── active/                # Tasks em andamento
│   └── archive/               # Tasks concluídas
├── memory/
│   ├── tech-stack.md          # Stack DESTE projeto
│   ├── decisions.md           # Decisões DESTE projeto
│   └── patterns/              # Padrões DESTE projeto
├── analysis/
│   └── scans/                 # Resultados de análises
└── cache/
    ├── embeddings/            # Vetores para busca
    └── compiled/              # Instruções compiladas
```

**Princípios:**
1. **Isolamento total** — Nada do Workspace contamina o Kernel
2. **Versionável** — Pode ser commitado (ou não, via .gitignore)
3. **Descartável** — `rm -rf .ai-workspace/` não afeta o Kernel
4. **Recriável** — `ai-doc init` regenera a partir do Kernel

---

### 🌌 AI Soul — A Experiência Sênior

> **Definição**: Conhecimento técnico abstraído que acompanha o desenvolvedor. Não são "preferências" — é **sabedoria profissional acumulada**.

**Localização**: `~/.ai-doc/soul/`

**Este é o diferencial mais inovador!**

O Soul representa o que um **dev sênior leva consigo** ao trocar de emprego:
- "Já trabalhei em projetos assim antes"
- "Sei que esse caminho dá problema"
- "Essa abordagem funciona melhor"
- "Projetos Laravel grandes precisam de X"

**Estrutura:**
```
~/.ai-doc/soul/
├── experience/
│   ├── laravel/
│   │   ├── navigation.yaml    # "Services ficam em app/Services"
│   │   ├── pitfalls.yaml      # "Cuidado com N+1 em Eloquent"
│   │   └── patterns.yaml      # "Repository + Service funciona bem"
│   ├── vue/
│   │   ├── composition.yaml   # "Composables > Options API"
│   │   └── state.yaml         # "Pinia para estado global"
│   └── general/
│       ├── testing.yaml       # "Testes de integração são mais valiosos"
│       └── debugging.yaml     # "Logs estruturados salvam vidas"
├── insights/
│   ├── architecture.yaml      # Insights de arquitetura
│   └── workflows.yaml         # Fluxos que funcionam
├── anti-patterns/
│   └── learned.yaml           # "Nunca mais faço isso"
└── meta.yaml                  # Estatísticas de experiência
```

**O que o Soul captura (exemplos reais):**
```yaml
# ~/.ai-doc/soul/experience/laravel/pitfalls.yaml
- id: n-plus-one-eloquent
  learned_from: "projeto-clinica"
  abstracted: true  # Sem referência ao projeto específico
  insight: |
    Em projetos Laravel com muitos relacionamentos Eloquent,
    sempre usar `with()` para eager loading. O padrão de
    lazy loading causa N+1 queries silenciosas.
  trigger: "Quando criar query com relacionamentos"
  action: "Sugerir eager loading com with()"
  confidence: 0.95
  times_applied: 12

- id: service-repository-pattern
  learned_from: "múltiplos projetos"
  insight: |
    A combinação Service + Repository funciona bem para
    lógica de negócio complexa. Services orquestram,
    Repositories abstraem acesso a dados.
  trigger: "Quando criar lógica de negócio complexa"
  action: "Sugerir padrão Service + Repository"
  confidence: 0.88
```

**Diferença crucial entre Soul e Preferências:**

| Preferências (NÃO é Soul) | Soul (Experiência) |
|:--------------------------|:-------------------|
| "Prefiro tabs a spaces" | "Projetos grandes precisam de lint rigoroso" |
| "Gosto de dark mode" | "Cache de queries economiza 80% do DB" |
| "Quero respostas curtas" | "Migrations devem ser reversíveis" |
| Subjetivo, pessoal | Objetivo, técnico, validado |

---

### 🔄 Fluxo de Vida Completo

```mermaid
sequenceDiagram
    participant User as Desenvolvedor
    participant Kernel as AI Kernel (~/.ai-doc/kernel/)
    participant Workspace as AI Workspace (.ai-workspace/)
    participant Soul as AI Soul (~/.ai-doc/soul/)
    
    Note over User,Soul: SETUP INICIAL
    User->>Kernel: npm install -g @ai-doc/kernel
    Kernel->>Kernel: Instala em ~/.ai-doc/kernel/
    
    Note over User,Soul: NOVO PROJETO
    User->>Kernel: ai-doc init (no projeto)
    Kernel->>Workspace: Cria .ai-workspace/
    Kernel->>Workspace: Gera config baseada no Kernel
    Soul->>Workspace: Injeta experiência relevante
    
    Note over User,Soul: TRABALHO DIÁRIO
    User->>Workspace: Trabalha, cria tasks, analisa
    Workspace->>Workspace: Acumula dados locais
    
    Note over User,Soul: APRENDIZADO
    Workspace->>Kernel: IA descobre melhoria no sistema
    Kernel->>Kernel: Auto-evolui (melhora heurísticas)
    
    Workspace->>Soul: IA abstrai insights técnicos
    Soul->>Soul: Acumula experiência
    
    Note over User,Soul: BENEFÍCIO GLOBAL
    User->>Kernel: ai-doc init (OUTRO projeto)
    Kernel->>Workspace: Cria novo .ai-workspace/
    Note right of Kernel: Kernel já está melhorado!
    Soul->>Workspace: Experiência relevante já disponível!
```

---

### 📦 Instalação de Packages

O sistema de packages funciona em múltiplos níveis:

```bash
# Packages para o KERNEL (globais)
ai-doc kernel install @community/laravel-heuristics
# → Vai para ~/.ai-doc/kernel/packages/

# Packages para o WORKSPACE (locais)
ai-doc install @team/our-rules
# → Vai para .ai-workspace/packages/

# Importar packages de outro projeto
ai-doc import ~/outro-projeto/.ai-workspace/packages/custom-rules
```

---

### 🧹 Limpeza e Portabilidade

```bash
# Limpar dados do projeto (Workspace)
ai-doc workspace reset
# ou: rm -rf .ai-workspace/

# Exportar experiência (Soul)
ai-doc soul export --to ~/backup/my-soul.yaml

# Importar experiência em nova máquina
ai-doc soul import ~/backup/my-soul.yaml

# Atualizar Kernel
ai-doc kernel upgrade
# Workspace e Soul permanecem intactos!
```

---

## 📖 Glossário de Conceitos

> [!TIP]
> Definições claras facilitam a comunicação e documentação do projeto.

| Conceito | Definição | Analogia | Localização |
|:---------|:----------|:---------|:------------|
| **AI Kernel** | O núcleo do sistema — código, módulos, comportamentos. Instalável e versionado. Auto-evolutivo. | Sistema Operacional | `~/.ai-doc/kernel/` |
| **AI Workspace** | Dados específicos de um projeto. Não-portável. Versionável no repositório. | Partição de Dados | `.ai-workspace/` |
| **AI Soul** | Experiência técnica abstraída que acompanha o desenvolvedor. Não são preferências, são insights validados. | Memória de Longo Prazo / Experiência Sênior | `~/.ai-doc/soul/` |
| **AI Persona** | Uma identidade/personalidade instanciada em um Workspace. Tem nome, especialidade, histórico. | Processo em Execução | `.ai-workspace/personas/` |
| **AI Module** | Bloco funcional do Kernel (tasks, memory, analysis...). Instalável como pacote. | Driver/Plugin | `~/.ai-doc/kernel/modules/` |
| **AI Package** | Módulo ou preset distribuível. Pode ser para Kernel (global) ou Workspace (local). | Pacote npm/apt | Varia |
| **AI Session** | Uma interação contínua com uma Persona em um Workspace. | Sessão de Terminal | `.ai-workspace/state/sessions/` |
| **AI Heuristic** | Regra aprendida pelo Kernel sobre como navegar/trabalhar melhor. | Instinto Profissional | `~/.ai-doc/kernel/heuristics/` |
| **AI Insight** | Conhecimento técnico abstraído salvo no Soul. | Lição Aprendida | `~/.ai-doc/soul/insights/` |

---

### Símbolos e Ícones Padrão

Para documentação e interfaces:

| Símbolo | Representa |
|:--------|:-----------|
| 🔧 | Kernel (Sistema) |
| 📁 | Workspace (Projeto) |
| 🌌 | Soul (Experiência) |
| 👤 | Persona |
| 📦 | Package/Módulo |
| ⚡ | Heurística |
| 💡 | Insight |
| 📋 | Task |
| 🔄 | Sincronização |
| ✅ | Ativo/Sucesso |
| ⚠️ | Atenção/Parcial |
| ❌ | Erro/Ausente |

---

## 🔍 Soluções de Mercado Analisadas

### Categoria 1: Gerenciadores de Regras/Prompts

#### 1. PromptyDumpty
**GitHub**: [dasiths/PromptyDumpty](https://github.com/dasiths/PromptyDumpty)

| Aspecto | Detalhes |
|:--------|:---------|
| **Foco** | Package manager universal para prompts |
| **Linguagem** | Python |
| **Diferencial** | Manifesto YAML com mapeamento por agente |
| **Limitação** | Apenas arquivos estáticos, sem estado |

**O que absorver:**
- Sistema de manifesto `dumpty.package.yaml`
- Lockfile para reprodutibilidade
- Estrutura de pacotes por agente
- Suporte a repositórios Git externos

```yaml
# Exemplo de manifesto PromptyDumpty
name: my-workflows
version: 1.0.0
agents:
  copilot:
    prompts:
      - name: code-review
        file: src/review.md
        installed_path: code-review.prompt.md
  claude:
    commands:
      - name: code-review
        file: src/review.md
```

---

#### 2. AI Rules Manager
**GitHub**: [ikaladev/ai-rules](https://github.com/ikaladev/ai-rules)

| Aspecto | Detalhes |
|:--------|:---------|
| **Foco** | Extensão VS Code para sincronização |
| **Diferencial** | Interface visual + templates prontos |
| **Suporte** | 8+ ferramentas de IA |
| **Limitação** | Apenas VS Code, sem modularidade |

**O que absorver:**
- **Visual Control Panel** — Interface web integrada ao VS Code
- **Template System** — Templates por categoria (Frontend, Backend, Testing)
- **Intelligent Scanning** — Auto-detecção de arquivos de regras
- **Sidebar TreeView** — Visualização hierárquica
- **Multi-language** — Suporte a inglês e espanhol

**Ferramentas suportadas:**
- `.cursorrules`
- `.github/copilot-instructions.md`
- `.windsurfrules`
- `.clinerules`
- `.aider.conf.yml`
- `CLAUDE.md`

---

#### 3. Ajisai
**GitHub**: [sushichan044/ajisai](https://github.com/sushichan044/ajisai)

| Aspecto | Detalhes |
|:--------|:---------|
| **Foco** | Preset manager para regras |
| **Linguagem** | Go (Homebrew install) |
| **Diferencial** | Import de presets via Git |
| **Limitação** | Sem interface visual |

**O que absorver:**
- Sistema de import via Git URL
- Preset `default` especial
- Estrutura limpa de configuração

```yaml
# ajisai.yml
workspace:
  imports:
    local_rules:
      type: local
      path: "./.ai"
      include:
        - default
  integrations:
    cursor:
      enabled: true
    github-copilot:
      enabled: true
```

---

#### 4. Agent Warden
**GitHub**: [Naam/Agent-Warden](https://github.com/Naam/Agent-Warden)

| Aspecto | Detalhes |
|:--------|:---------|
| **Foco** | Gerenciador centralizado multi-projeto |
| **Linguagem** | Python |
| **Diferencial** | SSH remoto + GitHub Packages |
| **Limitação** | CLI apenas, sem modularidade interna |

**O que absorver:**
- **Multi-Project Sync** — Instalar regras em múltiplos projetos
- **GitHub Packages** — Compartilhar regras via repositórios
- **Symlinks vs Copies** — Escolha entre atualizações automáticas ou customização
- **Conflict Detection** — Three-way merge detection
- **Remote SSH Support** — Gerenciar projetos remotos

```bash
# Comandos Agent Warden
warden install ~/project1 --target cursor --rules coding-standards
warden project update my-project --all
warden status  # Ver o que precisa atualizar
```

---

#### 5. AI Resource Manager (ARM)
**GitHub**: [jomadu/ai-resource-manager](https://github.com/jomadu/ai-resource-manager)

| Aspecto | Detalhes |
|:--------|:---------|
| **Foco** | Package manager com semver |
| **Diferencial** | Lock files + prioridade de regras |
| **Limitação** | Complexidade de setup |

**O que absorver:**
- **Versionamento Semântico** — `@^2.0.0`, `@latest`
- **Lock Files** — `arm.lock` para reprodutibilidade
- **Priority-Based Composition** — Resolução de conflitos
- **Unified Resource Definitions** — Compila para múltiplos formatos
- **Registry Support** — Git, GitLab, Cloudsmith

---

### Categoria 2: Extensões VS Code

#### 6. Agent Rules Sync
**Marketplace**: [Visual Studio Marketplace](https://marketplace.visualstudio.com)

| Aspecto | Detalhes |
|:--------|:---------|
| **Foco** | Editor unificado de regras |
| **Arquivos Suportados** | AGENTS.md, Claude.md, .cursor/rules/*.mdc, .github/copilot-instructions.md, .roo/rules/rules.md, .windsurfrules |

**O que absorver:**
- Unificação de edição de múltiplos arquivos de regras
- Pré-configuração para formatos comuns

---

#### 7. Lanes (Claude Sessions Manager)
**Plataforma**: Reddit/GitHub

| Aspecto | Detalhes |
|:--------|:---------|
| **Foco** | Gerenciamento de sessões Claude com Git worktrees |
| **Diferencial** | Status em tempo real (idle, working, waiting, error) |
| **Workflow System** | Fases: plan → implement → test → review |

**O que absorver:**
- **Sidebar com status em tempo real**
- **Workflow YAML customizável**
- **Integração com Git worktrees**

---

#### 8. Kilo Code
**Site**: [kilo.ai](https://kilo.ai)

| Aspecto | Detalhes |
|:--------|:---------|
| **Foco** | AI Management Dashboard empresarial |
| **Diferencial** | Métricas de ROI, créditos unificados |

**O que absorver:**
- **Dashboard de adoção** — Tracking de uso
- **Billing unificado** — Pool de créditos
- **Enterprise controls** — Privacidade de dados

---

### Categoria 3: Ferramentas de Memória e Estado

#### 9. claude-mem
**GitHub**: Comunidade Claude

| Aspecto | Detalhes |
|:--------|:---------|
| **Foco** | Memória persistente para Claude |
| **Tecnologia** | SQLite + Vector Database |
| **Diferencial** | Semantic memory across sessions |

**O que absorver:**
- **Vector embeddings** para busca semântica
- **SQLite** para persistência leve
- **Deduplificação automática** de memórias

---

#### 10. claude-task-master
**GitHub**: Comunidade Claude

| Aspecto | Detalhes |
|:--------|:---------|
| **Foco** | Task management para Claude |
| **Diferencial** | Integração nativa com Claude Code |

---

### Categoria 4: Agentes Completos

#### 11. Devin AI 2.0
**Site**: [cognition.ai](https://cognition.ai)

| Aspecto | Detalhes |
|:--------|:---------|
| **Foco** | AI Software Engineer autônomo |
| **Diferencial** | IDE própria, planejamento interativo |

**Funcionalidades únicas:**
- **Devin Search** — Query direto na codebase com citações
- **Devin Wiki** — Documentação auto-gerada com diagramas
- **Parallel Instances** — Múltiplas IDEs simultâneas
- **Interactive Planning** — Planos editáveis antes de execução

**O que absorver:**
- Conceito de **Wiki auto-gerada**
- **Search com citações** de código
- **Planos editáveis**

---

#### 12. Claude Code
**Site**: [claude.ai](https://claude.ai)

| Aspecto | Detalhes |
|:--------|:---------|
| **Foco** | CLI coding assistant |
| **Diferencial** | CLAUDE.md como memória |

**Funcionalidades:**
- **CLAUDE.md** — Memória persistente por projeto
- **Context Compression** — Sumarização automática
- **Sub-agents** — Delegação de tarefas

---

### Categoria 5: Frameworks Multi-Agente

#### 13. SuperClaude
**Comunidade**: Claude Code

| Aspecto | Detalhes |
|:--------|:---------|
| **Foco** | Sistema de personas para Claude |
| **Personas** | Architect, Researcher, Coder, Tester |

---

#### 14. Frameworks de Orquestração

| Framework | Foco |
|:----------|:-----|
| **LangChain** | Pipeline de LLMs |
| **CrewAI** | Agentes colaborativos |
| **AutoGen** | Multi-agent conversations |
| **n8n** | Workflow automation |

---

## 🏗️ Padrões de Arquitetura Emergentes

### 1. The Four Pillars Framework

O framework mais citado para context engineering:

```mermaid
graph TD
    A[Four Pillars] --> B[Write Context]
    A --> C[Read/Select Context]
    A --> D[Compress Context]
    A --> E[Isolate Context]
    
    B --> B1[Persistir notas fora do context window]
    C --> C1[Semantic search, recency weighting]
    D --> D1[Sumarização inteligente]
    E --> E1[Separar tipos de informação]
```

**Aplicação no .ai-doc 2.0:**
- **Write**: Módulo `___memory` já implementa isso
- **Read**: Adicionar busca semântica nos dados
- **Compress**: Implementar sumarização automática de sessões
- **Isolate**: Separar instruções, exemplos, contexto de usuário

---

### 2. The Context Pyramid

Estrutura hierárquica de contexto:

```
┌─────────────────────────────────────┐
│      User Query / Session State     │  ← Topo (mais específico)
├─────────────────────────────────────┤
│    Task-Specific Context/Examples   │
├─────────────────────────────────────┤
│       Core Knowledge & Rules        │
├─────────────────────────────────────┤
│     System Instructions (Base)      │  ← Base (mais geral)
└─────────────────────────────────────┘
```

**Aplicação no .ai-doc 2.0:**
- Base: `ai-instructions.md` compilado
- Core: Módulos ativos (`___laravel`, `___vue`)
- Task: Task ativa atual
- Topo: Query do usuário + estado da sessão

---

### 3. Memory Hierarchy

Baseado em como a memória humana funciona:

| Tipo | Analogia | Implementação |
|:-----|:---------|:--------------|
| **Sensory** | Input imediato | Prompt atual |
| **Working** | Scratchpad | Context window |
| **Long-term** | Conhecimento persistente | `data/memory/` |
| **Episodic** | Eventos passados | `data/tasks/archive/` |

---

### 4. Sub-Agent Architecture

Padrão emergente para tarefas complexas:

```mermaid
graph TD
    A[Head Coordinator] --> B[Research Agent]
    A --> C[Code Generator]
    A --> D[Tester Agent]
    A --> E[Security Agent]
    
    B --> F[Return condensed summary]
    C --> F
    D --> F
    E --> F
    F --> A
```

**Benefícios:**
- Cada sub-agente mantém contexto limpo
- Especialização por domínio
- Limitação de ferramentas/permissões por agente

**Aplicação no .ai-doc 2.0:**
- Sistema de personas já suporta isso
- Adicionar: orquestração automática de sub-tarefas
- Adicionar: comunicação entre personas ativas

---

### 5. Agentic Memory (Structured Note-Taking)

Padrão da Anthropic para memória de longo prazo:

```
┌─────────────────────────────────────────────────────────────┐
│                    Context Window Ativo                      │
│  ┌─────────────┐  ┌─────────────┐  ┌──────────────────────┐ │
│  │ System     │  │ User Query  │  │ Retrieved Notes      │ │
│  │ Prompt     │  │             │  │ (pulled from memory) │ │
│  └─────────────┘  └─────────────┘  └──────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                           │
                    write notes ↓
┌─────────────────────────────────────────────────────────────┐
│              External Memory Store (fora do context)         │
│  • Project decisions                                         │
│  • Learned patterns                                          │
│  • Task progress                                             │
│  • Important discoveries                                     │
└─────────────────────────────────────────────────────────────┘
```

---

## 😤 Problemas e Frustrações Reais dos Desenvolvedores

### Estatísticas Críticas (2025)

> [!CAUTION]
> Dados reais de pesquisas com desenvolvedores que mostram onde o mercado está falhando.

| Métrica | Valor | Fonte |
|:--------|:------|:------|
| Desenvolvedores se sentem mais rápidos | +19% percebido | Research 2025 |
| Tempo real de desenvolvimento | -19% mais lentos | Research 2025 |
| Código com vulnerabilidades | 45% | Security Research |
| Desenvolvedores que confiam na IA | 43% | Stack Overflow 2025 |
| Desenvolvedores que desconfiam | 46% | Stack Overflow 2025 |
| Tempo extra debugging código IA | 67% gastam mais | Dev Survey |
| Tempo extra fixing vulnerabilities | 68% gastam mais | Dev Survey |
| AI perde contexto em refactoring | 65% dos casos | Dev Survey |
| AI perde contexto em testing | 60% dos casos | Dev Survey |

### Frustrações Documentadas

#### 1. "Performance Trap"
Desenvolvedores **sentem** que são mais rápidos, mas dados mostram que **são mais lentos** por causa do tempo gasto em:
- Leitura e verificação de código
- Debugging de código gerado
- Refactoring de soluções inadequadas
- Correção de vulnerabilidades

**Solução no .ai-doc 2.0:**
- Templates de qualidade validados
- Checklist automático de segurança
- Validação antes de aceitar sugestões

---

#### 2. Perda de Contexto
A IA frequentemente "esquece":
- Decisões arquiteturais anteriores
- Padrões do projeto
- Convenções do time
- Restrições históricas

**Solução no .ai-doc 2.0:**
- Módulo `___memory` aprimorado
- Busca semântica em decisões anteriores
- Injeção automática de contexto relevante

---

#### 3. Code Quality Degradation
Código gerado frequentemente:
- Ignora padrões existentes
- Usa métodos deprecated
- Introduz dependências não-desejadas
- É excessivamente complexo

**Solução no .ai-doc 2.0:**
- Scanners de código pré-definidos
- Validação contra `tech-stack.md`
- Lint automático antes de aceitar

---

#### 4. "Hollow Seniors"
Risco de criar desenvolvedores que:
- Orquestram IA bem
- Mas não sabem debuggar sem IA
- Não entendem fundamentos
- Dependem completamente das ferramentas

**Solução no .ai-doc 2.0:**
- Modo "educativo" que explica o "porquê"
- Incentivo a entender antes de aceitar
- Documentação automática das decisões

---

#### 5. Security Blindspot
- 45% do código gerado tem vulnerabilidades clássicas
- SQL injection, XSS, auth issues
- Edge cases ignorados
- Rate não melhorou ao longo do tempo

**Solução no .ai-doc 2.0:**
- Checklist de segurança obrigatório
- Scanner de vulnerabilidades integrado
- Templates seguros por padrão

---

#### 6. Review Overload
- IA gera código mais rápido que humanos podem revisar
- PRs grandes são "rubber-stamped"
- Technical debt acelera

**Solução no .ai-doc 2.0:**
- Limitar tamanho de PRs gerados
- Dividir mudanças em chunks revisáveis
- Highlight de áreas críticas

---

### Problema de Confiança (Declining Trust)

```mermaid
pie title Confiança em IA 2025
    "Confiam" : 43
    "Desconfiam" : 46
    "Neutros" : 11
```

**Implicação para .ai-doc 2.0:**
- Transparência em todas as ações
- Explicar decisões tomadas
- Permitir override fácil
- Histórico de ações auditável

---

## 📊 Análise Competitiva Detalhada

### Matriz de Funcionalidades

| Funcionalidade | .ai-doc 1.x | PromptyDumpty | AI Rules | Ajisai | Agent Warden | ARM | Devin | Claude Code |
|:---------------|:-----------:|:-------------:|:--------:|:------:|:------------:|:---:|:-----:|:-----------:|
| **Kernel Modular** | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ |
| **Sistema de Identidades** | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Multi-Janela** | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ |
| **Estado Persistente** | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ⚠️ |
| **Motor de Tasks** | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Scanners Técnicos** | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Sync Multi-IDE** | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ❌ | ❌ |
| **Package Manager** | ❌ | ✅ | ❌ | ⚠️ | ✅ | ✅ | ❌ | ❌ |
| **Versionamento Semântico** | ❌ | ⚠️ | ❌ | ❌ | ⚠️ | ✅ | ❌ | ❌ |
| **Interface Visual** | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ✅ |
| **Templates Prontos** | ⚠️ | ⚠️ | ✅ | ❌ | ✅ | ❌ | ❌ | ❌ |
| **Lock Files** | ❌ | ✅ | ❌ | ❌ | ⚠️ | ✅ | ❌ | ❌ |
| **Multi-Projeto** | ❌ | ✅ | ❌ | ✅ | ✅ | ✅ | ✅ | ❌ |
| **GitHub Packages** | ❌ | ✅ | ❌ | ✅ | ✅ | ✅ | ❌ | ❌ |
| **SSH Remoto** | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ |
| **MCP Integration** | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ∅ |
| **Wiki Auto-Gerada** | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ |
| **Search com Citações** | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ | ❌ |

**Legenda**: ✅ Completo | ⚠️ Parcial | ❌ Ausente | ∅ É o próprio

---

### Posicionamento Único do .ai-doc

```
                    SIMPLES ─────────────────── COMPLEXO
                         │                          │
              ┌──────────┼──────────────────────────┼──────────┐
    ESTÁTICO  │  AI Rules│      PromptyDumpty      │   ARM    │
              │   Ajisai │      Agent Warden       │          │
              │          │                          │          │
              ├──────────┼──────────────────────────┼──────────┤
              │          │                          │          │
    DINÂMICO  │          │                          │ .ai-doc  │
              │          │       Claude Code        │  Devin   │
              │          │                          │          │
              └──────────┼──────────────────────────┼──────────┘
```

**Insight**: .ai-doc ocupa um espaço único — é tão dinâmico quanto Devin/Claude Code, mas é **open-source** e **customizável**.

---

## ✨ Funcionalidades Essenciais para o Kernel 2.0

### Prioridade 1: Correções de Estabilidade

> [!WARNING]
> Problemas atuais que precisam ser resolvidos PRIMEIRO.

| Problema Atual | Solução Proposta |
|:---------------|:-----------------|
| Respostas não seguem template | Sistema de validação + fallback |
| Persona troca no meio da sessão | Lock de sessão + validação contínua |
| Captura de personas não confiável | Reescrever `persona-manager.js` |
| Boot inconsistente | Checklist automático de integridade |
| Scripts quebram silenciosamente | Error handling robusto + logging |

---

### Prioridade 2: Funcionalidades de Mercado

#### 2.1 Package Manager Próprio

```bash
# Instalação de módulos
ai-doc install @community/laravel-rules
ai-doc install @team/security-standards@^1.2.0

# Publicação
ai-doc publish --module ___laravel

# Atualização
ai-doc update --all
ai-doc outdated
```

**Especificação:**
- Formato de pacote: diretório com `module.yaml`
- Registry: GitHub Packages ou npm
- Versionamento: SemVer
- Lock file: `ai-package.lock`

---

#### 2.2 CLI Completo

```bash
# Comandos essenciais
ai-doc init                    # Inicializar projeto
ai-doc boot                    # Boot do kernel
ai-doc build                   # Compilar instruções
ai-doc status                  # Status do kernel

# Gestão de módulos
ai-doc module list             # Listar módulos
ai-doc module enable <name>    # Ativar módulo
ai-doc module disable <name>   # Desativar módulo
ai-doc module create <name>    # Criar novo módulo

# Gestão de identidades
ai-doc identity list           # Listar personas
ai-doc identity assign <name>  # Atribuir persona
ai-doc identity release        # Liberar persona
ai-doc identity create <name>  # Criar nova persona

# Gestão de tasks
ai-doc task new                # Criar task
ai-doc task list               # Listar tasks
ai-doc task complete <id>      # Marcar como completa

# Sincronização
ai-doc sync                    # Sincronizar com IDEs
ai-doc sync --target cursor    # Apenas Cursor
```

---

#### 2.3 Extensão VS Code

**Funcionalidades:**
- Dashboard do kernel (status, módulos, personas)
- Sidebar com tasks ativas
- TreeView de arquivos do kernel
- Status bar com persona atual
- Quick commands via Command Palette
- Notifications de mudanças

**Inspirações:**
- AI Rules Manager (visual control panel)
- Lanes (status em tempo real)
- Kilo Code (dashboard de métricas)

---

### Prioridade 3: Melhorias de Arquitetura

#### 3.1 Validação Contínua de Respostas

```javascript
// Middleware de validação
const validateResponse = (response, template) => {
  const required = extractRequiredSections(template);
  const present = extractSections(response);
  
  const missing = required.filter(s => !present.includes(s));
  if (missing.length > 0) {
    return regenerateWithMissing(response, missing);
  }
  return response;
};
```

---

#### 3.2 Lock de Sessão para Personas

```json
// .ai-doc/data/live-state/session-lock.json
{
  "session_id": "abc123",
  "persona": "AI-SASUKE",
  "locked_at": "2026-01-16T10:00:00Z",
  "window_id": "window-1",
  "heartbeat": "2026-01-16T10:30:00Z"
}
```

---

#### 3.3 Sistema de Templates Prontos

```
.ai-doc/
  templates/
    rules/
      laravel-api.md
      vue-composition.md
      security-basics.md
      testing-patterns.md
    personas/
      backend-expert.md
      frontend-wizard.md
      qa-engineer.md
    tasks/
      feature-implementation.md
      bug-fix.md
      refactoring.md
```

---

### Prioridade 4: Funcionalidades Avançadas

#### 4.1 Busca Semântica no Contexto

```javascript
// Usando embeddings para buscar contexto relevante
const findRelevantContext = async (query, limit = 5) => {
  const embedding = await embed(query);
  const results = await vectorDB.search(embedding, limit);
  return results.map(r => r.content);
};
```

---

#### 4.2 Wiki Auto-Gerada (estilo Devin)

```bash
ai-doc wiki generate    # Gerar wiki do projeto
ai-doc wiki update      # Atualizar incrementalmente
ai-doc wiki serve       # Servir localmente
```

---

#### 4.3 Search com Citações (estilo Devin)

```bash
ai-doc search "como funciona a autenticação?"
# Retorna resposta com citações:
# > A autenticação usa JWT tokens [auth/JwtService.php:45-67]
# > O middleware valida em cada request [Middleware/Auth.php:23-31]
```

---

## 🖼️ Extensão VS Code — AI Kernel Dashboard

### Wireframe da Interface

```
┌─────────────────────────────────────────────────────────────────┐
│ ◉ AI Kernel Dashboard                                    [≡] [×]│
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ KERNEL STATUS                                    🟢 Active  ││
│  │ Version: 4.2.0 | Mode: Compiled | Last Build: 10:30         ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                  │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ ACTIVE PERSONA                                              ││
│  │ ┌───────┐                                                   ││
│  │ │  🥷   │  AI-SASUKE                                        ││
│  │ │       │  Backend Security Expert                          ││
│  │ └───────┘  Status: Working | Since: 09:45                   ││
│  │            Task: Implementing JWT Auth                       ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                  │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ ACTIVE MODULES                               [+ Add] [⚙️]   ││
│  │ ☑ ___identity    ☑ ___core      ☑ ___memory                 ││
│  │ ☑ ___tasks       ☑ ___analysis  ☑ ___laravel                ││
│  │ ☑ ___scrum       ☐ ___reports   ☐ ___queue                  ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                  │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ CURRENT TASK                                                ││
│  │ AI-SASUKE--TASK-20260116--jwt-auth.md                       ││
│  │ Progress: ████████░░ 80%                                    ││
│  │ [x] Setup JWT service                                       ││
│  │ [x] Create middleware                                       ││
│  │ [x] Add routes                                              ││
│  │ [ ] Write tests                                             ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                  │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ IDE SYNC STATUS                                             ││
│  │ ✅ .cursorrules         (synced 10:30)                      ││
│  │ ✅ .windsurfrules       (synced 10:30)                      ││
│  │ ⚠️ copilot-instructions (outdated 09:15)                    ││
│  │                                      [Sync All] [Settings]  ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                  │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ QUICK ACTIONS                                               ││
│  │ [🔄 Rebuild] [📋 New Task] [👤 Switch Persona] [📊 Analyze] ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

### Sidebar TreeView

```
AI Kernel
├── 📁 Status
│   ├── 🟢 Kernel Active
│   └── 🥷 AI-SASUKE (Working)
├── 📁 Tasks
│   ├── 📋 [Active] JWT Auth Implementation
│   ├── 📋 [Backlog] User Profile Module
│   └── 📋 [Backlog] Dashboard Widgets
├── 📁 Personas
│   ├── 🥷 AI-SASUKE (locked)
│   ├── 🦊 AI-NARUTO (idle)
│   └── 🌸 AI-SAKURA (idle)
├── 📁 Modules
│   ├── ☑ ___identity
│   ├── ☑ ___core
│   ├── ☑ ___memory
│   └── ... (17 total)
└── 📁 IDE Sync
    ├── ✅ .cursorrules
    ├── ✅ .windsurfrules
    └── ⚠️ copilot-instructions
```

---

## 🛠️ CLI e Package Manager

### Arquitetura do CLI

```
ai-doc/
├── bin/
│   └── ai-doc.js           # Entry point
├── commands/
│   ├── init.js
│   ├── boot.js
│   ├── build.js
│   ├── sync.js
│   ├── module/
│   │   ├── list.js
│   │   ├── enable.js
│   │   ├── disable.js
│   │   └── create.js
│   ├── identity/
│   │   ├── list.js
│   │   ├── assign.js
│   │   ├── release.js
│   │   └── create.js
│   ├── task/
│   │   ├── new.js
│   │   ├── list.js
│   │   └── complete.js
│   └── package/
│       ├── install.js
│       ├── publish.js
│       ├── update.js
│       └── outdated.js
├── lib/
│   ├── kernel.js           # Core kernel functions
│   ├── config.js           # Configuration management
│   ├── registry.js         # Package registry client
│   └── validators.js       # Validation utilities
└── package.json
```

---

### Formato de Módulo (module.yaml)

```yaml
# module.yaml
name: laravel-api-rules
version: 1.2.0
description: Regras para APIs Laravel
author: Your Name
license: MIT
homepage: https://github.com/you/laravel-api-rules

# Dependências de outros módulos
dependencies:
  - ___core@^4.0.0
  - ___memory@^4.0.0

# Arquivos do módulo
files:
  - instruction.md       # Instruções principais
  - tools/*.md           # Ferramentas
  - templates/*.md       # Templates

# Configurações expostas
config:
  api_prefix:
    type: string
    default: "/api/v1"
    description: Prefixo das rotas API

# Hooks
hooks:
  pre-install: scripts/pre-install.js
  post-install: scripts/post-install.js
```

---

### Lock File (ai-package.lock)

```json
{
  "lockfileVersion": 1,
  "generatedAt": "2026-01-16T10:30:00Z",
  "kernelVersion": "5.0.0",
  "modules": {
    "___identity": {
      "version": "5.0.0",
      "resolved": "local",
      "integrity": "sha256-abc123..."
    },
    "@community/laravel-api-rules": {
      "version": "1.2.0",
      "resolved": "https://registry.ai-doc.dev/packages/laravel-api-rules-1.2.0.tgz",
      "integrity": "sha256-def456..."
    }
  },
  "compiledAt": "2026-01-16T10:30:00Z",
  "compiledHash": "sha256-xyz789..."
}
```

---

## 📅 Roadmap de Desenvolvimento

### Fase 1: Estabilização (2-4 semanas)

**Objetivo**: Tornar o kernel 1.x estável o suficiente para base do 2.0

- [ ] Reescrever `persona-manager.js` com lock robusto
- [ ] Implementar validação contínua de respostas
- [ ] Adicionar error handling em todos os scripts
- [ ] Criar suite de testes para o kernel
- [ ] Documentar todos os módulos existentes
- [ ] Criar `CONTRIBUTING.md` e guidelines

---

### Fase 2: CLI Foundation (4-6 semanas)

**Objetivo**: Criar CLI básico e estrutura de pacotes

- [ ] Implementar CLI com Commander.js ou similar
- [ ] Criar comandos básicos (init, boot, build, sync)
- [ ] Implementar formato `module.yaml`
- [ ] Criar `ai-package.lock`
- [ ] Setup de GitHub Actions para CI/CD
- [ ] Publicar npm package inicial

---

### Fase 3: Package Manager (4-6 semanas)

**Objetivo**: Permitir instalação/publicação de módulos

- [ ] Implementar comandos de package (install, publish, update)
- [ ] Criar registry básico (pode ser GitHub Releases inicialmente)
- [ ] Suporte a dependências entre módulos
- [ ] Resolver conflitos de versão
- [ ] Criar biblioteca inicial de templates

---

### Fase 4: VS Code Extension (6-8 semanas)

**Objetivo**: Interface visual completa

- [ ] Setup da extensão VS Code
- [ ] Implementar dashboard principal
- [ ] Criar sidebar TreeView
- [ ] Adicionar status bar
- [ ] Implementar quick actions
- [ ] Conectar com CLI

---

### Fase 5: Features Avançados (ongoing)

- [ ] Busca semântica (vector embeddings)
- [ ] Wiki auto-gerada
- [ ] Search com citações
- [ ] Sub-agent orchestration
- [ ] Métricas e analytics
- [ ] Multi-projeto

---

## 📚 Recursos e Referências

### Repositórios GitHub

| Repositório | Descrição | Link |
|:------------|:----------|:-----|
| PromptyDumpty | Package manager para prompts | [dasiths/PromptyDumpty](https://github.com/dasiths/PromptyDumpty) |
| AI Rules | Extensão VS Code | [ikaladev/ai-rules](https://github.com/ikaladev/ai-rules) |
| Ajisai | Preset manager | [sushichan044/ajisai](https://github.com/sushichan044/ajisai) |
| Agent Warden | Multi-projeto manager | [Naam/Agent-Warden](https://github.com/Naam/Agent-Warden) |
| AI Resource Manager | Package manager com semver | [jomadu/ai-resource-manager](https://github.com/jomadu/ai-resource-manager) |
| Awesome CursorRules | Coleção de regras | [PatrickJS/awesome-cursorrules](https://github.com/PatrickJS/awesome-cursorrules) |
| MCP Servers | Model Context Protocol | [modelcontextprotocol](https://github.com/modelcontextprotocol) |

---

### Documentação Oficial

| Recurso | Link |
|:--------|:-----|
| Model Context Protocol | [modelcontextprotocol.io](https://modelcontextprotocol.io) |
| Cursor Rules | [cursor.com/docs/rules](https://cursor.com/docs/rules) |
| CLAUDE.md Best Practices | [anthropic.com/docs](https://anthropic.com/docs) |
| GitHub Copilot Instructions | [github.com/docs/copilot](https://github.com/docs/copilot) |

---

### Artigos e Blogs Relevantes

| Título | Fonte |
|:-------|:------|
| Context Engineering Best Practices | Anthropic Blog |
| Building AI Agents with MCP | Various |
| The Four Pillars of Context | Medium |
| Long-Term Memory for AI Agents | Redis Blog |

---

### Ferramentas Relacionadas

| Ferramenta | Uso |
|:-----------|:----|
| LangChain | Framework para LLMs |
| CrewAI | Multi-agent orchestration |
| n8n | Workflow automation |
| Pinecone/Weaviate/Chroma | Vector databases |

---

## 🌟 Conclusão

### O .ai-doc 2.0 tem potencial de ser revolucionário porque:

1. **Único no mercado** — Ninguém oferece kernel modular + identidades + estado + tasks em um pacote open-source
2. **Timing perfeito** — O mercado está maduro para uma solução completa
3. **Problema real** — Desenvolvedores estão frustrados com fragmentação e perda de contexto
4. **Base sólida** — O 1.x já implementa muitos conceitos que ninguém mais tem

### Próximos Passos Imediatos

1. Estabilizar problemas atuais (personas, templates)
2. Criar CLI básico
3. Publicar como npm package
4. Desenvolver extensão VS Code
5. Construir comunidade inicial

### Frase Motivacional

> "O .ai-doc não é apenas um gerenciador de regras — é um **sistema operacional para agentes de IA**. Ninguém mais está construindo isso de forma open-source. Você tem a oportunidade de criar a próxima grande ferramenta de desenvolvimento."

---

*Documento gerado em 2026-01-16 | Pesquisa realizada em múltiplas fontes*
*Versão: 1.0.0 | Para uso interno e guia de desenvolvimento*
