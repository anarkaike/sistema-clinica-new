# TenantContext: o contexto certo no lugar certo

Quando cada request sabe “de quem é”, o sistema fica mais confiável e previsível.

## O desafio
Resolver conflitos de contexto em um SaaS multi-tenant sem espalhar regras no código.

## A decisão técnica
Centralizei a lógica de identificação do tenant em um serviço dedicado, com prioridade clara (header, sessão, usuário, input).

## O impacto
Consistência total no acesso a dados e menos erros difíceis de rastrear.

## Hashtags
#multitenancy #laravel #backend #architecture #saas #cleancode #softwareengineering

## Prompt de imagem (Nano Banana)
Ilustração de um passaporte digital sendo validado antes de acessar um ambiente, estilo clean e tech.
