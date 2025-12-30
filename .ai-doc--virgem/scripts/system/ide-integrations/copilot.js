import path from 'path';
import { updateFileWithMarkers } from '../../_core/utils/file-manager.js';

const MARKERS = {
    start: '<!-- [AI-DOC-SMART] AUTO-GENERATED START -->',
    end: '<!-- [AI-DOC-SMART] AUTO-GENERATED END -->'
};

const DEPRECATED = [
    { start: '<!-- START COPILOT INSTRUCTIONS -->', end: '<!-- END COPILOT INSTRUCTIONS -->' }
];

export default {
    name: 'GitHub Copilot',
    
    update(projectRoot, instructions) {
        const targetPath = path.join(projectRoot, '.github/copilot-instructions.md');
        
        updateFileWithMarkers(
            targetPath,
            instructions,
            MARKERS.start,
            MARKERS.end,
            DEPRECATED
        );
    }
};
