---
title: Redis
subtitle: Versão 7+
description: Armazenamento de estrutura de dados em memória (Cache, Sessão, Filas).
author: Sistema Clínica Team
status: active
---

> 🍞 **Caminho**: [Home](../../README.md) > [Stack Tecnológica](./README.md) > Redis

# ⚡ Redis

**Armazenamento de estrutura de dados em memória, utilizado como banco de dados, cache e message broker.**

> 🏷️ **Categoria**: Dados/Infra | 🚀 **Versão**: 7+
>
> ![Status](https://img.shields.io/badge/Status-Em_Uso-success?style=flat-square)
> ![Licença](https://img.shields.io/badge/License-BSD-blue?style=flat-square)

---

## 🌍 Contexto de Mercado & Alternativas

A performance da aplicação depende de reduzir a carga no banco de dados principal (PostgreSQL) e processar tarefas pesadas em segundo plano.

### Alternativas Consideradas
*   **Memcached**: Excelente para cache simples de chave-valor, mas não suporta estruturas de dados complexas ou persistência necessária para filas de jobs robustas.
*   **Banco de Dados (para Filas/Cache)**: Usar o Postgres para filas (`database` driver) funciona em pequena escala, mas gera locking e poluição de I/O desnecessária em escala.
*   **Arquivos (para Cache/Sessão)**: Lento e não funciona bem em ambientes distribuídos (ex: Kubernetes, múltiplos servidores).

### 🏆 Por que escolhemos Redis?
1.  **Velocidade**: Latência sub-milissegundo.
2.  **Versatilidade**: Resolve 3 problemas de uma vez: Cache, Gerenciamento de Sessão de Usuário e Filas de Background Jobs.
3.  **Atomicidade**: Operações atômicas essenciais para *rate limiting* e *locks* distribuídos.

---

## 🏗️ Implementação no Projeto

O Redis é a espinha dorsal da performance e assincronicidade do sistema.

### 📂 Configuração
Configurado principalmente via `.env` e `config/database.php`.

```text
config/
├── cache.php    # Driver redis configurado
├── queue.php    # Driver redis configurado
└── session.php  # Driver redis configurado
```

### 🧩 Padrões Adotados
*   **Cache**: Cacheamos resultados de queries pesadas (ex: Dashboards) e configurações de sistema.
*   **Filas (Laravel Horizon)**: Todo envio de e-mail, geração de PDF ou processamento de importação vai para uma fila no Redis, liberando o usuário imediatamente.
*   **Rate Limiting**: Proteção da API contra abuso (Throttling) usa Redis para contar requisições por IP/Usuário.
*   **Sessões**: As sessões de login dos usuários ficam no Redis, permitindo logout rápido e persistência rápida.

### ⚠️ Desafios & Soluções
> [!NOTE]
> **Desafio**: Gerenciar o tamanho da memória e chaves órfãs.
> **Solução**: Definimos TTL (Time To Live) para quase todas as chaves de cache. Para filas, monitoramos via **Laravel Horizon** para garantir que jobs falhos não entupam a memória.

---

## 📚 Recursos & Referências

### 🔗 Links Oficiais
*   [Documentação Oficial](https://redis.io/docs/)
*   [Laravel Redis](https://laravel.com/docs/redis)

### 📘 Documentação Interna Relacionada
*   [Cache & Performance](../../40--tech-manual/20--project-architecture-patterns/backend-patterns/services.md) (Seção de otimização)
