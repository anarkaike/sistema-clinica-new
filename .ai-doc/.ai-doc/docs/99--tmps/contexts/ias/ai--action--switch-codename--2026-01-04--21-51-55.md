# 🔄 Protocolo: Trocar Codinome / Sessão Ativa

> **ID**: `TROCAR-CODINOME`  
> **Objetivo**: Encerrar com segurança a persona atual e assumir um novo codinome (ou iniciar outra sessão) mantendo rastreabilidade em identidades, tasks, planos e Break Room.  
> **Quando usar**: Usuário solicita “assuma o codinome X” durante uma sessão já em andamento ou quer migrar tarefas para outro agente.

---

## 🧭 Pré-Requisitos
1. **Checklist ativo**: confirme quais itens do Kernel compilado (`.ai-doc/ai-instructions.md`) já foram cumpridos com o codinome atual.
2. **Task & Plano**: identifique todas as tasks/plans associados ao codinome corrente (arquivos em `.ai-doc/data/tasks/33--in-dev/` + `.ai-doc/data/analysis/findings/`).
3. **Identidade**: consulte a identidade ativa em `.ai-doc/data/identity/identities.json`.

---

## 🧩 Passo a Passo
### 1. 🔚 Encerrar Persona Atual
1. Atualize o registro de identidade ativa em `.ai-doc/data/identity/identities.json`:
   - `updated`: timestamp agora.
   - Seção **Daily** (“Onde estou/Para onde vou”) indicando que a sessão será pausada ou transferida.
   - Registrar nas **Tasks** qual item permanece ativo e que será assumido por outro codinome.
2. No arquivo da task em progresso, adicione nota no topo:  
   `> Handoff: liberado pelo AI-ATUAL em YYYY-MM-DD HH:MM, aguardando novo agente.`
3. Caso um plano em `.ai-doc/data/analysis/findings/` esteja ativo, acrescente nota semelhante na seção de status (ex.: `Handoff aguardando novo responsável`).
4. Faça um registro rápido no `.ai-doc/data/tasks/11--coffe-break/README.md` explicando:
   - Motivo da troca (ex.: usuário solicitou AI-HOKAGE).
   - Tasks/planos impactados.
   - Próximos passos esperados.

### 2. 🆕 Ativar Novo Codinome
1. Atualize a identidade ativa em `.ai-doc/data/identity/identities.json` para refletir o novo codinome.
2. Atualize o frontmatter (`updated`) e seções “De onde vim / Onde estou / Para onde vou” refletindo o novo contexto recebido.
3. Movimente as tasks que assumirá:
   - Renomeie arquivos em `.ai-doc/data/tasks/33--in-dev/` para o novo prefixo (`mv AI-ANTIGO--TASK... AI-NOVO--TASK...`).
   - Dentro da task, registre: `Assumido por AI-NOVO em YYYY-MM-DD HH:MM após handoff do AI-ANTIGO`.
4. Ajuste planos relacionados em `.ai-doc/data/analysis/findings/` (atualizar autor/status se o novo agente continuar o mesmo plano).

### 3. ✅ Confirmar Consistência
1. Checklist obrigatório: marque no relatório ao usuário quais itens já estavam prontos e quais retomará.
2. Responder ao usuário anunciando o novo codinome, citando que o protocolo `TROCAR-CODINOME` foi executado.
3. Continuar execução seguindo as instruções da nova identidade.

---

## 📌 Observações Importantes
- Nunca descarte a identidade anterior: sempre registre o handoff para manter histórico auditável.
- Se o usuário quiser apenas testar outra persona sem transferir tasks, finalize a resposta explicando que é necessário completar (ou pausar) os itens acima antes de mudar.
- Caso múltiplas sessions/IDEs estejam ativas, repita este protocolo em cada ambiente para manter sincronia.

---

## 📂 Referências
- `.ai-doc/ai-instructions.md`
- `.ai-doc/data/tasks/README.md`
- `.ai-doc/data/identity/identities.json`
- `.ai-doc/ai-instructions.md`
