# 📦 Backlog

Esta pasta contém o **backlog completo** de tasks não priorizadas ou aguardando refinamento.

## 📋 Propósito

Tasks nesta pasta:
- ⏳ Aguardam análise e refinamento
- 📝 Podem estar incompletas ou sem estimativa
- 🔍 Precisam de mais informações antes de serem priorizadas
- 📊 Não foram atribuídas a nenhuma sprint

## 🔄 Fluxo

```
55--backlog → (refinamento) → 22--get-a-new-task → 33--in-dev → 77--done
```

## 📁 Organização

Tasks no backlog podem estar:
- Na raiz da pasta (sem sprint definida)
- Em subpasta `BACKLOG/` para melhor organização
- Aguardando triagem e priorização

## 🎯 Processo de Refinamento

1. **Triagem**: Product Owner/Tech Lead revisa backlog
2. **Análise**: Task é analisada e detalhada
3. **Estimativa**: Complexidade e esforço são estimados
4. **Priorização**: Task recebe prioridade (P0/P1/P2/P3)
5. **Sprint Assignment**: Task é atribuída a uma sprint
6. **Move to Ready**: Task vai para `22--get-a-new-task/SPRINT-XXX/`

## 📊 Métricas

- **Backlog Size**: Total de tasks não priorizadas
- **Age**: Tempo médio que tasks ficam no backlog
- **Refinement Rate**: Tasks refinadas por semana

## 🔗 Referências

- [Tasks README](../README.md)
- [Workflow de Refinamento](../../actions/ACTION--TASK--refine.md)
- [Gestão de Sprints](../../manual/40--tech-manual/sprints.md)
