# FormRequest: validação como contrato

A confiança do usuário vem de uma interface previsível, e isso começa antes mesmo do dado entrar no sistema.

## O desafio
Garantir consistência e segurança sem lotar controllers de validações.

## A decisão técnica
Centralizei regras em FormRequests. Cada endpoint tem seu contrato de entrada explícito, validado antes de qualquer lógica de negócio.

## O impacto
Menos bugs por dados inválidos, código mais limpo e evolução mais segura das APIs.

## Hashtags
#laravel #validation #backend #cleanarchitecture #boaspraticas #api #softwareengineering #dev

## Prompt de imagem (Nano Banana)
Ilustração de um “porteiro” validando entradas de dados com checklists, estilo moderno e profissional.
