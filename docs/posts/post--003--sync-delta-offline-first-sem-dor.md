# Sync delta: offline-first sem dor

Nem todo usuário tem conexão perfeita. Em clínicas, o app precisa funcionar mesmo quando a internet falha.

## O desafio
Sincronizar grandes volumes de dados sem sobrecarregar a rede nem o servidor.

## A decisão técnica
Criei endpoints de **delta sync**: o cliente envia `updated_since` e recebe apenas o que mudou, mais tombstones de deletados. Isso reduz tráfego e mantém o catálogo local consistente.

## O impacto
Experiência fluida em dispositivos móveis, menos custo de infraestrutura e dados sempre atualizados.

## Hashtags
#offlinefirst #sync #laravel #backend #mobile #performance #api #arquitetura #saas #dev

## Prompt de imagem (Nano Banana)
Arte mostrando um celular com sinal fraco sincronizando dados com um servidor, estilo flat, tons azuis, sensação de continuidade.
