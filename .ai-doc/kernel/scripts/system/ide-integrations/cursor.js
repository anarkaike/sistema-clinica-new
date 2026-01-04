import path from 'path';
import { updateFileWithMarkers } from '../../_core/utils/file-manager.js';

const MARKERS = {
    start: '--- [AI-DOC-SMART] AUTO-GENERATED START ---',
    end: '--- [AI-DOC-SMART] AUTO-GENERATED END ---'
};

const DEPRECATED = [
    { start: '--- START AI INSTRUCTIONS ---', end: '--- END AI INSTRUCTIONS ---' }
];

export default {
    name: 'Cursor (Rules)',
    
    update(projectRoot, instructions) {
        const targetPath = path.join(projectRoot, '.cursor/rules/rules-agents.mdc');
        
        updateFileWithMarkers(
            targetPath,
            instructions,
            MARKERS.start,
            MARKERS.end,
            DEPRECATED
        );
    }
};
