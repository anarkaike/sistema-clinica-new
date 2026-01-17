# Protocolo blockchain, SBTs e contratos inteligentes

Este documento aprofunda a parte mais **técnica e conceitual** da visão:

- Como imaginar uma **camada de protocolo em blockchain** para a plataforma.
- O papel de **SBTs (Soulbound Tokens)** como identidades e credenciais não transferíveis.
- Como **contratos inteligentes** podem registrar eventos importantes (consentimentos, reputação, benefícios).
- Como manter esse protocolo **independente de vertical** e adequado à realidade de um SaaS multi‑tenant.

Se quiser ver o contexto geral e o "porquê" desta ideia, consulte a [visão geral e norte cognitivo](./vision.md). Para impactos no código Laravel/Vue e no modelo multi‑vertical, veja [Impactos arquiteturais no SaaS multi‑vertical](./architecture-impacts.md).

---

## Objetivo do protocolo

O protocolo tem um objetivo simples e ambicioso ao mesmo tempo:

> Criar uma camada comum de **identidade, credenciais e reputação**, que possa ser usada por qualquer instância da plataforma (SaaS ou self‑hosted), e até por outros sistemas, mantendo privacidade, interoperabilidade e opt‑in.

Em termos práticos, isso significa que:

- Uma **pessoa** que se relaciona com várias empresas (clientes da plataforma) pode:
  - Ser reconhecida de forma consistente.
  - Reutilizar credenciais já emitidas (verificação de identidade, reputação, certificações).
- Uma **empresa** pode emitir credenciais para pessoas e para outras organizações, e essas credenciais podem ser verificadas por terceiros.
- A **rede** como um todo se beneficia de um histórico de confiabilidade compartilhado, sem centralizar tudo em um único banco privado.

Esse objetivo está alinhado com o norte definido em [Visão geral e norte cognitivo](./vision.md) e gera diversos [benefícios e casos de uso concretos](./benefits-use-cases.md).

---

## Principais blocos do protocolo

Para permanecer neutro em relação a verticais, o protocolo trabalha com alguns blocos genéricos.

### 1. Identidades

**Identidade de Pessoa (User Identity)**

- Representa um indivíduo (pessoa física) que interage com uma ou várias empresas.
- Pode ser materializada como um SBT do tipo `UserIdentity`, emitido por uma ou mais organizações confiáveis.
- A identidade não carrega dados pessoais em claro, mas sim:
  - Referências a dados off‑chain.
  - Hashes de atributos (ex.: hash de CPF, e‑mail, etc.).
  - Metadados de verificações realizadas.

**Identidade de Organização (Org Identity)**

- Representa uma empresa/organização que roda a plataforma ou consome seus serviços.
- Pode ser um SBT do tipo `OrgIdentity`, emitido, por exemplo, por um operador de rede ou por entidades de confiança.
- Pode referenciar documentação de KYC/KYB off‑chain, com hashes e links controlados.

### 2. Credenciais

Credenciais são "selos" ou "atestados" emitidos por uma entidade sobre outra. Exemplos:

- Verificação de identidade concluída.
- Profissional habilitado em determinado conselho (para vertical de saúde).
- Aluno matriculado em curso ou certificado concluído (para educação).
- Cliente com plano ativo, boa reputação de pagamento ou status VIP (para serviços em geral).

Estas credenciais podem ser representadas como:

- **SBTs específicos** (um token por tipo de credencial).
- Ou **registros em contratos de registro de credenciais**, onde o SBT principal referencia múltiplas credenciais.

A semântica de cada credencial é responsabilidade do **módulo** e do **market_vertical**, mas o formato de dados segue padrões compartilhados.

### 3. Reputação

Reputação é um resumo agregador de eventos históricos relevantes, por exemplo:

- Presença/no‑show a compromissos.
- Pagamentos em dia ou atrasados.
- Avaliações recebidas (estrelas, NPS, feedbacks).

O protocolo não precisa definir exatamente **como** calcular reputação (isso pode variar), mas pode padronizar:

- Como representar um **score de reputação** (ex.: 0–100, com bandas).
- Como registrar eventos que compõem o histórico.
- Como versionar o algoritmo ou a política de cálculo.

Isso abre espaço para módulos avançados de reputação, descritos em [Benefícios, recursos e potencialidades](./benefits-use-cases.md).

### 4. Eventos de prova (logs âncora)

Além de identidades e credenciais, o protocolo pode registrar **âncoras de eventos sensíveis**, como:

- Assinatura de consentimento.
- Aceite de termos contratuais.
- Registro de ação crítica (ex.: acesso a prontuário, publicação de laudo, emissão de certificado).

Nesses casos, o blockchain guarda apenas um **hash** que serve como âncora de auditoria, enquanto o conteúdo completo permanece off‑chain.

Essa abordagem é importante por razões de privacidade, detalhadas em [Estratégia de implementação, desafios e riscos](./implementation-challenges.md).

---

## Estrutura geral dos contratos inteligentes

A seguir, um esboço conceitual (não código) da estrutura de contratos.

### 1. Registro de identidades

Um contrato `IdentityRegistry` poderia oferecer funções como:

- `registerUserIdentity(subject, dataHash, metadata)`
- `updateUserIdentity(subject, newDataHash, metadata)`
- `registerOrgIdentity(org, dataHash, metadata)`
- `getIdentity(subjectOrOrg)` → retorna metadados e hashes.

Características desejáveis:

- **Imutabilidade de histórico**: atualizações não apagam o passado; criam versões.
- **Eventos**: cada alteração emite um evento, facilitando indexação e auditoria.
- **Autorização**: apenas emissores autorizados podem registrar/atualizar identidades; usuários podem ter algum grau de controle nas atualizações.

### 2. Registro de credenciais

Um contrato `CredentialRegistry` poderia lidar com:

- `issueCredential(issuer, subject, type, dataHash, expiresAt, metadata)`
- `revokeCredential(credentialId, reason)`
- `getCredential(credentialId)`
- `listCredentials(subject, filter)`

Onde:

- `issuer`: endereço da organização que emite a credencial.
- `subject`: pessoa ou organização que recebe.
- `type`: identificador do tipo de credencial (ex.: `PROFESSIONAL_LICENSE`, `COURSE_COMPLETED`, `VIP_STATUS`).
- `dataHash`: hash dos dados off‑chain que explicam detalhes.

### 3. Registro de reputação

Um contrato `ReputationRegistry` poderia oferecer:

- `appendReputationEvent(subject, category, value, metadataHash)`
- `getReputationScore(subject, category)`

A lógica de cálculo do score pode ficar:

- Inteiramente on‑chain (mais transparente e auditável).
- ou off‑chain, com o on‑chain apenas registrando eventos e o score sendo publicado periodicamente.

### 4. Registro de âncoras de auditoria

Um contrato `AuditAnchor` poderia:

- `anchorLogBatch(rootHash, period, metadata)`
- Permitir verificar que um conjunto de logs off‑chain pertence a um batch com aquele `rootHash` (árvore de Merkle, por exemplo).

Esse tipo de contrato é particularmente útil para:

- Provar integridade de logs de acesso.
- Provar que o histórico não foi reescrito.

---

## SBTs na prática

Os **Soulbound Tokens** entram como uma forma de representar elementos que não deveriam ser transferíveis entre carteiras.

### Exemplos de SBTs no contexto da plataforma

1. **SBT de identidade pessoal (`UserIdentitySBT`)**
   - Emitido para uma pessoa quando sua identidade passa por um processo de verificação.
   - Não transferível.
   - Pode conter (via metadados ou vínculos a registros):
     - Identificadores pseudonimizados.
     - Hashes de documentos.
     - Referência a credenciais vinculadas.

2. **SBT de identidade organizacional (`OrgIdentitySBT`)**
   - Representa uma empresa/organização.
   - Também não transferível.
   - Usado para provar que um endereço on‑chain representa uma empresa real, possivelmente verificada.

3. **SBT de credencial agregada (`CompositeCredentialSBT`)**
   - Em vez de criar um token por credencial, podemos agrupar credenciais sob um SBT que funciona como "carteira de títulos".
   - Útil para representar, por exemplo:
     - Histórico de certificações em educação.
     - Conjunto de habilitações profissionais.

4. **SBT de reputação resumida (`ReputationBadgeSBT`)**
   - Representa um estado de reputação estável (ex.: "score acima de X por Y meses").
   - Facilita consumo por terceiros sem precisar ler todo o histórico de eventos.

Esses SBTs se encaixam nos casos de uso descritos em [Benefícios, recursos e potencialidades](./benefits-use-cases.md).

---

## Neutralidade em relação a verticais

Apesar de exemplos específicos (saúde, educação, etc.), o protocolo deve ser neutro.

### Estratégia de neutralidade

- O nível de protocolo só enxerga **conceitos genéricos**:
  - Pessoa, Organização.
  - Credencial (tipo, emissor, sujeito, validade).
  - Evento de reputação (categoria, valor, data).
  - Âncora de auditoria.
- Os significados de alto nível são interpretados pelos **módulos de vertical** na aplicação:
  - Um evento de reputação com categoria `ATTENDANCE` pode significar presença em consulta (saúde) ou em aula (educação).
  - Uma credencial `PROFESSIONAL_LICENSE` pode representar CRM, CRO, registro de professor, etc.

Essa separação permite que a mesma base de contratos sirva a múltiplos mercados, como discutido em [Visão geral e norte cognitivo](./vision.md).

---

## Multi‑tenant, plans e modules

Na aplicação atual, a habilitação de recursos é controlada por `market_verticals`, `plans` e `modules`. O protocolo precisa se integrar bem com isso.

### Integração sugerida

- Cada **tenant** (empresa) tem um identificador on‑chain (Org Identity) opcional.
- Cada `plan` ou `module` pode:
  - Habilitar ou não o uso de partes do protocolo (identidade, credenciais, reputação, auditoria).
  - Definir parâmetros como:
    - Quem paga taxas de transação (empresa vs operador da rede).
    - Quais tipos de credenciais podem ser emitidos.

Isso é explorado em mais detalhes em [Impactos arquiteturais no SaaS multi‑vertical](./architecture-impacts.md).

---

## Versões e evolução do protocolo

Como o protocolo viverá por muito tempo, é crucial pensar em evolução.

### Princípios de evolução

- **Versionamento explícito**
  - Contratos possuem versões (`v1`, `v2`, etc.).
  - Tipos de credenciais e eventos têm identificadores estáveis.

- **Compatibilidade retroativa sempre que possível**
  - Novos contratos podem ler dados de contratos antigos.
  - Credenciais antigas continuam válidas conforme políticas definidas (revogação, expiração, migração).

- **Migração gradual**
  - Em vez de um "big bang" que substitui tudo, a migração pode ser:
    - Emitir novas credenciais em contratos novos.
    - Manter consultas em múltiplas fontes enquanto durar o período de transição.

Os desafios dessa evolução, inclusive de governança, são discutidos em [Estratégia de implementação, desafios e riscos](./implementation-challenges.md).

---

## Considerações de privacidade e LGPD

Ao lidar com identidades e reputação, privacidade é central.

### Boas práticas previstas

- Gravar **apenas hashes e metadados mínimos** on‑chain.
- Manter dados pessoais sensíveis **off‑chain**, sob controle de cada empresa/tenant.
- Utilizar **pseudonimização** e, quando necessário, técnicas adicionais (ex.: salting dos hashes, off‑chain encryption).
- Garantir mecanismos de **revogação lógica** (mesmo que os registros on‑chain sejam imutáveis, é possível declarar que uma credencial não é mais considerada válida).

Esse equilíbrio entre prova criptográfica e direitos do titular dos dados é aprofundado em [Estratégia de implementação, desafios e riscos](./implementation-challenges.md).

---

## Relação com a arquitetura da aplicação

O protocolo não existe isolado: ele precisa ser consumido e alimentado pela aplicação.

- No backend Laravel:
  - Serviços que encapsulam chamadas aos contratos.
  - Eventos de domínio que disparam gravações on‑chain.
  - Jobs assíncronos para lidar com latência e falhas.

- No frontend (Vue/Inertia):
  - Exposição de estados on‑chain em telas ("identidade verificada", "credencial emitida", etc.).
  - Possível integração com carteiras (para assinaturas de mensagens/consentimentos).

Esses impactos são descritos em detalhes em [Impactos arquiteturais no SaaS multi‑vertical](./architecture-impacts.md).

---

## Onde este documento se encaixa no todo

Este texto é a peça central da parte técnica de protocolo. Para compor a visão completa:

- Comece pela [Visão geral e norte cognitivo](./vision.md) para entender o **porquê**.
- Use este documento como referência para o **como estrutural do protocolo**.
- Consulte [Benefícios, recursos e potencialidades](./benefits-use-cases.md) para ver **para que tudo isso serve na prática**.
- Leia [Impactos arquiteturais no SaaS multi‑vertical](./architecture-impacts.md) para entender **como encaixar o protocolo no código e na infra**.
- E finalize com [Estratégia de implementação, desafios e riscos](./implementation-challenges.md) para ter uma visão realista dos **passos, dificuldades e pontos de atenção**.

Assim, a plataforma deixa de ser apenas um SaaS multi‑vertical e passa a ser também um **protocolo de confiança e interoperabilidade** entre empresas, usuários e ecossistemas, pronto para evoluir quando chegar a hora certa de tirar estas ideias do papel.
