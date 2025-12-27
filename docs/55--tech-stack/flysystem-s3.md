---
title: Flysystem S3
subtitle: Versão 3.0
description: Abstração de sistema de arquivos para armazenamento em nuvem.
author: Time Alpha Clinic
status: active
---

> 🍞 **Caminho**: [Home](../../README.md) > [Stack Tecnológica](./README.md) > [Flysystem S3]

# 🛠️ Flysystem S3

**Gerencia o upload e armazenamento de arquivos em Object Storage compatível com S3.**

> 🏷️ **Categoria**: Backend | 🚀 **Versão**: 3.0
>
> ![Status](https://img.shields.io/badge/Status-Em_Uso-success?style=flat-square)
> ![Licença](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

---

## 🌍 Contexto de Mercado & Alternativas

Armazenar uploads no disco local do servidor é um anti-pattern em aplicações escaláveis ( impede auto-scaling, backup difícil).

### Alternativas Consideradas
*   **Local Disk**: Usado apenas em desenvolvimento.
*   **FTP/SFTP**: Lento e inseguro para aplicações web modernas.
*   **Google Cloud Storage / Azure Blob**: Bons, mas o protocolo S3 é o padrão de fato da indústria, suportado por AWS, MinIO, DigitalOcean, Cloudflare R2, etc.

### 🏆 Por que escolhemos Flysystem S3?
1.  **Agnóstico**: O código não sabe se está salvando na AWS, DigitalOcean ou MinIO local. Apenas usa o driver `s3`.
2.  **Performance**: Permite gerar URLs assinadas (Presigned URLs) para uploads/downloads diretos, aliviando o servidor.
3.  **Segurança**: Buckets privados por padrão, com acesso controlado via aplicação.

---

## 🏗️ Implementação no Projeto

Usado para armazenar avatares de usuários, documentos de pacientes e anexos do sistema.

### 📂 Estrutura de Arquivos

```text
config/filesystems.php  # Configuração dos discos
app/Services/FileService.php # Serviço centralizador de uploads
```

### 🧩 Padrões Adotados
*   **Pastas por Tenant**: Arquivos são organizados em `tenant_{id}/{resource}/{file}`.
*   **Visibilidade**: Arquivos sensíveis (prontuários) são `private` e servidos via URLs temporárias ou Proxy. Arquivos públicos (logos) são `public`.

### ⚠️ Desafios & Soluções
> [!NOTE]
> **Desafio**: Testar uploads S3 localmente sem internet ou custos.
> **Solução**: Uso do **MinIO** via Docker em desenvolvimento, que simula uma API S3 perfeita localmente.

---

## 📚 Recursos & Referências

### 🔗 Links Oficiais
*   [Laravel Filesystem](https://laravel.com/docs/12.x/filesystem)
*   [Flysystem Docs](https://flysystem.thephpleague.com/docs/)

### 📘 Documentação Interna Relacionada
*   [DevOps & Storage](../../40--tech-manual/50--devops/README.md)
