# Impactos arquiteturais no SaaS multi‑vertical

Este documento descreve como a visão de **protocolo blockchain + SBT + contratos inteligentes** impactaria a arquitetura da plataforma, considerando:

- Backend Laravel multi‑tenant (com `market_verticals`, `plans`, `modules`).
- Frontend Vue/Inertia com módulos e páginas específicos por vertical.
- Futuro open source, com instâncias self‑hosted e forks.

Ele se conecta diretamente à [visão geral e norte cognitivo](./vision.md) e ao desenho de [protocolo blockchain, SBTs e contratos inteligentes](./protocol-blockchain-sbt.md). Para entender os ganhos funcionais, veja [Benefícios, recursos e potencialidades](./benefits-use-cases.md).

---

## Papel da arquitetura atual

A arquitetura atual (Laravel + Vue) já oferece boa base para a visão futura:

- **Multi‑tenant e multi‑vertical**: cada empresa/tenant pode ter conjunto distinto de módulos, menus e recursos.
- **Backend com eventos e filas**: uso de filas (jobs) e eventos de domínio facilita integrar processos assíncronos, como gravações on‑chain.
- **Frontend modular**: páginas como Agenda, Pacientes, Configurações etc. são compostas de componentes reutilizáveis, o que facilita exibir estados adicionais ("verificado on‑chain", "credencial emitida", etc.).

A ideia é **não quebrar** essa arquitetura, mas adicioná‑la com novas camadas bem definidas.

---

## Nova camada de infraestrutura: integração com blockchain

### Serviços de integração

No backend, introduzir uma camada de serviços responsável por falar com a rede blockchain e com os contratos inteligentes definidos em [Protocolo blockchain, SBTs e contratos inteligentes](./protocol-blockchain-sbt.md).

Possível organização (conceitual):

- `App/Services/Blockchain/BlockchainClient`
  - Encapsula detalhes de RPC, provedores (Infura/Alchemy/nó próprio) e serialização.

- `App/Services/Blockchain/IdentityService`
  - Implementa operações do `IdentityRegistry` (registro de identidades de pessoa e organização).

- `App/Services/Blockchain/CredentialService`
  - Implementa operações do `CredentialRegistry` (emissão, revogação, consulta de credenciais).

- `App/Services/Blockchain/ReputationService`
  - Implementa operações do `ReputationRegistry` (eventos de reputação, score, etc.).

- `App/Services/Blockchain/AuditAnchorService`
  - Implementa operações do `AuditAnchor` (âncoras de logs/auditorias).

Esses serviços devem ser usados via **interfaces**, permitindo ter implementações alternativas (ex.: modo off‑chain para quem não quiser usar blockchain).

### Configuração e multi‑tenant

Configurações sensíveis podem ser parametrizadas por tenant/plan:

- RPC endpoint, rede (testnet/mainnet, rede permissionada).
- Endereços dos contratos.
- Estratégias de quem paga as taxas (empresa vs operador da rede).

Isso permite ativar a "camada de protocolo" apenas para clientes e contextos específicos, mantendo a arquitetura multi‑vertical intacta.

---

## Eventos de domínio e jobs assíncronos

### Eventos como ponto de acoplamento

Para minimizar acoplamento entre lógica de negócio e blockchain, operações sensíveis no domínio podem disparar **eventos de domínio**:

- `UserVerified`
- `OrgVerified`
- `ConsentSigned`
- `ContractAccepted`
- `AppointmentNoShowRecorded`
- `LessonCompleted`

Cada evento pode ter um ou mais **listeners** responsáveis por:

- Registrar identidades ou credenciais.
- Registrar eventos de reputação.
- Gravar âncoras em contratos de auditoria.

### Jobs e filas

Como blocos em blockchain têm latência e podem falhar, as chamadas devem ser processadas via **jobs em fila**:

- Listener cria um job do tipo `SyncCredentialToBlockchain`, `AppendReputationEvent`, `AnchorAuditBatch`, etc.
- Job executa a chamada, registra `tx_hash` e atualiza estado local.
- Em caso de falha, o job pode ser reencadeado ou sinalizar erro para inspeção manual.

Esse padrão preserva a responsividade da aplicação principal e é compatível com o uso atual de filas na plataforma.

---

## Modelo de dados: campos on‑chain e off‑chain

### Banco relacional como fonte operacional

O banco relacional continua sendo a **fonte de verdade operacional**:

- Tabelas de usuários, empresas, agendas, contratos, etc.
- Tabelas de logs locais (audit log, activity log).

### Campos de referência on‑chain

Algumas tabelas podem ganhar campos adicionais para se integrar ao protocolo:

- Usuário (pessoa):
  - `onchain_identity_token_id` (ID do SBT de identidade, se existir).
  - `onchain_wallet_address` (caso o usuário traga sua própria carteira).

- Organização (empresa/tenant):
  - `onchain_org_token_id`.
  - Configurações de uso de blockchain por tenant.

- Entidades de consentimento/contrato:
  - `onchain_consent_id` ou `onchain_log_hash`.
  - `tx_hash` da transação relacionada, quando houver.

- Entidades de reputação:
  - `onchain_reputation_anchor_id`.
  - Eventuais metadados de score local vs on‑chain.

Esse formato permite que, mesmo sem verificar a cadeia, o sistema saiba **se existe ou não** um vínculo on‑chain para aquela entidade.

---

## Frontend: UX para estados on‑chain

No frontend (Vue + Inertia), a principal mudança é **exibir e trabalhar com estados on‑chain**.

### Componentes e feedback visual

Possíveis padrões de UX:

- Badges e indicadores em cards e listas:
  - "Identidade verificada on‑chain".
  - "Credencial ativa".
  - "Reputação alta".

- Estados de carregamento/pendência:
  - Ao emitir uma credencial ou registrar um evento, exibir estado "sincronizando" enquanto a transação não confirma.

- Links para exploradores de blocos:
  - Quando for adequado (em redes públicas), permitir que o usuário veja detalhes da transação em um explorador (ex.: link "ver no explorer").

Essas mudanças podem ser aplicadas gradualmente a páginas já existentes (como listagens de usuários, pacientes, alunos, etc.), sem alterar o fluxo principal.

### Integração com carteira (opcional)

Para cenários onde faz sentido o usuário final assinar algo com sua carteira (Metamask, WalletConnect):

- Criar componentes de conexão de carteira.
- Fluxos de assinatura:
  - Backend gera uma mensagem de consentimento.
  - Frontend solicita assinatura via carteira.
  - Assinatura volta para o backend, que valida e dispara eventuais gravações on‑chain.

Esse tipo de integração só é necessário em casos específicos e pode ser restrito a módulos mais avançados.

---

## Multi‑vertical e módulos

O suporte a múltiplos verticais é um ponto chave da arquitetura.

### Ativação por vertical e plano

Cada `market_vertical` e `plan` pode determinar:

- Se o tenant tem acesso à camada de protocolo blockchain.
- Quais **tipos de credenciais** podem ser emitidos.
- Se reputação compartilhada está disponível ou apenas reputação local.

O mecanismo existente de `modules` pode ser reaproveitado para isso, adicionando módulos como:

- `blockchain_identity`
- `blockchain_credentials`
- `blockchain_reputation`
- `blockchain_audit`

### Reutilização de conceitos genéricos

Cada vertical faz binding dos conceitos genéricos do protocolo para seu domínio específico:

- Vertical saúde:
  - Credenciais: profissional habilitado, consentimento de tratamento.
  - Reputação: presença em consultas, aderência a tratamentos.

- Vertical educação:
  - Credenciais: conclusão de cursos, certificações.
  - Reputação: participação, pontualidade, entregas.

- Vertical serviços gerais:
  - Credenciais: verificação de identidade, status de cliente fiel.
  - Reputação: pagamentos em dia, retorno de compra, avaliações.

Essa flexibilidade decorre do design de [protocolo blockchain, SBTs e contratos inteligentes](./protocol-blockchain-sbt.md).

---

## Open source e instâncias self‑hosted

Como a plataforma tende a ser open source, a arquitetura deve levar em conta:

- Instâncias SaaS gerenciadas.
- Instâncias self‑hosted de terceiros.
- Forks com customizações.

### Pontos de atenção arquiteturais

- Configuração do protocolo blockchain deve ser **bem documentada e externa** (env, arquivos de config), para permitir que cada instância escolha se quer participar da rede e em que termos.
- Interfaces dos serviços de integração devem ser claras, permitindo que implementações customizadas sejam injetadas (ex.: outra rede, outro conjunto de contratos).
- A plataforma pode expor **APIs estáveis** para que módulos externos (plugins) consumam e alimentem o protocolo sem acessar diretamente a camada Web3.

Esses aspectos estão conectados também aos temas de **governança e riscos**, em [Estratégia de implementação, desafios e riscos](./implementation-challenges.md).

---

## Segurança, observabilidade e operação

Integrar blockchain implica novos requisitos operacionais.

### Segurança

- Proteção de chaves privadas da "organização emissora" (empresa ou operador da rede).
- Uso de cofres de segredo (HSM, secret managers) em vez de arquivos ou variáveis de ambiente simples.
- Mecanismos de rate limiting e monitoração de chamadas a provedores RPC.

### Observabilidade

- Métricas de latência e erro em operações on‑chain.
- Acompanhamento de mempool, confirmações e falhas de transação.
- Logs correlacionados entre eventos de domínio, jobs e transações blockchain.

### Ferramentas de operação

- Painéis administrativos para:
  - Ver status das integrações por tenant.
  - Verificar se há jobs pendentes ou travados.
  - Rastrear `tx_hash` associados a eventos importantes.

Esses pontos impactam tanto a equipe técnica quanto a equipe de suporte/negócio, como discutido em [Estratégia de implementação, desafios e riscos](./implementation-challenges.md).

---

## Caminho de adoção arquitetural

Em termos de arquitetura, um caminho saudável seria:

1. **Preparar o domínio para eventos e interfaces de serviço**
   - Definir eventos de domínio relevantes.
   - Criar interfaces de serviços (`IdentityPort`, `CredentialPort`, etc.) com implementações puramente off‑chain.

2. **Introduzir uma implementação experimental on‑chain em ambiente de teste**
   - Implementar adaptadores que conversam com contratos em testnet.
   - Validar comportamento e impacto em filas, logging e monitoramento.

3. **Habilitar para poucos tenants e módulos específicos**
   - Experimentar em verticais onde o ganho é mais claro.
   - Coletar feedback e ajustar arquitetura.

4. **Estabilizar, documentar e abrir para comunidade**
   - Documentar padrões de serviço e contratos.
   - Permitir que a comunidade proponha melhorias.

Esse plano de adoção está alinhado com o roteiro de [Estratégia de implementação, desafios e riscos](./implementation-challenges.md).

---

## Conexões com os demais documentos

Para montar a visão completa a partir da perspectiva arquitetural:

- Entenda o **porquê estratégico** em [Visão geral e norte cognitivo](./vision.md).
- Veja **como o protocolo é modelado em blockchain** em [Protocolo blockchain, SBTs e contratos inteligentes](./protocol-blockchain-sbt.md).
- Explore **o que isso agrega de valor** em [Benefícios, recursos e potencialidades](./benefits-use-cases.md).
- Avalie **desafios, riscos e plano de implementação** em [Estratégia de implementação, desafios e riscos](./implementation-challenges.md).

A ideia é que, quando (e se) a plataforma chegar ao ponto de amadurecimento necessário, estas decisões arquiteturais já estejam pensadas e documentadas, tornando a jornada rumo à camada de protocolo o mais suave possível.
