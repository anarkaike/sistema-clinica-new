import { resolveListId, getClickupToken } from './clickup-config.mjs';
import fs from 'node:fs';
import path from 'node:path';

async function request({ path, method = 'GET', body, token = getClickupToken() }) {
    if (!token) {
        throw new Error('CLICKUP_API_TOKEN/CLICKUP_TOKEN não definido.');
    }

    const response = await fetch(`https://api.clickup.com/api/v2${path}`, {
        method,
        headers: {
            Authorization: token,
            'Content-Type': 'application/json',
        },
        body: body ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
        const text = await response.text();
        throw new Error(`ClickUp ${method} ${path} falhou (${response.status}): ${text}`);
    }

    return response.status === 204 ? null : response.json();
}

export async function listTasks({ listId, token }) {
    const id = listId || (await resolveListId({ token }));
    const data = await request({ path: `/list/${id}/task?archived=false`, token });
    return data.tasks || [];
}

export async function addComment({ taskId, text, token }) {
    return request({
        path: `/task/${taskId}/comment`,
        method: 'POST',
        body: { comment_text: text },
        token,
    });
}

export async function updateTaskStatus({ taskId, status, token }) {
    return request({
        path: `/task/${taskId}`,
        method: 'PUT',
        body: { status },
        token,
    });
}

export async function attachFile({ taskId, fileName, filePath, token }) {
    const auth = token || getClickupToken();
    if (!auth) {
        throw new Error('CLICKUP_API_TOKEN/CLICKUP_TOKEN não definido.');
    }
    if (!filePath || !fs.existsSync(filePath)) {
        throw new Error(`Arquivo para upload não encontrado: ${filePath}`);
    }
    const form = new FormData();
    const fileStream = fs.createReadStream(filePath);
    form.append('attachment', fileStream, fileName || path.basename(filePath));

    const response = await fetch(`https://api.clickup.com/api/v2/task/${taskId}/attachment`, {
        method: 'POST',
        headers: {
            Authorization: auth,
        },
        body: form,
    });

    if (!response.ok) {
        const text = await response.text();
        throw new Error(`ClickUp upload falhou (${response.status}): ${text}`);
    }

    return response.json();
}
