# HTTP client com ETag e retry: performance real

As pessoas não percebem quando tudo funciona, mas sentem imediatamente quando algo demora.

## O desafio
Diminuir tráfego e tornar falhas de rede menos dolorosas.

## A decisão técnica
Centralizei o HTTP client com suporte a **ETag**, cache condicional e **retry** automático em erros temporários. Isso reduz payloads e evita recarregar dados iguais.

## O impacto
Menos consumo de banda, resposta mais rápida e experiência mais estável em conexões instáveis.

## Hashtags
#http #etag #cache #frontend #performance #ux #webdev #arquitetura #tanstackquery #saas

## Prompt de imagem (Nano Banana)
Ilustração de pacotes de dados menores passando por uma rede com checkpoints de cache, estilo flat e tecnológico.
