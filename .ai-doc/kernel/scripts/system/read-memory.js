import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Adjust path to point to memory directory
const projectRoot = path.resolve(__dirname, '../../../');
const memoryDir = path.join(projectRoot, '.ai-doc/data/memory');

function readMemory() {
    if (!fs.existsSync(memoryDir)) {
        console.error(`Memory directory not found at ${memoryDir}`);
        process.exit(1);
    }

    const memory = {};
    const files = fs.readdirSync(memoryDir);

    files.forEach(file => {
        if (path.extname(file) === '.json') {
            const key = path.basename(file, '.json');
            const filePath = path.join(memoryDir, file);
            try {
                const content = fs.readFileSync(filePath, 'utf-8');
                memory[key] = JSON.parse(content);
            } catch (error) {
                console.error(`Error reading ${file}: ${error.message}`);
                memory[key] = { error: "Failed to read or parse" };
            }
        }
    });

    console.log(JSON.stringify(memory, null, 2));
}

readMemory();
