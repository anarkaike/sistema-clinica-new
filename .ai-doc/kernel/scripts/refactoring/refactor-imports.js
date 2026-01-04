import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const projectRoot = path.resolve(__dirname, '../../../../'); // Adjusted path for new location
const jsRoot = path.join(projectRoot, 'resources/js');

// Mapeamento de padrões de caminhos relativos para aliases
const aliasMappings = [
  // Padrões específicos primeiro (mais específicos primeiro)
  {
    pattern: /from\s+['"]\.\.\/\.\.\/\.\.\/components\/ui\/buttons\//g,
    replacement: "from '@buttons/",
    description: 'Buttons components'
  },
  // Imports entre módulos (ex: ../../../roles/ -> @modules/roles/)
  {
    pattern: /from\s+['"]\.\.\/\.\.\/\.\.\/(roles|users|services|patients|sales|transactions|service_packages|service_categories|user_professionals|api_keys|business_units|businesses|market_verticals|lookups|auth|appointments|notifications)\//g,
    replacement: (match, moduleName) => `from '@modules/${moduleName}/`,
    description: 'Inter-module imports (3 levels)'
  },
  {
    pattern: /from\s+['"]\.\.\/\.\.\/(roles|users|services|patients|sales|transactions|service_packages|service_categories|user_professionals|api_keys|business_units|businesses|market_verticals|lookups|auth|appointments|notifications)\//g,
    replacement: (match, moduleName) => `from '@modules/${moduleName}/`,
    description: 'Inter-module imports (2 levels)'
  },
  // Imports de 2 níveis que cruzam para pastas comuns
  {
    pattern: /from\s+['"]\.\.\/\.\.\/(common|composables|stores|utils|i18n|Pages|services|Layouts|components)\//g,
    replacement: (match, folderName) => {
      const aliasMap = {
        'common': '@common',
        'composables': '@composables',
        'stores': '@stores',
        'utils': '@utils',
        'i18n': '@i18n',
        'Pages': '@pages',
        'services': '@services',
        'Layouts': '@layouts',
        'components': '@components'
      }
      return `from '${aliasMap[folderName]}/`
    },
    description: 'Cross-folder imports (2 levels)'
  },
  {
    pattern: /from\s+['"]\.\.\/\.\.\/\.\.\/components\//g,
    replacement: "from '@components/",
    description: 'Components (3 levels)'
  },
  {
    pattern: /from\s+['"]\.\.\/\.\.\/components\//g,
    replacement: "from '@components/",
    description: 'Components (2 levels)'
  },
  {
    pattern: /from\s+['"]\.\.\/components\//g,
    replacement: "from '@components/",
    description: 'Components (1 level)'
  },
  {
    pattern: /from\s+['"]\.\.\/\.\.\/\.\.\/modules\//g,
    replacement: "from '@modules/",
    description: 'Modules (3 levels)'
  },
  {
    pattern: /from\s+['"]\.\.\/\.\.\/modules\//g,
    replacement: "from '@modules/",
    description: 'Modules (2 levels)'
  },
  {
    pattern: /from\s+['"]\.\.\/modules\//g,
    replacement: "from '@modules/",
    description: 'Modules (1 level)'
  },
  {
    pattern: /from\s+['"]\.\.\/\.\.\/\.\.\/common\//g,
    replacement: "from '@common/",
    description: 'Common (3 levels)'
  },
  {
    pattern: /from\s+['"]\.\.\/\.\.\/common\//g,
    replacement: "from '@common/",
    description: 'Common (2 levels)'
  },
  {
    pattern: /from\s+['"]\.\.\/common\//g,
    replacement: "from '@common/",
    description: 'Common (1 level)'
  },
  {
    pattern: /from\s+['"]\.\.\/\.\.\/\.\.\/composables\//g,
    replacement: "from '@composables/",
    description: 'Composables (3 levels)'
  },
  {
    pattern: /from\s+['"]\.\.\/\.\.\/composables\//g,
    replacement: "from '@composables/",
    description: 'Composables (2 levels)'
  },
  {
    pattern: /from\s+['"]\.\.\/composables\//g,
    replacement: "from '@composables/",
    description: 'Composables (1 level)'
  },
  {
    pattern: /from\s+['"]\.\.\/\.\.\/\.\.\/stores\//g,
    replacement: "from '@stores/",
    description: 'Stores (3 levels)'
  },
  {
    pattern: /from\s+['"]\.\.\/\.\.\/stores\//g,
    replacement: "from '@stores/",
    description: 'Stores (2 levels)'
  },
  {
    pattern: /from\s+['"]\.\.\/stores\//g,
    replacement: "from '@stores/",
    description: 'Stores (1 level)'
  },
  {
    pattern: /from\s+['"]\.\.\/\.\.\/\.\.\/utils\//g,
    replacement: "from '@utils/",
    description: 'Utils (3 levels)'
  },
  {
    pattern: /from\s+['"]\.\.\/\.\.\/utils\//g,
    replacement: "from '@utils/",
    description: 'Utils (2 levels)'
  },
  {
    pattern: /from\s+['"]\.\.\/utils\//g,
    replacement: "from '@utils/",
    description: 'Utils (1 level)'
  },
  {
    pattern: /from\s+['"]\.\.\/\.\.\/\.\.\/i18n\//g,
    replacement: "from '@i18n/",
    description: 'I18n (3 levels)'
  },
  {
    pattern: /from\s+['"]\.\.\/\.\.\/i18n\//g,
    replacement: "from '@i18n/",
    description: 'I18n (2 levels)'
  },
  {
    pattern: /from\s+['"]\.\.\/i18n\//g,
    replacement: "from '@i18n/",
    description: 'I18n (1 level)'
  },
  {
    pattern: /from\s+['"]\.\.\/\.\.\/\.\.\/Pages\//g,
    replacement: "from '@pages/",
    description: 'Pages (3 levels)'
  },
  {
    pattern: /from\s+['"]\.\.\/\.\.\/Pages\//g,
    replacement: "from '@pages/",
    description: 'Pages (2 levels)'
  },
  {
    pattern: /from\s+['"]\.\.\/Pages\//g,
    replacement: "from '@pages/",
    description: 'Pages (1 level)'
  },
  {
    pattern: /from\s+['"]\.\.\/\.\.\/\.\.\/services\//g,
    replacement: "from '@services/",
    description: 'Services (3 levels)'
  },
  {
    pattern: /from\s+['"]\.\.\/\.\.\/services\//g,
    replacement: "from '@services/",
    description: 'Services (2 levels)'
  },
  {
    pattern: /from\s+['"]\.\.\/services\//g,
    replacement: "from '@services/",
    description: 'Services (1 level)'
  },
  {
    pattern: /from\s+['"]\.\.\/\.\.\/\.\.\/Layouts\//g,
    replacement: "from '@layouts/",
    description: 'Layouts (3 levels)'
  },
  {
    pattern: /from\s+['"]\.\.\/\.\.\/Layouts\//g,
    replacement: "from '@layouts/",
    description: 'Layouts (2 levels)'
  },
  {
    pattern: /from\s+['"]\.\.\/Layouts\//g,
    replacement: "from '@layouts/",
    description: 'Layouts (1 level)'
  },
];

// Função para processar um arquivo
function processFile(filePath) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;
    let changes = [];

    // Extrair o módulo do caminho do arquivo (ex: modules/users/ui/forms/ -> users)
    const moduleMatch = filePath.match(/modules\/([^\/]+)\//);
    const moduleName = moduleMatch ? moduleMatch[1] : null;

    // Aplicar cada mapeamento
    for (const mapping of aliasMappings) {
      const matches = content.match(mapping.pattern);
      if (matches) {
        let newContent;
        if (typeof mapping.replacement === 'function') {
          newContent = content.replace(mapping.pattern, mapping.replacement);
        } else {
          newContent = content.replace(mapping.pattern, mapping.replacement);
        }
        if (newContent !== content) {
          content = newContent;
          modified = true;
          changes.push(`${mapping.description}: ${matches.length} substituições`);
        }
      }
    }

    // Processar imports dentro do mesmo módulo (../../domain/, ../../data/, etc)
    if (moduleName) {
      const sameModulePatterns = [
        { pattern: /from\s+['"]\.\.\/\.\.\/(domain|data|catalog|ui|utils)\//g, subfolder: '$1' },
      ];
      
      for (const { pattern, subfolder } of sameModulePatterns) {
        const matches = content.match(pattern);
        if (matches) {
          const newContent = content.replace(pattern, (match, subfolderName) => {
            return `from '@modules/${moduleName}/${subfolderName}/`;
          });
          if (newContent !== content) {
            content = newContent;
            modified = true;
            changes.push(`Same-module imports (${moduleName}): ${matches.length} substituições`);
          }
        }
      }
    }

    // Também processar imports que já usam @ mas podem ser melhorados
    // Ex: @/stores/auth -> @stores/auth
    const improvedAliases = [
      { pattern: /from\s+['"]@\/stores\//g, replacement: "from '@stores/", desc: 'Stores via @/' },
      { pattern: /from\s+['"]@\/composables\//g, replacement: "from '@composables/", desc: 'Composables via @/' },
      { pattern: /from\s+['"]@\/common\//g, replacement: "from '@common/", desc: 'Common via @/' },
      { pattern: /from\s+['"]@\/modules\//g, replacement: "from '@modules/", desc: 'Modules via @/' },
      { pattern: /from\s+['"]@\/utils\//g, replacement: "from '@utils/", desc: 'Utils via @/' },
      { pattern: /from\s+['"]@\/i18n\//g, replacement: "from '@i18n/", desc: 'I18n via @/' },
      { pattern: /from\s+['"]@\/Pages\//g, replacement: "from '@pages/", desc: 'Pages via @/' },
      { pattern: /from\s+['"]@\/services\//g, replacement: "from '@services/", desc: 'Services via @/' },
      { pattern: /from\s+['"]@\/Layouts\//g, replacement: "from '@layouts/", desc: 'Layouts via @/' },
      { pattern: /from\s+['"]@\/components\/ui\/buttons\//g, replacement: "from '@buttons/", desc: 'Buttons via @/components/' },
    ];

    for (const mapping of improvedAliases) {
      const matches = content.match(mapping.pattern);
      if (matches) {
        const newContent = content.replace(mapping.pattern, mapping.replacement);
        if (newContent !== content) {
          content = newContent;
          modified = true;
          changes.push(`${mapping.desc}: ${matches.length} substituições`);
        }
      }
    }

    if (modified) {
      fs.writeFileSync(filePath, content, 'utf8');
      return { modified: true, changes };
    }

    return { modified: false, changes: [] };
  } catch (error) {
    console.error(`Erro ao processar ${filePath}:`, error.message);
    return { modified: false, error: error.message };
  }
}

// Função para encontrar todos os arquivos
function findFiles(dir, extensions = ['.ts', '.vue', '.js']) {
  const files = [];
  
  function walk(currentPath) {
    const entries = fs.readdirSync(currentPath, { withFileTypes: true });
    
    for (const entry of entries) {
      const fullPath = path.join(currentPath, entry.name);
      
      // Ignorar node_modules, .git, etc
      if (entry.name.startsWith('.') || entry.name === 'node_modules') {
        continue;
      }
      
      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (entry.isFile()) {
        const ext = path.extname(entry.name);
        if (extensions.includes(ext)) {
          files.push(fullPath);
        }
      }
    }
  }
  
  walk(dir);
  return files;
}

// Executar refatoração
console.log('🔍 Buscando arquivos...');
const files = findFiles(jsRoot);
console.log(`📁 Encontrados ${files.length} arquivos`);

console.log('\n🔄 Iniciando refatoração...');
let totalModified = 0;
let totalChanges = 0;

for (const file of files) {
  const result = processFile(file);
  if (result.modified) {
    totalModified++;
    totalChanges += result.changes.length;
    const relativePath = path.relative(projectRoot, file);
    console.log(`✅ ${relativePath}`);
    if (result.changes.length > 0) {
      result.changes.forEach(change => console.log(`   - ${change}`));
    }
  }
}

console.log(`\n✨ Refatoração concluída!`);
console.log(`   - Arquivos modificados: ${totalModified}`);
console.log(`   - Total de mudanças: ${totalChanges}`);
