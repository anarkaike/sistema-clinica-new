import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const repoRoot = path.resolve(__dirname, '..', '..', '..');
const requireFromRepo = createRequire(path.join(repoRoot, 'package.json'));
const matter = requireFromRepo('gray-matter');
const Fuse = requireFromRepo('fuse.js');
const aiDocRoot = path.join(repoRoot, '.ai-doc');
const outputDir = path.join(aiDocRoot, 'search');
const outputFile = path.join(outputDir, 'search-index.json');

console.log('📁 Repo root:', repoRoot);
console.log('📂 .ai-doc root:', aiDocRoot);
console.log('🗂️  Diretório de saída:', outputDir);
console.log('📄 Arquivo de saída:', outputFile);

const SKIP_DIRS = new Set(['.git', '.github', 'node_modules', 'storage', 'vendor', 'dist', 'search']);

const fuseOptions = {
  includeScore: true,
  shouldSort: true,
  threshold: 0.35,
  ignoreLocation: true,
  keys: [
    { name: 'title', weight: 0.5 },
    { name: 'description', weight: 0.25 },
    { name: 'content', weight: 0.2 },
    { name: 'tags', weight: 0.05 }
  ]
};

async function ensureDirectory(dirPath) {
  console.log('📦 Garantindo diretório:', dirPath);
  await fs.mkdir(dirPath, { recursive: true });
}

function inferType(relativePath) {
  const [segment] = relativePath.split(/[\\/]/);

  switch (segment) {
    case 'actions':
      return 'action';
    case 'analysis':
      return 'analysis';
    case 'concepts':
      return 'concept';
    case 'tasks':
      return 'task';
    case 'manual':
      return 'manual';
    case 'ids':
      return 'identity';
    default:
      return 'doc';
  }
}

async function collectMarkdownFiles(dirPath) {
  const entries = await fs.readdir(dirPath, { withFileTypes: true });
  const documents = [];

  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);

    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) {
        continue;
      }

      const nestedDocs = await collectMarkdownFiles(fullPath);
      documents.push(...nestedDocs);
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      const relativePath = path.relative(aiDocRoot, fullPath).replace(/\\/g, '/');
      const rawContent = await fs.readFile(fullPath, 'utf-8');
      const { data: frontmatter, content } = matter(rawContent);
      const stats = await fs.stat(fullPath);

      documents.push({
        id: relativePath,
        title: frontmatter.title ?? entry.name.replace('.md', ''),
        description: frontmatter.description ?? '',
        type: frontmatter.type ?? inferType(relativePath),
        tags: Array.isArray(frontmatter.tags) ? frontmatter.tags : [],
        category: frontmatter.category ?? frontmatter.epic ?? null,
        frontmatter,
        content,
        updatedAt: stats.mtime.toISOString()
      });
    }
  }

  return documents;
}

async function buildIndex() {
  console.log('🔍 Iniciando indexação do .ai-doc...');
  const documents = await collectMarkdownFiles(aiDocRoot);

  console.log(`📦 Total de documentos indexados: ${documents.length}`);
  if (documents.length === 0) {
    console.warn('⚠️ Nenhum documento encontrado. Verifique o caminho do .ai-doc.');
  }

  const fuse = new Fuse(documents, fuseOptions);
  const index = fuse.getIndex().toJSON();

  await ensureDirectory(outputDir);
  await fs.writeFile(
    outputFile,
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        documentCount: documents.length,
        options: fuseOptions,
        documents,
        index
      },
      null,
      2
    ),
    'utf-8'
  );

  console.log(`✅ Índice salvo em ${path.relative(repoRoot, outputFile)}`);
}

async function run() {
  try {
    await buildIndex();
    console.log('✨ Indexação concluída com sucesso.');
  } catch (error) {
    console.error('❌ Erro ao gerar índice de busca:', error);
    process.exitCode = 1;
  }
}

run();
