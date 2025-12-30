const fs = require('fs');
const path = require('path');

const HOURS_THRESHOLD = 24;
const ROOT_DIR = path.resolve(__dirname, '../../..');
const IDS_DIR = path.join(ROOT_DIR, '.ai-doc/ids');

function toIsoString(timestamp) {
    if (!timestamp) return null;

    const match = timestamp
        .trim()
        .match(
            /^(\d{4}-\d{2}-\d{2})\s+(\d{2}):(\d{2})(?::(\d{2}))?\s+UTC([+-]\d{2}:\d{2})$/i
        );

    if (!match) return null;

    const [, date, hours, minutes, seconds = '00', offset] = match;
    return `${date}T${hours}:${minutes}:${seconds}${offset}`;
}

function parseFrontmatter(content) {
    const frontmatterMatch = content.match(/^---([\s\S]*?)---/);
    if (!frontmatterMatch) return {};

    return frontmatterMatch[1]
        .split('\n')
        .map(line => line.trim())
        .filter(Boolean)
        .reduce((acc, line) => {
            const [key, ...rest] = line.split(':');
            if (key && rest.length) {
                acc[key.trim()] = rest.join(':').trim();
            }
            return acc;
        }, {});
}

function formatHours(hours) {
    if (hours === null) return 'N/A';
    return hours.toFixed(2);
}

function classifyIdentity(file) {
    const filePath = path.join(IDS_DIR, file);
    const content = fs.readFileSync(filePath, 'utf8');
    const meta = parseFrontmatter(content);
    const updatedRaw = meta.updated || null;

    const iso = toIsoString(updatedRaw);
    const updatedDate = iso ? new Date(iso) : null;
    const now = new Date();
    let hoursSince = null;
    let status = 'unknown';

    if (updatedDate && !isNaN(updatedDate)) {
        hoursSince = (now - updatedDate) / (1000 * 60 * 60);
        status = hoursSince >= HOURS_THRESHOLD ? 'free' : 'busy';
    } else {
        status = 'needs-review';
    }

    return {
        name: file.replace('.md', ''),
        updatedRaw: updatedRaw || 'N/A',
        hoursSince,
        status
    };
}

function main() {
    if (!fs.existsSync(IDS_DIR)) {
        console.error(`❌ Diretório não encontrado: ${IDS_DIR}`);
        process.exit(1);
    }

    const files = fs
        .readdirSync(IDS_DIR)
        .filter(
            file =>
                file.endsWith('.md') &&
                file.toLowerCase() !== 'readme.md' &&
                !file.startsWith('.')
        );

    if (!files.length) {
        console.log('ℹ️ Nenhum arquivo de identidade encontrado.');
        return;
    }

    const identities = files.map(classifyIdentity).sort((a, b) => {
        if (a.status === b.status) {
            return (b.hoursSince || 0) - (a.hoursSince || 0);
        }

        const order = ['free', 'needs-review', 'busy', 'unknown'];
        return order.indexOf(a.status) - order.indexOf(b.status);
    });

    const freeCount = identities.filter(id => id.status === 'free').length;

    console.log('📋 Identidades (livres primeiro):');
    console.log('| # | Identidade | Atualizado | Status | Horas desde uso |');
    console.log('| :-: | :--- | :--- | :--- | ---: |');

    identities.forEach((identity, index) => {
        const statusLabel =
            identity.status === 'free'
                ? '✅ livre'
                : identity.status === 'busy'
                  ? '⏳ ocupada'
                  : identity.status === 'needs-review'
                    ? '⚠️ verificar'
                    : '❔ desconhecido';

        console.log(
            `| ${index + 1} | ${identity.name} | ${identity.updatedRaw} | ${statusLabel} | ${formatHours(identity.hoursSince)} |`
        );
    });

    if (freeCount === 0) {
        console.log(
            '\n⚠️ Nenhuma identidade está livre há 24h. Confirme com o usuário se deseja reutilizar alguma ocupada ou criar uma nova.'
        );
    } else {
        console.log(
            `\n✅ ${freeCount} identidade(s) livres há pelo menos ${HOURS_THRESHOLD}h. Solicite ao usuário qual delas deseja usar.`
        );
    }
}

main();
