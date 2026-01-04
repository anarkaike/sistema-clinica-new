const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const ROOT_DIR = path.resolve(__dirname, '../../');
const AI_DOC_DIR = path.join(ROOT_DIR, '.ai-doc');
const MODULES_DIR = path.join(AI_DOC_DIR, 'ai-modules');
const BUILD_SCRIPT = path.join(AI_DOC_DIR, 'kernel', 'build.cjs');

console.log('👁️  AI Kernel Watcher Started');
console.log(`📂 Watching: ${MODULES_DIR}`);

let isBuilding = false;
let debounceTimer = null;

function triggerBuild() {
    if (isBuilding) return;
    
    console.log('⚡ Change detected. Triggering build...');
    isBuilding = true;

    exec(`node ${BUILD_SCRIPT}`, (error, stdout, stderr) => {
        if (error) {
            console.error(`❌ Build failed: ${error.message}`);
        } else {
            console.log(stdout);
        }
        isBuilding = false;
    });
}

// Watch for changes
fs.watch(MODULES_DIR, { recursive: true }, (eventType, filename) => {
    if (filename && !filename.startsWith('.')) { // Ignore dotfiles
        if (debounceTimer) clearTimeout(debounceTimer);
        debounceTimer = setTimeout(triggerBuild, 1000); // Debounce 1s
    }
});

// Initial build on start
triggerBuild();
