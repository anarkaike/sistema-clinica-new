const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const AUTO_MODE_FILE = path.join(__dirname, '../../data/live-state/auto-mode.json');

// Parse command line arguments
const args = process.argv.slice(2);
const scope = args.find(arg => arg.startsWith('--scope='))?.split('=')[1];
const source = args.find(arg => arg.startsWith('--source='))?.split('=')[1] || 'cli';

if (!scope) {
    console.error('❌ Error: --scope parameter is required');
    console.log('Usage: npm run ai:auto -- --scope="<scope>" [--source=<source>]');
    console.log('Example scopes: "timer 30m", "until-task AI-123"');
    process.exit(1);
}

// Create auto-mode state
const state = {
    status: 'active',
    scope,
    source,
    activatedAt: new Date().toISOString(),
};

// Calculate expiration for timer scopes
if (scope.startsWith('timer ')) {
    const [_, duration] = scope.split(' ');
    const minutes = parseInt(duration);
    if (isNaN(minutes)) {
        console.error(`❌ Invalid timer duration: ${duration}`);
        process.exit(1);
    }

    const expiresAt = new Date();
    expiresAt.setMinutes(expiresAt.getMinutes() + minutes);
    state.until = expiresAt.toISOString();
}

// Write state to file
fs.writeFileSync(AUTO_MODE_FILE, JSON.stringify(state, null, 2));
console.log(`🚀 Auto-drive activated: ${scope}`);

// Execute main workflow
try {
    execSync('npm run ai:run-workflow -- ai-auto-loop', { stdio: 'inherit' });
} catch (error) {
    console.error('❌ Workflow execution failed:', error.message);
}

// Clear auto-mode state after completion
fs.unlinkSync(AUTO_MODE_FILE);
console.log('✅ Auto-drive completed');
