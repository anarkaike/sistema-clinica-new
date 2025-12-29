import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DOCS_ROOT = path.resolve(__dirname, '../../docs');

const TYPE_MAPPING = {
  '10--tasks': 'task-feature',
  '80--analyses-wip': 'analysis-rfc'
};

function parseFrontmatter(content) {
  const match = content.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return null;
  return {
    raw: match[1],
    fullMatch: match[0]
  };
}

function getTypeFromFrontmatter(frontmatterContent) {
  const match = frontmatterContent.match(/^(?:type|template):\s*(.+)$/m);
  return match ? match[1].trim() : null;
}

function processFile(filePath, type) {
  try {
    let content;
    try {
      content = fs.readFileSync(filePath, 'utf8');
    } catch (readErr) {
      console.error(`[ERROR] reading ${filePath}:`, readErr.message);
      return;
    }

    const fm = parseFrontmatter(content);

    if (!fm) {
      console.log(`[ADD] Adding frontmatter with type '${type}' to ${path.basename(filePath)}`);
      const newContent = `---\ntype: ${type}\n---\n\n${content}`;
      try {
        fs.writeFileSync(filePath, newContent, 'utf8');
      } catch (writeErr) {
        if (writeErr.code === 'EACCES') {
           console.log(`[WARN] EACCES on ${path.basename(filePath)}. Attempting delete-and-recreate...`);
           try {
             const stat = fs.statSync(filePath);
             fs.unlinkSync(filePath);
             fs.writeFileSync(filePath, newContent, { encoding: 'utf8', mode: stat.mode });
             console.log(`[SUCCESS] (Recreated) Updated ${path.basename(filePath)}`);
           } catch (recreateErr) {
             console.error(`[ERROR] Failed to recreate ${path.basename(filePath)}:`, recreateErr.message);
           }
        } else {
           throw writeErr;
        }
      }
      return;
    }

    const currentType = getTypeFromFrontmatter(fm.raw);

    if (currentType === type) {
      console.log(`[OK] Already has type '${type}': ${path.basename(filePath)}`);
      return;
    }

    let newFrontmatterContent;
    if (currentType) {
      // Replace existing type
      console.log(`[UPDATE] Changing type from '${currentType}' to '${type}' in ${path.basename(filePath)}`);
      newFrontmatterContent = fm.raw.replace(/^(type|template):\s*.+$/m, `type: ${type}`);
    } else {
      // Add type field
      console.log(`[ADD] Adding type '${type}' to ${path.basename(filePath)}`);
      newFrontmatterContent = `type: ${type}\n${fm.raw}`;
    }
    
    const newContent = content.replace(fm.fullMatch, `---\n${newFrontmatterContent}\n---`);

    try {
      fs.writeFileSync(filePath, newContent, 'utf8');
    } catch (writeErr) {
      if (writeErr.code === 'EACCES') {
        console.log(`[WARN] EACCES on ${path.basename(filePath)}. Attempting delete-and-recreate...`);
        try {
          const stat = fs.statSync(filePath);
          fs.unlinkSync(filePath);
          fs.writeFileSync(filePath, newContent, { encoding: 'utf8', mode: stat.mode });
          console.log(`[SUCCESS] (Recreated) Updated ${path.basename(filePath)}`);
        } catch (recreateErr) {
          console.error(`[ERROR] Failed to recreate ${path.basename(filePath)}:`, recreateErr.message);
        }
      } else {
        throw writeErr;
      }
    }

  } catch (err) {
    console.error(`[ERROR] processing ${filePath}:`, err.message);
  }
}

function walkDir(dir, type) {
  if (!fs.existsSync(dir)) return;
  
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      walkDir(fullPath, type);
    } else if (file.endsWith('.md')) {
      processFile(fullPath, type);
    }
  });
}

console.log('Starting template type migration...');

Object.entries(TYPE_MAPPING).forEach(([dirName, type]) => {
  const targetDir = path.join(DOCS_ROOT, dirName);
  console.log(`Scanning ${dirName} for type '${type}'...`);
  walkDir(targetDir, type);
});

console.log('Migration complete.');
