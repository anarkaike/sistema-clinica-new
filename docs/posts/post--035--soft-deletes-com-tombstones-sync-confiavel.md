# Soft deletes com tombstones: sync confiável

Apagar dados não é simples quando existem apps offline e histórico a preservar.

## O desafio
Manter consistência entre backend e clientes que sincronizam por delta.

## A decisão técnica
Usei soft deletes e retorno de tombstones nos endpoints de sync, permitindo remoções seguras no cliente.

## O impacto
Catálogo local sempre consistente e menos bugs em sincronização.

## Hashtags
#laravel #softdelete #sync #offlinefirst #backend #data #softwareengineering

## Prompt de imagem (Nano Banana)
Ilustração de registros apagados com marcadores visíveis, estilo clean e claro.
