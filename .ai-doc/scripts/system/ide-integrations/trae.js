import path from 'path';
import { updateFileWithMarkers } from '../../_core/utils/file-manager.js';

const MARKERS = {
    start: '<!-- [AI-DOC-SMART] AUTO-GENERATED START -->',
    end: '<!-- [AI-DOC-SMART] AUTO-GENERATED END -->'
};

const DEPRECATED = [
    { start: '<!-- START TRAE INSTRUCTIONS -->', end: '<!-- END TRAE INSTRUCTIONS -->' }
];

export default {
    name: 'Trae IDE',
    
    update(projectRoot, instructions) {
        const targetPath = path.join(projectRoot, '.trae/rules/project_rules.md');
        
        updateFileWithMarkers(
            targetPath,
            instructions,
            MARKERS.start,
            MARKERS.end,
            DEPRECATED
        );
    }
};
