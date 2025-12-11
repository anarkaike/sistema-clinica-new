# Guia para Adicionar um Novo Idioma

Este documento descreve o processo completo para adicionar um novo idioma ao sistema, incluindo todas as etapas necessárias e considerações importantes.

## Pré-requisitos

- Acesso ao código-fonte do projeto
- Conhecimento básico de Laravel e Vue.js
- Acesso ao servidor de banco de dados (se necessário para migrações)

## Passo a Passo para Adicionar um Novo Idioma

### 1. Escolha o Código do Idioma

Escolha o código do idioma seguindo o padrão [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) para códigos de idioma e [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) para códigos de país. Exemplos:

- Inglês Americano: `en-US` (frontend) / `en` (backend)
- Português Brasileiro: `pt-BR` / `pt_BR`
- Espanhol: `es-ES` / `es_ES`
- Francês: `fr-FR` / `fr_FR`

### 2. Atualize as Configurações do Backend

1. **Adicione o idioma ao array `available_locales`**
   - Arquivo: `config/app.php`
   ```php
   'available_locales' => [
       'pt_BR' => 'Português (Brasil)',
       'es_ES' => 'Español (España)',
       'en' => 'English (US)',
       'fr_FR' => 'Français (France)', // Novo idioma
   ],
   ```

2. **Atualize o `LocaleMiddleware`**
   - Arquivo: `app/Http/Middleware/LocaleMiddleware.php`
   ```php
   private function toBackendLocale(string $code): string
   {
       $map = [
           'pt-BR' => 'pt_BR',
           'en-US' => 'en',
           'es-ES' => 'es_ES',
           'fr-FR' => 'fr_FR', // Adicione o mapeamento
           // ... outros mapeamentos
       ];
       return $map[$code] ?? config('app.locale');
   }
   
   private function toFrontendLocale(string $code): string
   {
       $map = [
           'pt_BR' => 'pt-BR',
           'en' => 'en-US',
           'es_ES' => 'es-ES',
           'fr_FR' => 'fr-FR', // Adicione o mapeamento
       ];
       return $map[$code] ?? 'en-US';
   }
   ```

### 3. Crie os Arquivos de Tradução do Backend

1. **Crie a pasta do novo idioma**
   ```bash
   mkdir -p resources/lang/fr_FR
   ```

2. **Copie os arquivos de um idioma existente**
   ```bash
   cp resources/lang/en/*.php resources/lang/fr_FR/
   ```

3. **Traduza os arquivos**
   - `resources/lang/fr_FR/messages.php`
   - `resources/lang/fr_FR/validation.php`
   - `resources/lang/fr_FR/auth.php`
   - `resources/lang/fr_FR/pagination.php`
   - `resources/lang/fr_FR/passwords.php`
   - `resources/lang/fr_FR/api.php`

### 4. Atualize o Frontend

1. **Crie o arquivo de mensagens**
   - Arquivo: `resources/js/i18n/messages/fr-FR.ts`
   ```typescript
   import { MessageSchema } from '../index';
   
   const frFR: MessageSchema = {
     app: {
       title: 'Nom de l\'application',
       welcome: 'Bienvenue',
     },
     auth: {
       login: 'Connexion',
       register: 'S\'inscrire',
       // ... outras traduções
     },
     // ... outras seções
   };
   
   export default frFR;
   ```

2. **Atualize o arquivo de configuração do i18n**
   - Arquivo: `resources/js/i18n/index.ts`
   ```typescript
   import { createI18n } from 'vue-i18n';
   import ptBR from './messages/pt-BR';
   import enUS from './messages/en-US';
   import esES from './messages/es-ES';
   import frFR from './messages/fr-FR'; // Importe o novo arquivo
   
   export const i18n = createI18n({
     legacy: false,
     globalInjection: true,
     locale: 'pt-BR',
     fallbackLocale: 'pt-BR',
     messages: {
       'pt-BR': ptBR,
       'en-US': enUS,
       'es-ES': esES,
       'fr-FR': frFR, // Adicione o novo idioma
     },
   });
   ```

3. **Atualize a store de locale**
   - Arquivo: `resources/js/stores/locale.ts`
   ```typescript
   export const useLocaleStore = defineStore('locale', () => {
     const current = ref<string>('pt-BR');
     const availableLocales = [
       { code: 'pt-BR', name: 'Português (Brasil)' },
       { code: 'en-US', name: 'English (US)' },
       { code: 'es-ES', name: 'Español (España)' },
       { code: 'fr-FR', name: 'Français (France)' }, // Adicione o novo idioma
     ];
     // ... resto do código
   });
   ```

### 5. Adicione Suporte ao day.js (opcional)

Se o seu projeto usa day.js para formatação de datas:

1. Instale o pacote do locale:
   ```bash
   npm install dayjs/locale/fr
   ```

2. Importe o locale no `app.js`:
   ```javascript
   import 'dayjs/locale/fr';
   ```

3. Atualize a função `setLocale` na store:
   ```typescript
   async function setLocale(locale: string) {
     if (availableLocales.some(l => l.code === locale)) {
       current.value = locale;
       i18n.global.locale.value = locale;
       
       // Atualiza o day.js
       try {
         await import(`dayjs/locale/${locale.toLowerCase()}.js`);
         const dayjs = (await import('dayjs')).default;
         dayjs.locale(locale.toLowerCase());
       } catch (e) {
         console.warn(`Locale ${locale} not found in day.js`);
       }
     }
   }
   ```

### 6. Atualize o Seletor de Idioma

Se você estiver usando o componente `LocaleSwitcher`, ele deve funcionar automaticamente com o novo idioma. Caso contrário, certifique-se de que ele está usando a store `useLocaleStore`.

### 7. Atualize o Ant Design Vue (se usado)

1. Importe o locale do Ant Design Vue:
   ```javascript
   // No seu arquivo de configuração principal (app.js ou similar)
   import frFR from 'ant-design-vue/es/locale/fr_FR';
   ```

2. Atualize a lógica para usar o locale correto:
   ```javascript
   const antdLocale = computed(() => {
     switch (localeStore.locale) {
       case 'fr-FR': return frFR;
       case 'es-ES': return esES;
       case 'en-US': return enUS;
       default: return ptBR;
     }
   });
   ```

### 8. Testes

1. **Teste o fluxo de troca de idioma**
   - Verifique se o novo idioma aparece no seletor
   - Teste a troca para o novo idioma
   - Verifique se todas as mensagens são exibidas corretamente

2. **Teste as validações**
   - Verifique se as mensagens de validação estão sendo exibidas no novo idioma
   - Teste formulários para garantir que as mensagens de erro estão corretas

3. **Teste a formatação**
   - Verifique a formatação de datas, números e moedas
   - Teste a ordenação de listas (especialmente importante para idiomas com regras de ordenação diferentes)

### 9. Atualize a Documentação

Atualize os seguintes documentos:
- `docs/i18n.md` - Adicione o novo idioma à lista de idiomas suportados
- `README.md` - Atualize as informações sobre internacionalização, se necessário

## Considerações Importantes

1. **Direção do Texto (RTL/LTR)**
   - Para idiomas RTL (como árabe ou hebraico), será necessário adicionar suporte a RTL no CSS
   - Atualize o atributo `dir` no HTML quando o idioma for RTL

2. **Plurais**
   - Diferentes idiomas têm regras diferentes para plurais
   - Use a funcionalidade de pluralização do Vue I18n

3. **Formatação de Números**
   - Diferentes idiomas usam separadores diferentes para decimais e milhares
   - Use as funções de formatação do Vue I18n ou day.js

4. **Ordem de Classificação**
   - A ordem alfabética pode variar entre idiomas
   - Use `String.localeCompare()` com o locale correto para ordenação

5. **Acessibilidade**
   - Atualize o atributo `lang` no HTML quando o idioma for alterado
   - Certifique-se de que os leitores de tela anunciem corretamente a mudança de idioma

## Solução de Problemas Comuns

### As traduções não estão sendo exibidas
1. Verifique se o código do idioma está correto e consistente
2. Confira se o arquivo de tradução foi importado corretamente
3. Limpe o cache: `php artisan cache:clear`

### Erros de compilação
1. Verifique a sintaxe dos arquivos TypeScript/JavaScript
2. Certifique-se de que todos os arquivos necessários foram criados
3. Verifique se todas as chaves necessárias estão presentes em todos os idiomas

### Problemas com datas/números
1. Verifique se o locale correto está sendo carregado no day.js
2. Confira se as regras de formatação estão corretas para o novo idioma

## Recursos Úteis

- [Documentação do Laravel Localization](https://laravel.com/docs/localization)
- [Documentação do Vue I18n](https://vue-i18n.intlify.dev/)
- [Códigos de idioma ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes)
- [Day.js Locales](https://day.js.org/docs/en/i18n/loading-into-browser)
- [Ant Design Vue - i18n](https://www.antdv.com/docs/vue/i18n/)

## Conclusão

Adicionar um novo idioma ao sistema requer atenção aos detalhes e testes cuidadosos. Siga este guia para garantir que todas as etapas sejam concluídas corretamente e que o novo idioma funcione perfeitamente em todo o aplicativo.
