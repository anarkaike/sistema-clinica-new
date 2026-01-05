import { cleanOldBackups } from '../_core/utils/file-manager.js';

console.log('🧹 Iniciando limpeza de backups antigos...');

try {
    const result = cleanOldBackups();
    console.log(`✅ Limpeza concluída!`);
    console.log(`🗑️  Backups removidos: ${result.removed}`);
    console.log(`📅 Retenção configurada: ${result.retentionDays} dias`);
} catch (error) {
    console.error('❌ Erro ao limpar backups:', error);
    process.exit(1);
}
