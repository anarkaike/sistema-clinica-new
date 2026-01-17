# Visão geral e norte cognitivo da plataforma

Este documento descreve a **visão de longo prazo** para a plataforma, considerando:

- SaaS **multi‑vertical**, com `market_verticals`, `plans` e `modules` controlando menus, telas e recursos.
- Um futuro **open source**, onde qualquer empresa pode rodar sua própria instância.
- Uma **camada de protocolo em blockchain** (com SBTs e contratos inteligentes) que conecta todas essas instâncias em uma **rede de identidade, reputação e benefícios**.

Se quiser ver diretamente a parte técnica, consulte o documento de [protocolo blockchain, SBTs e contratos inteligentes](./protocol-blockchain-sbt.md). Para entender melhor os impactos estruturais no código, veja [Impactos arquiteturais no SaaS multi‑vertical](./architecture-impacts.md).

---

## Contexto: de SaaS setorial para plataforma multi‑vertical

A plataforma não será exclusiva do setor de saúde. O objetivo é atender **diversos mercados**, controlando:

- `market_verticals`: segmento (saúde, estética, educação, serviços, etc.).
- `plans`: planos comerciais, níveis de acesso, limites de uso.
- `modules`: conjunto de telas, menus e funcionalidades disponíveis em cada plano/vertical.

Isso significa que, com o tempo, poderemos ter, por exemplo:

- Uma clínica de estética usando módulos de agenda, pacientes, prontuário e financeiro.
- Uma escola usando módulos de matrícula, turmas, alunos, boletins.
- Um escritório de serviços usando módulos de contratos, clientes, faturamento.

Apesar de cada vertical ter o seu conjunto de telas e regras específicas, existe **algo em comum** entre todos:

- Pessoas (usuários finais, clientes, alunos, pacientes).
- Organizações (empresas, clínicas, escolas, lojas).
- Relacionamentos e contratos (plano, assinatura, vínculo, prestação de serviço).
- Reputação, confiança e histórico (pagamentos cumpridos, presença, comportamento, avaliações).

É exatamente nessa camada comum que entra a ideia de **blockchain e SBTs**.

---

## Norte cognitivo: uma camada de confiança compartilhada

A visão de futuro não é "colocar tudo em blockchain". Pelo contrário, é manter o **core transacional** da plataforma (Laravel + banco relacional + Vue) como está, e adicionar uma **camada extra de confiança e interoperabilidade**, com as seguintes características:

1. **Identidades e credenciais portáveis**
   - Uma pessoa pode ser cliente/aluno/paciente em **várias empresas** que usam a plataforma (ou forks open source), mas continua sendo **a mesma pessoa**.
   - Uma empresa pode emitir **credenciais** (via SBT ou estruturas on‑chain) que outra empresa consiga verificar com segurança.
   - A identidade não fica presa a uma única base de dados isolada.

2. **Reputação compartilhada (opt‑in)**
   - Históricos como "comparece às consultas", "paga em dia", "não falta às aulas" podem ser resumidos em **indicadores de reputação**.
   - Empresas que optarem por participar da rede podem **consultar** essa reputação (respeitando LGPD e consentimentos).
   - Isso abre espaço para módulos de **análise de risco, crédito, benefícios e fidelidade** multi‑empresa.

3. **Rede de benefícios e parcerias**
   - Uma clínica pode dar vantagens a clientes com certo status de reputação ou certificação, mesmo que esse status venha de outra empresa participante da rede.
   - Um "programa de fidelidade" ou "clube de benefícios" se torna **transversal** entre múltiplas instâncias da plataforma.

4. **Provas fortes para auditoria e compliance**
   - No lugar de confiar apenas em logs internos, podemos ter **provas criptográficas** de:
     - Em que momento um consentimento foi dado.
     - Quando um contrato foi aceito.
     - Quando um evento sensível foi registrado (p.ex., no‑show, presença, conclusão de curso).
   - Isso vale para saúde, educação, serviços financeiros leves e outros contextos onde confiança é crítica.

5. **Open source como padrão, não apenas produto**
   - Como o código será open source, qualquer empresa pode rodar sua própria instância.
   - Se todas falarem com a **mesma camada de protocolo** (mesma rede, mesmos contratos), o ecossistema cresce naturalmente:
     - Módulos criados por terceiros podem ser compatíveis com várias instâncias.
     - Credenciais tornam‑se reutilizáveis entre empresas, reduzindo fricção para usuários finais.

Essa visão é detalhada nas seções de [benefícios e casos de uso](./benefits-use-cases.md), com exemplos por vertical.

---

## Princípios orientadores

Para que essa visão seja saudável e sustentável, alguns princípios são fundamentais.

### 1. **Separação entre operação e protocolo**

- Operação diária (CRUD, relatórios, dashboards, filas, agendamentos) continua no **banco relacional**, sob controle total da aplicação.
- O blockchain entra como **camada de prova e interoperabilidade**, onde gravamos:
  - Identidades e credenciais.
  - Metadados necessários para verificar estados importantes (ex.: consentimento válido).
  - Hashes ou âncoras de logs/auditorias.

Essa separação é explicada mais a fundo em [Impactos arquiteturais no SaaS multi‑vertical](./architecture-impacts.md).

### 2. **Privacidade e LGPD em primeiro lugar**

- Nunca armazenar dados pessoais sensíveis em texto aberto on‑chain.
- Trabalhar com **hashes, IDs pseudonimizados e referências** a dados off‑chain.
- Definir um modelo de **consentimento granulado**, para que o usuário possa optar por compartilhar ou não sua presença em determinadas redes de reputação.

As implicações legais e de compliance aparecem em mais detalhes em [Estratégia de implementação, desafios e riscos](./implementation-challenges.md).

### 3. **Opt‑in em todos os níveis**

- Empresas podem optar por **não usar** blockchain e ainda assim aproveitar 100% do core da plataforma.
- Mesmo dentro de uma empresa que optou pelo uso da rede, módulos específicos podem usar ou não as funcionalidades on‑chain.
- Usuários finais (pessoas) devem ter **controle** sobre o quanto de sua reputação/identidade é compartilhada com terceiros.

### 4. **Neutralidade de vertical**

- O protocolo em si não "sabe" se está lidando com saúde, educação ou outro segmento.
- Ele entende conceitos genéricos, como **Pessoa, Organização, Credencial, Reputação, Evento, Benefício**.
- Os significados específicos ("consulta", "aula", "sessão", "contrato") são definidos ao nível de módulo/vertical.

Esse desenho neutro é detalhado no documento de [protocolo blockchain, SBTs e contratos inteligentes](./protocol-blockchain-sbt.md).

### 5. **Compatibilidade incremental e versionada**

- Contratos inteligentes e formatos de credencial precisam de **versionamento claro**.
- A plataforma deve conseguir:
  - Ler credenciais antigas mesmo após evolução de versões.
  - Introduzir novos tipos de credenciais sem quebrar integrações existentes.

Esse tema reaparece na discussão de [desafios e riscos de implementação](./implementation-challenges.md).

---

## Norte evolutivo para o produto

Ao longo dos anos, a plataforma pode seguir um caminho semelhante a este (meramente ilustrativo, não é um roadmap fixo):

1. **Fase 0 – Core forte, sem blockchain**
   - Foco absoluto em estabilizar:
     - Domínios principais (agenda, cadastros, financeiro, etc.).
     - Modelo multi‑tenant, `market_verticals`, `plans`, `modules`.
     - Experiência de uso, performance e segurança no stack atual.

2. **Fase 1 – Identidade e credenciais off‑chain, com design pensando no futuro on‑chain**
   - Definição de **modelos de identidade e credencial no banco relacional**.
   - Criação de eventos de domínio (`UserVerified`, `OrgVerified`, `ReputationUpdated`, etc.).
   - Camada de serviços com interfaces que já refletem o futuro protocolo, mas usando apenas armazenamento local.

3. **Fase 2 – Experimentos controlados com blockchain em ambiente de teste**
   - Implantar contratos em **testnet**.
   - Criar adaptadores que implementam as interfaces definidas na Fase 1, mas persistindo também on‑chain.
   - Validar latência, custos, volume, ergonomia de desenvolvimento.

4. **Fase 3 – Recursos opcionais para clientes específicos**
   - Ativar o "módulo de rede" para alguns clientes piloto, via `plan`/`module`.
   - Fornecer recursos como:
     - Prova de consentimento.
     - Credenciais profissionais.
     - Reputação de frequência/no‑show.
   - Tudo ainda em modo **opt‑in** e com experimentação bem controlada.

5. **Fase 4 – Ecossistema e parcerias**
   - Comunicar a visão para a comunidade open source.
   - Permitir que outros projetos usem o mesmo protocolo.
   - Criar módulos adicionais que exploram a **rede de benefícios e reputação**.

Detalhes práticos de cada etapa estão explorados em [Estratégia de implementação, desafios e riscos](./implementation-challenges.md).

---

## Papel da comunidade open source

Como a intenção é tornar o sistema open source, a comunidade terá um papel central:

- **Co‑criação de padrões**
  - Discutir e propor formatos de credenciais que sejam úteis para diferentes verticais.
  - Sugerir melhorias de protocolo para tornar a rede mais segura e acessível.

- **Implementação de módulos compatíveis**
  - Construir módulos que se pluguem à plataforma e reutilizem a camada de protocolo (ex.: scoring, marketplace de benefícios, integrações com outros serviços).

- **Governança da rede**
  - Debater qual o melhor modelo de governança (mais centralizado, mais distribuído, consórcios, etc.).
  - Discutir modelos de financiamento e incentivo para participantes da rede de benefícios.

Essas questões de governança, risco e incentivo são exploradas em [Estratégia de implementação, desafios e riscos](./implementation-challenges.md).

---

## Próximos passos conceituais

Antes mesmo de qualquer linha de código relacionada a blockchain, alguns próximos passos conceituais são:

1. **Refinar o modelo de identidade e credencial genérica**
   - Quais atributos são comuns entre verticais?
   - Como representar relacionamentos (pessoa ↔ organização ↔ plano ↔ credenciais)?

2. **Identificar casos de uso de maior impacto**
   - Em quais cenários a camada de confiança compartilhada agrega mais valor?
   - Quais verticais se beneficiam primeiro (saúde, educação, serviços recorrentes)?

3. **Mapear riscos legais e de privacidade**
   - Quais dados podem ou não estar associados a identificadores on‑chain?
   - Que mecanismos de consentimento e revogação serão necessários?

4. **Definir critérios de entrada para a Fase 2 (testes em blockchain)**
   - Nível mínimo de maturidade do core.
   - Indicadores de que faz sentido iniciar experimentos (clientes interessados, demandas específicas, etc.).

Esses temas são aprofundados em [Benefícios, recursos e potencialidades](./benefits-use-cases.md) e em [Estratégia de implementação, desafios e riscos](./implementation-challenges.md).

---

## Para onde ir a partir daqui

Se você chegou até aqui e quer continuar explorando a visão de futuro, alguns caminhos naturais são:

- Entender **como o protocolo em si funcionaria**:
  - → [Protocolo blockchain, SBTs e contratos inteligentes](./protocol-blockchain-sbt.md)
- Ver **como isso impacta o código e a arquitetura** do SaaS:
  - → [Impactos arquiteturais no SaaS multi‑vertical](./architecture-impacts.md)
- Explorar **benefícios práticos e casos de uso concretos**:
  - → [Benefícios, recursos e potencialidades](./benefits-use-cases.md)
- Avaliar **desafios, riscos e plano de ataque** para implementação futura:
  - → [Estratégia de implementação, desafios e riscos](./implementation-challenges.md)

Este documento é o ponto de partida conceitual. Os demais se aprofundam em aspectos específicos, sempre mantendo a ideia central: **uma plataforma multi‑vertical e open source, conectada por uma camada de confiança compartilhada em blockchain, que cria uma ponte estável entre empresas, usuários e benefícios.**
