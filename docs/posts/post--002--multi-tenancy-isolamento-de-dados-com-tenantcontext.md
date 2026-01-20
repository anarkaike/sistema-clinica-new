# Multi-Tenancy: isolamento de dados com TenantContext

Toda empresa quer segurança sem fricção. Isolar dados por clínica (tenant) é uma forma elegante de garantir isso sem complicar a operação.

## O desafio
Manter um único banco, com múltiplas clínicas, isolando acesso e cache sem duplicar infraestrutura.

## A decisão técnica
Implementei `TenantContext` e o middleware `TenantRequestContext` para extrair e propagar `business_id`, configurar prefixos de cache/sessão e enriquecer logs. Models usam `TenantOwned` para preencher `business_id` automaticamente.

## O impacto
Isolamento real de dados, menor custo operacional e previsibilidade. Escala com segurança e fica simples de manter.

## Hashtags
#multitenancy #laravel #php #saas #security #backend #cleanarchitecture #scalability #softwaredesign #devlead #tech

## Prompt de imagem (Nano Banana)
Diagrama simples mostrando múltiplos “tenants” separados por cores, com um banco de dados central e setas organizadas; estilo limpo e moderno, tom profissional.
