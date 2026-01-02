---
type: task-ae
title: AE - Busca full-text com fuse.js
subtitle: Implementar busca fuzzy em tasks, análises e documentação
description: Criar sistema de busca full-text usando fuse.js para buscar em todo o conteúdo do kernel
author: AI-LUMINA
status: in-progress
sprint: SPRINT-2025-W05
epic: EPIC-KERNEL-V2
team: TEAM-BACKEND
estimation:
  complexity: M
  effort_real: 10h
  effort_client: 15h
  confidence: 75%
tags:
  - search
  - fulltext
  - fusejs
  - ux
---

> 🍞 **Caminho**: [Home](../../../README.md) > [Tasks](../../README.md) > 33--in-dev > Busca Full-Text

# 🔍 AE - Busca Full-Text com Fuse.js

**Categoria**: SEARCH | **Prioridade**: Média | **Complexidade**: M (Medium)

**Implementar sistema de busca full-text usando fuse.js para permitir busca rápida e fuzzy em todo o conteúdo do kernel .ai-doc.**

> 📅 **Criado em**: 2025-12-30 | 👤 **Assigned**: AI-LUMINA
>
> ![Status](https://img.shields.io/badge/Status-In_Progress-blue?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Medium-yellow?style=flat-square)

---

## 🎯 Objetivo

Criar um sistema de busca poderoso que permita aos usuários encontrar rapidamente:
- Tasks por título, descrição ou conteúdo
- Análises e documentos específicos
- Conceitos e referências
- Actions e fluxos automatizados

## 🧭 Contexto & Diagnóstico

- **Motivação**: Com o crescimento do kernel .ai-doc, encontrar conteúdo específico está se tornando difícil
- **Público-alvo**: Agentes de IA e desenvolvedores que precisam localizar informações rapidamente
- **Impacto**: Melhorar drasticamente a produtividade e reduzir tempo de busca

## ✅ Acceptance Criteria

- [ ] Implementar busca full-text com fuse.js
- [ ] Criar interface de busca responsiva
- [ ] Indexar todo o conteúdo do .ai-doc
- [ ] Suportar busca fuzzy e relevância
- [ ] Exibir resultados com highlight
- [ ] Performance: busca < 500ms
- [ ] Navegação por teclado (Ctrl+K)
- [ ] Busca em tempo real enquanto digita

## 🛠 Plano de Implementação

### 1. Configuração do Ambiente
- [ ] Instalar fuse.js via npm
- [ ] Criar script de indexação
- [ ] Configurar estrutura de dados

### 2. Indexação de Conteúdo
- [ ] Percorrer todos os arquivos .md
- [ ] Extrair metadados e conteúdo
- [ ] Criar índice otimizado

### 3. Interface de Busca
- [ ] Criar componente de busca
- [ ] Implementar UI responsiva
- [ ] Adicionar atalho de teclado

### 4. Funcionalidades Avançadas
- [ ] Highlight nos resultados
- [ ] Filtros por tipo de conteúdo
- [ ] Histórico de buscas

## 📋 Checklist de Ações

- [ ] Analisar estrutura atual do .ai-doc
- [ ] Definir schema de indexação
- [ ] Implementar script de indexação
- [ ] Criar interface web
- [ ] Testar performance
- [ ] Integrar com sistema existente

## 🔄 Status Atual

**Iniciado**: 2026-01-02 05:10 UTC-03:00  
**Progresso**: 1/4 fases concluídas  
**Próximo passo**: Implementar script de indexação

## 📝 Conteúdo em Desenvolvimento

### Fase 1: Configuração do Ambiente ✅

#### 📊 Análise do Escopo

- **Total de arquivos .md**: 44+ arquivos encontrados
- **Principais diretórios**:
  - `actions/` - 26 arquivos de fluxos automatizados
  - `concepts/` - 5 arquivos de conceitos fundamentais
  - `analysis/` - 3+ arquivos de análises
  - `tasks/` - Múltiplas tasks em diferentes estágios
  - Arquivos raiz - README, manifestos, etc.

#### 🎯 Estrutura de Indexação

```javascript
// Schema para indexação
{
  id: "path/relative/to/file.md",
  title: "Título do arquivo",
  content: "Conteúdo completo",
  type: "action|concept|analysis|task|manual",
  category: "subcategoria",
  tags: ["tag1", "tag2"],
  frontmatter: { /* metadados YAML */ },
  lastModified: "timestamp"
}
```

---

### Fase 2: Indexação de Conteúdo (Em desenvolvimento)

#### 🔧 Script de Indexação

Vou criar um script Node.js para:

1. **Percorrer recursivamente** o diretório `.ai-doc`
2. **Extrair frontmatter** e conteúdo de cada arquivo .md
3. **Criar índice otimizado** para fuse.js
4. **Gerar arquivo de busca** compacto

#### 📦 Dependências Necessárias

```json
{
  "fuse.js": "^7.0.0",
  "gray-matter": "^4.0.3",
  "marked": "^9.1.2"
}
```

#### 🚀 Estrutura do Script

```javascript
// scripts/search/build-index.js
const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const Fuse = require('fuse.js');

class SearchIndexer {
  constructor() {
    this.documents = [];
    this.options = {
      keys: [
        { name: 'title', weight: 0.7 },
        { name: 'content', weight: 0.5 },
        { name: 'tags', weight: 0.3 },
        { name: 'category', weight: 0.2 }
      ],
      threshold: 0.3,
      includeScore: true
    };
  }

  async buildIndex(rootDir) {
    // Implementação da indexação
  }
}
```

---

### Fase 3: Interface de Busca (Planejado)

#### 🎨 Componente Web

- **Input de busca** com autocomplete
- **Resultados em tempo real**
- **Highlight nos termos encontrados**
- **Filtros por tipo de conteúdo**
- **Atalho Ctrl+K**

#### 📱 Design Responsivo

```css
.search-container {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 1000;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.15);
}
```

---

### Fase 4: Funcionalidades Avançadas (Planejado)

#### ⚡ Performance

- **Índice pré-construído** para busca instantânea
- **Cache de resultados** para buscas repetidas
- **Lazy loading** de conteúdo detalhado

#### 🔍 Filtros Avançados

- **Por tipo**: actions, concepts, tasks, etc.
- **Por autor**: filtrar por agente específico
- **Por data**: conteúdo recente vs antigo
- **Por status**: apenas tasks ativas
