const fs = require('fs');
const path = require('path');

/**
 * Valida se um arquivo de task possui conteúdo válido
 * @param {string} filePath - Caminho do arquivo
 * @returns {boolean} - True se válido, false se vazio/inválido
 */
function validateTaskFile(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    
    // Verifica se tem pelo menos 3 linhas não vazias
    const lines = content.split('\n').filter(line => line.trim().length > 0);
    
    if (lines.length < 3) {
      console.error(`⚠️ Task inválida: ${path.basename(filePath)} (muito curta)`);
      return false;
    }
    
    // Verifica frontmatter básico
    if (!content.includes('type:') || !content.includes('title:')) {
      console.error(`⚠️ Task inválida: ${path.basename(filePath)} (sem frontmatter)`);
      return false;
    }
    
    return true;
  } catch (error) {
    console.error(`❌ Erro validando task: ${error.message}`);
    return false;
  }
}

module.exports = validateTaskFile;
