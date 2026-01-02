# AI-DOC-ARQUITETO — Multi-Agent & Multi-IDE Sync

## 1. Objetivo
Criar um protocolo operacional para que múltiplos agentes de IA e humanos, conectados a diferentes IDEs, trabalhem simultaneamente nas mesmas bases (.ai-doc + código) sem colisões. O foco é dar consciência mútua (quem está ativo, em qual IDE e qual tarefa) e reduzir riscos de conflitos ou divergências documentais.

## 2. Premissas
- **Fonte única de verdade**: `.ai-doc` continua sendo o kernel de identidade e tarefas.
- **Rituais obrigatórios**: `npm run ai:list-ids` para onboarding + atualização das fichas em `.ai-doc/ids/*`.
- **Telemetria leve**: informações de presença e tasks não devem depender de serviços externos; tudo versãoável.
- **WIP disciplinado**: limites já descritos em `.ai-doc/tasks/README.md` continuam vigentes (≤3 tasks por agente).

## 3. Fluxo de Handshake (por IDE)
1. **Painel** (`ai:list-ids`): cada IDE inicia exibindo métricas + status das IAs/DEVs.
2. **Escolha & Registro**: após o usuário confirmar codinome + nome, atualizar o arquivo em `.ai-doc/ids/*`.
3. **Presença** (novo): criar/atualizar `./.ai-doc/contexts/presence/AI-NOME.json` contendo:
   ```json
   {
     "identity": "AI-DOC-ARQUITETO",
     "ide": "Cursor",
     "hostname": "junio-mac",
     "started_at": "2025-12-30T16:51:00-03:00",
     "task": ".ai-doc/tasks/33--in-dev/AI-DOC-ARQUITETO--TASK-20251230-kernel-institucional.md",
     "status": "focused"
   }
   ```
4. **Broadcast textual**: anexar referência desta presença ao topo da task ativa (campo Observações) para outros agentes saberem quem está tocando o quê.

## 4. Consciência Cruzada
- **Painel enriquecido**: o script `ai:list-ids` pode ler `contexts/presence/*.json` para mostrar IDE atual e timestamp junto com cada IA.
- **Métricas globais**: painel já apresenta contagem de IAs/DEVs e tasks. Estender para incluir "IDE ativas" com base nesses JSONs.
- **Alertas de colisão**: se dois agentes selecionarem a mesma task, o painel deve marcar com `⚠️` e sugerir coordenação manual (via message log ou checklist na task).

## 5. Protocolo de Trabalho Paralelo
1. **Reserva explícita**: ao começar tarefa, adicionar no arquivo da task: `> Em andamento por [CODINOME] @ [IDE] desde [data].`
2. **Notas de Handoff**: antes de encerrar sessão, registrar em `## Handoff` da task o estado atual + próximos passos.
3. **Checklist sincronizado**: cada agente atualiza itens específicos usando prefixo `- [ ] (AI-NOME) item` para atribuição clara.
4. **Comunicação rápida**: usar `.ai-doc/contexts/logbook.md` (a criar) como mural de mensagens assíncronas entre agentes/IDEs.

## 6. Tratativa de Erros Cruzados
- **Passo 1**: ao detectar conflito (ex.: testes quebrando em outra IDE), registrar no logbook + na task afetada.
- **Passo 2**: agentes envolvidos adicionam tag `⚠️` ao checklist e descrevem impacto.
- **Passo 3**: caso o conflito bloqueie release, abrir issue em `.ai-doc/changelog/alerts/` (nova pasta) com contexto, responsáveis e plano.

## 7. Roadmap de Implementação
1. **Infra de presença** (MVP): criar diretório `contexts/presence/` + script utilitário (`npm run ai:presence`) para registrar/remover arquivos JSON.
2. **Painel**: ler presença e mostrar `IA (IDE • há X min)` + destacar múltiplas instâncias da mesma identidade.
3. **Doc Onboarding**: atualizar `humano--bem-vindo--conheca-me.md` e `ai-instructions.md` com este fluxo.
4. **Logbook**: criar `.ai-doc/contexts/logbook.md` com quadro simples (Data | Identidade | IDE | Mensagem).
5. **Alert System**: definir comando `npm run ai:alerts` para checar tasks com múltiplos agentes/IDE e sugerir ações (handoff, merge, etc.).

## 8. Dependências & Riscos
- Necessário alinhar times humanos para sempre atualizar presença; automatizar via scripts auxiliares ajuda.
- Directories `contexts/` e `analysis/` precisam de versionamento cuidadoso para evitar ruídos seriais.
- Sem cuidado, arquivos de presença podem ficar defasados; incluir job de limpeza (remove JSON >24h sem atualização).

## 9. Próximos Passos Imediatos
- [ ] Criar `contexts/presence/` e script de registro.
- [ ] Atualizar onboarding (`humano--bem-vindo--conheca-me.md`) com passos 1-5.
- [ ] Integrar painel (`ai:list-ids`) para ler presença e sinalizar colisões.
- [ ] Popular logbook/manual com exemplos práticos.

> Documento mantido por AI-DOC-ARQUITETO em 2025-12-30 13:51 UTC-03:00.


## ✅ Resolução Final — 2026-01-02

**Status**: Concluída por Cleanup  
**Agente**: AI-SAKURA (processando)  
**Resultado**: Analysis arquivado pós-execução

### 📋 Sumário
- **Tipo**: Arquivo de analysis/plan
- **Motivo**: Sistema de tasks organizado, analysis não mais necessário
- **Ação**: Arquivado para manter estrutura limpa

---
*Analysis movido para done em 2026-01-02 por AI-SAKURA*
