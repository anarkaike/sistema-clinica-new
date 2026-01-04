> 🍞 **Caminho**: [Home](../README.md) > [Changelog](./README.md) > Guia de Atualização

# 📋 Guia de Atualização do Changelog

**Instruções detalhadas para manutenção do histórico de versões do sistema.**

> 📅 **Última Atualização**: 2025-02-23 | 👤 **Responsável**: Equipe de Desenvolvimento
>
> ![Status](https://img.shields.io/badge/Status-Ativo-success?style=flat-square)
> ![Tipo](https://img.shields.io/badge/Tipo-Guia-green?style=flat-square)

## 📑 Conteúdo

### 🎯 Objetivo
Este guia explica como atualizar o arquivo `changelog.json` para adicionar novas versões e melhorias ao sistema, garantindo que os usuários sejam notificados corretamente sobre as novidades.

---

## 📁 Localização dos Arquivos

*   **Arquivo JSON**: `.ai-doc/data/changelog/changelog.json`
*   **Pasta de Imagens**: `public/changelog-images/`

---

## 🚀 Como Atualizar o Changelog

### 1. Durante o Desenvolvimento (Branch)

Quando você começar a trabalhar em uma nova tarefa/feature:

1.  Abra o arquivo `.ai-doc/data/changelog/changelog.json`.
2.  Adicione uma nova entrada no array `versions` com as informações da sua feature.
3.  **NÃO** atualize o `current_version` ainda (isso será feito antes do deploy).

**Exemplo:**

```json
{
  "current_version": "1.23",
  "versions": [
    {
      "version": "1.24",
      "type": "dev",
      "name": "Nova funcionalidade de relatórios",
      "description": "<p>Adicionamos uma nova seção de relatórios com gráficos interativos.</p>",
      "image": "/changelog-images/reports-feature.png",
      "images": ["/changelog-images/report-1.png", "/changelog-images/report-2.png"],
      "date": "2025-12-22T10:00:00Z",
      "modules": ["reports"],
      "screens": ["reportsScreen"]
    }
  ]
}
```

### 2. Antes do Deploy (Produção)

Antes de fazer o merge para produção ou deploy:

1.  Atualize o campo `current_version` para a versão mais recente.
2.  Altere o `type` das versões que serão lançadas para `"production"`.
3.  Verifique se todas as imagens estão na pasta `/public/changelog-images/`.
4.  Certifique-se de que as datas estão corretas.

**Exemplo:**

```json
{
  "current_version": "1.24",
  "versions": [
    {
      "version": "1.24",
      "type": "production",
      "name": "Nova funcionalidade de relatórios",
      ...
    }
  ]
}
```

---

## 📝 Estrutura do JSON

### Campos Obrigatórios

*   `current_version` (string): Versão atual do sistema (ex: "1.23").
*   `versions` (array): Array de objetos de versão.

### Campos de Cada Versão

| Campo | Tipo | Obrigatório | Descrição |
| :--- | :--- | :--- | :--- |
| `version` | string | ✅ | Número da versão (ex: "1.23") |
| `type` | string | ✅ | Tipo: `"dev"`, `"hmg"`, `"alpha"`, `"beta"`, `"mg"`, `"production"` |
| `name` | string | ✅ | Nome/título da versão |
| `description` | string | ✅ | Descrição em HTML |
| `image` | string | ❌ | URL da imagem principal |
| `images` | array | ❌ | Array de URLs de imagens adicionais |
| `date` | string | ✅ | Data e hora no formato ISO 8601 (ex: "2025-12-21T23:00:00Z") |
| `modules` | array | ❌ | Array de módulos afetados (ex: ["users", "services"]) |
| `screens` | array | ❌ | Array de telas afetadas (ex: ["usersScreen", "serviceScreen"]) |

---

## 🖼️ Trabalhando com Imagens

### Adicionar Imagens

1.  Coloque as imagens na pasta `/public/changelog-images/`.
2.  Use caminhos relativos começando com `/changelog-images/`.
3.  Formatos suportados: PNG, JPG, JPEG, GIF, WebP.

**Exemplo:**

```json
{
  "image": "/changelog-images/modal-usuarios.png",
  "images": [
    "/changelog-images/tela-usuarios-1.png",
    "/changelog-images/tela-usuarios-2.png"
  ]
}
```

### Boas Práticas para Imagens
*   Use nomes descritivos (ex: `modal-usuarios-v1.23.png`).
*   Otimize as imagens antes de adicionar (reduza tamanho quando possível).
*   Use screenshots claros e bem enquadrados.
*   Para banners, use dimensões consistentes.

---

## ✍️ Formatação HTML na Descrição

Você pode usar HTML na descrição para formatar o texto:

```json
{
  "description": "<h3>Novidades desta versão:</h3><ul><li>Melhoria no modal de usuários</li><li>Novo sistema de notificações</li></ul><p>Confira as <strong>novas funcionalidades</strong>!</p>"
}
```

**Tags HTML permitidas:**
*   `<p>`, `<h1>`, `<h2>`, `<h3>`, `<h4>`, `<h5>`, `<h6>`
*   `<ul>`, `<ol>`, `<li>`
*   `<strong>`, `<em>`, `<b>`, `<i>`
*   `<a>` (links)
*   `<br>`, `<hr>`
*   `<div>`, `<span>`

> ⚠️ **Atenção**: O conteúdo HTML será sanitizado para segurança, mas evite scripts ou conteúdo malicioso.

---

## 📅 Formato de Data

Use o formato ISO 8601 com timezone UTC:

*   ✅ Correto: `"2025-12-21T23:00:00Z"`
*   ❌ Incorreto: `"2025-12-21 23:00:00"`
*   ❌ Incorreto: `"21/12/2025"`

---

## 🔄 Fluxo de Trabalho Recomendado

1.  **Início da Branch**: Adicione entrada com `type: "dev"`.
2.  **Durante Desenvolvimento**: Atualize a descrição conforme necessário.
3.  **Antes do Merge**: Mude `type` para `"production"` e atualize `current_version`.
4.  **Após Deploy**: Execute o [Health Check](../../actions/ACTION--QA--health-check.md) e gere dashboard/lint report.

---

## ❓ Perguntas Frequentes

<details>
<summary><strong>Quando devo adicionar uma nova entrada?</strong></summary>

Sempre que houver uma mudança significativa que os usuários devem saber:
*   Novas funcionalidades
*   Melhorias importantes
*   Correções críticas
*   Mudanças na interface
</details>

<details>
<summary><strong>Posso ter múltiplas versões no mesmo changelog?</strong></summary>

Sim! O sistema mostra todas as versões que o usuário ainda não viu, ordenadas por data.

> ⚠️ **Importante:** Cada versão deve ter um número único. Não use o mesmo número de versão duas vezes.
</details>

<details>
<summary><strong>O que acontece se eu esquecer de atualizar o current_version?</strong></summary>

Os usuários não serão notificados automaticamente. Certifique-se de atualizar antes do deploy.
</details>

<details>
<summary><strong>Posso remover versões antigas?</strong></summary>

Não é recomendado. O sistema usa as versões para rastrear o que cada usuário já viu. Versões antigas podem ser mantidas para histórico.
</details>

---

## 🐛 Solução de Problemas

### Imagem não aparece
*   Verifique se o caminho está correto (deve começar com `/changelog-images/`).
*   Confirme que o arquivo existe em `/public/changelog-images/`.
*   Verifique permissões do arquivo.

### JSON inválido
*   Use um validador JSON online para verificar a sintaxe.
*   Certifique-se de que todas as strings estão entre aspas duplas.
*   Verifique vírgulas (não deve ter vírgula após o último item).

### Usuários não estão sendo notificados
*   Verifique se `current_version` está atualizado.
*   Confirme que o `type` está como `"production"`.
*   Verifique se a data está no formato correto.

### Versões Duplicadas Detectadas
Se você ver um alerta sobre versões duplicadas no sistema:

**O que significa?**
*   Múltiplas entradas no `changelog.json` têm o mesmo número de versão.
*   Isso pode causar confusão sobre qual versão o usuário realmente viu.

**Como corrigir?**
1.  **Abra o arquivo** `.ai-doc/data/changelog/changelog.json`.
2.  **Localize as versões duplicadas** listadas no alerta.
3.  **Renomeie uma delas** para uma versão única (ex: `"1.4.1"`).
4.  **Ou remova a entrada duplicada** se for um erro.

**Exemplo de correção:**

```json
// ❌ ANTES (duplicado)
{
  "versions": [
    { "version": "1.4.0", "name": "Feature A", ... },
    { "version": "1.4.0", "name": "Feature B", ... }  // Duplicado!
  ]
}

// ✅ DEPOIS (corrigido)
{
  "versions": [
    { "version": "1.4.0", "name": "Feature A", ... },
    { "version": "1.4.1", "name": "Feature B", ... }  // Versão única
  ]
}
```

---

## 📞 Suporte
Se tiver dúvidas ou problemas, consulte a equipe de desenvolvimento.
