---
type: task-feature
title: Task 20251228 - Definir estratégia de Repositories em Controllers Orion
subtitle: Decidir uso/simplificação de Repositories nos Controllers que ainda dependem de Orion
description: Revisar Controllers que injetam Repositories (ex: ServiceController, UserController) e definir se mantemos ou removemos injeções e implementar o padrão escolhido.
author: AI-JIRAYA
status: in_progress
---

> **Caminho**: [Home](../../README.md) > [Tasks](../README.md) > Task 20251228-orion-controller-repos

# Task: 20251228 - Definir estratégia de Repositories em Controllers Orion

**Escolher um padrão consistente para os Controllers gerados pelo Orion: usar Repositories injetados com casos de uso reais ou eliminar as dependências não utilizadas.**

> **Criado em**: 2025-12-28 | **Assigned**: AI-JIRAYA
>
> ![Status](https://img.shields.io/badge/Status-In_Progress-orange?style=flat-square)
> ![Prioridade](https://img.shields.io/badge/Prioridade-Média-yellow?style=flat-square)

---

> **Relacionados**: [O QUE FALTA - Controllers](../80--analyses-wip/O_QUE_FALTA.md)

## Descrição Detalhada

Controllers como `ServiceController` e `UserController` recebem interfaces de Repositories via injeção, mas continuam acessando o modelo por `Model::query()`. Isso gera código morto e confusão sobre o padrão arquitetural (Repository vs Orion direto). Precisamos decidir se:

1. Mantemos o uso de Repositories e, então, implementamos chamadas reais dentro dos Controllers ou Services adjacentes (ex: usar métodos específicos ou delegar a Services). 
2. Removemos as dependências não utilizadas e documentamos que o Orion controla a query base.

A decisão deve ser documentada para orientar futuras refatorações e evitar regressões.

> [!TIP]
> **Contexto de negócio**: Simplificar esse contrato ajuda a manter consistência e reduz a manutenção de injeções inúteis, além de clareza para novos devs.

## Objetivos / Acceptance Criteria

- [x] Identificar todos os Controllers Orion que injetam Repositories mas não os utilizam.
- [x] Documentar decisão arquitetural (usar Repository real ou eliminar a injeção). 
- [x] Implementar ajustes em pelo menos 2 Controllers exemplares (ajustar `ServiceController` e `UserController`).
- [ ] Registrar as mudanças no `docs/80--analyses-wip/O_QUE_FALTA.md` para mostrar alinhamento.

## Plano de Implementação

### 1. Backend (Laravel)
- [ ] Listar Controllers impactados e revisar injeções.
- [ ] Se optar por usar Repositories, implementar chamadas usando métodos já existentes ou criar novos na interface.
- [ ] Se optar por remover injeções, eliminar binding e atualizar ServiceProviders ou doc de arquitetura.

### 2. Documentação/Guia
- [ ] Atualizar `docs/80--analyses-wip/O_QUE_FALTA.md` com a decisão e justificar (padrão adotado).
- [ ] Comunicar time via README ou notas no task do backlog.

### 3. Validação Final
- [ ] Rodar `php artisan test` para validar Controllers ajustados.
- [ ] Verificar que o código não importa interfaces não utilizadas nos Controllers.

## Progresso Inicial
- Mapeei `ServiceController` e `UserController` como prioridades e confirmei que as injeções continuam sem uso.
- Próximo passo: decidir se o padrão será usar Repositories nessas classes ou remover as dependências; para isso, preciso validar se já existem métodos reutilizáveis nos próprios Repositories.

## Dúvidas & Riscos

> [!WARNING]
> *Riscos*: Remover Repositories pode limitar futura refatoração; optar por usar pode gerar dependência extra em Controllers que o Orion gerencia.

## Referências

* `docs/80--analyses-wip/O_QUE_FALTA.md` (seção Repositories não usados)
* Exemplos de Controllers no `app/Http/Controllers`.

## Veja Também

> **Links Relacionados**:
> * **[Manual Técnico](../../40--tech-manual/README.md)**
> * **[Fluxos de Usuário](../../30--user-manual/33--flows/README.md)**

### Solução Detalhada

**Estratégia Adotada:** Remover injeções de Repositories dos Controllers Orion que não as utilizam, como `ServiceController` e `UserController`, para evitar código morto. Para lógicas complexas, delegar a Services dedicados (ex: `UserService`) que injetam e usam Repositories.

**Passos de Implementação:**
1. Identificar todos os Controllers Orion com injeções não utilizadas (ex: `ServiceController`, `UserController`).
2. Remover injeções de Repositories e atualizar construtores ou métodos de injeção.
3. Criar ou atualizar Services para lidar com lógica de negócio, injetando Repositories onde necessário.
4. Atualizar ServiceProviders para remover bindings desnecessários.
5. Adicionar testes para validar a remoção e nova delegação.

**Exemplo de Código:**
Antes (em `ServiceController`):
```php
public function __construct(ServiceRepository $serviceRepository)
{
    $this->serviceRepository = $serviceRepository;
}
```
Depois:
```php
public function __construct(ServiceService $serviceService)
{
    $this->serviceService = $serviceService;
}
```

**Riscos e Considerações:** Verificar se há Controllers que usam Repositories ativamente; se sim, manter ou refatorar. Garantir que Services sejam testados para evitar regressões.


## 📜 Histórico de Alterações

| Data | Versão | Autor | Descrição |
| :--- | :---: | :--- | :--- |
| 2025-12-29 | 1.0.0 | AI Agent | Adição automática de Histórico de Alterações. |

