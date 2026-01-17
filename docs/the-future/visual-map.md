# Mapa Visual do Futuro da Plataforma

Este documento apresenta uma representação visual (em texto/diagrama) da arquitetura e dos fluxos propostos para o futuro da plataforma, conectando o SaaS Multi-Vertical, a camada Open Source e o Protocolo Blockchain (SBTs).

> **Lembrete**: Este mapa é conceitual e faz parte da pasta `the-future`. **NÃO SERÁ IMPLEMENTADO AGORA**.

---

## Visão Geral do Ecossistema

```mermaid
graph TD
    %% Nós principais
    User((Usuário Final))
    Tenant[Empresa/Tenant]
    SaaS{Plataforma SaaS Multi-Vertical}
    Protocol[Protocolo Blockchain / SBTs]
    ExtModules[Módulos Externos / Comunidade]

    %% Relacionamentos
    User -- Usa --> SaaS
    Tenant -- Gerencia via --> SaaS
    SaaS -- Integra (Eventos/Jobs) --> Protocol
    Protocol -- Ancora Identidade/Reputação --> User
    Protocol -- Ancora Credenciais --> Tenant
    ExtModules -- Consome Padrões --> Protocol
    ExtModules -- Expande --> SaaS
```

## Detalhamento das Camadas

### 1. Camada de Aplicação (SaaS Laravel/Vue)

Esta é a camada onde a interação acontece hoje e continuará acontecendo.

```text
+---------------------------------------------------------------+
|  FRONTEND (Vue.js / Inertia / PWA)                            |
|  - Interfaces de Gestão (Empresas)                            |
|  - Interfaces de Usuário (App/Portal)                         |
|  - Dashboards de Reputação e Credenciais (Futuro)             |
+------------------------------+--------------------------------+
                               |
                               v
+------------------------------+--------------------------------+
|  BACKEND (Laravel Multi-Tenant)                               |
|  - Módulos Core (Agenda, Financeiro, CRM)                     |
|  - Gestão de Tenants e Assinaturas                            |
|  - Log de Eventos de Domínio (UserVerified, ConsentGiven)     |
+------------------------------+--------------------------------+
                               |
                               v
+------------------------------+--------------------------------+
|  CAMADA DE INTEGRAÇÃO (Jobs & Listeners)                      |
|  - Escuta eventos internos                                    |
|  - Prepara transações (hash, dados mínimos)                   |
|  - Gerencia filas e retentativas                              |
+---------------------------------------------------------------+
```

### 2. Camada de Protocolo (Blockchain / Smart Contracts)

Esta camada garante interoperabilidade, confiança e perenidade dos dados críticos (identidade, reputação).

```text
+---------------------------------------------------------------+
|  SMART CONTRACTS (EVM Compatible)                             |
+---------------------------------------------------------------+
|  [IdentityRegistry]                                           |
|  - Mapeia UserID (off-chain) <-> Wallet/SBT (on-chain)        |
+---------------------------------------------------------------+
|  [CredentialSBT]                                              |
|  - Emite credenciais (ex: "Paciente Verificado", "Curso X")   |
|  - Metadados apontam para URI off-chain (privacidade)         |
+---------------------------------------------------------------+
|  [ReputationScore]                                            |
|  - Pontuação baseada em regras (ex: presença, pagamentos)     |
|  - Atualizável apenas por emissores autorizados               |
+---------------------------------------------------------------+
|  [AuditLog]                                                   |
|  - Ancoragem de hashes de logs críticos (imutabilidade)       |
+---------------------------------------------------------------+
```

### 3. Fluxo de Dados: Emissão de Credencial

Exemplo: Um aluno conclui um curso ou um paciente realiza um procedimento.

1.  **Ação no SaaS**: O Tenant marca "Curso Concluído".
2.  **Evento**: O Laravel dispara `CourseCompleted`.
3.  **Listener**: Um job `IssueCredentialJob` é enfileirado.
4.  **Processamento Off-chain**: O sistema gera um JSON de metadados da credencial e armazena (IPFS ou Banco Privado).
5.  **Transação On-chain**: O sistema chama o contrato `CredentialSBT.mint(userWallet, metadataURI)`.
6.  **Confirmação**: O contrato emite um evento on-chain.
7.  **Atualização**: O SaaS escuta/consulta a confirmação e atualiza a UI do usuário com o novo "Badge".

---

## Navegação

- Para entender os detalhes técnicos dos contratos: [Protocolo blockchain, SBTs e contratos inteligentes](./protocol-blockchain-sbt.md)
- Para ver como o SaaS integra com isso: [Impactos arquiteturais](./architecture-impacts.md)
- Para entender o porquê disso tudo: [Visão geral](./vision.md)
