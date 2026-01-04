const fs = require('fs');
const path = require('path');

// Carrega o manifesto da raiz do .ai-doc
const manifestPath = path.resolve(__dirname, '../ai-package.json');
const manifest = require(manifestPath);

const rootDir = path.resolve(__dirname, '../../');
const dataDir = path.join(rootDir, '.ai-doc/data');

console.log('🔌 Booting AI Kernel v4.0 (NPM Style)...');

// Ensure Data Dirs
manifest.modules.forEach(mod => {
    const modName = mod.replace('___', '');
    const modDataPath = path.join(dataDir, modName);
    if (!fs.existsSync(modDataPath)) {
        console.log(`📦 Creating data store for ${mod}...`);
        fs.mkdirSync(modDataPath, { recursive: true });
    }
});

console.log('✅ Kernel Ready.');
