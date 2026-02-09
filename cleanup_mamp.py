import os
import shutil
from pathlib import Path
import sys

# Define os caminhos dos arquivos
home = Path.home()
files_to_check = [
    home / ".profile",
    home / ".zprofile",
    home / ".zshrc",
    home / ".bash_profile",
    home / ".bashrc"
]

def clean_file(file_path):
    if not file_path.exists():
        return

    print(f"\n🔍 Verificando {file_path}...")
    
    try:
        with open(file_path, "r", encoding="utf-8", errors="ignore") as f:
            lines = f.readlines()
    except Exception as e:
        print(f"  ❌ Erro ao ler arquivo: {e}")
        return

    new_lines = []
    found_mamp = False
    
    for line in lines:
        if "MAMP" in line:
            found_mamp = True
            print(f"  🗑️  Removendo referência: {line.strip()[:60]}...")
        else:
            new_lines.append(line)

    if found_mamp:
        # Criar backup
        backup_path = file_path.with_suffix(".backup_mamp")
        try:
            shutil.copy(file_path, backup_path)
            print(f"  💾 Backup salvo em: {backup_path}")
            
            # Salvar arquivo limpo
            with open(file_path, "w", encoding="utf-8") as f:
                f.writelines(new_lines)
            print(f"  ✅ Arquivo limpo com sucesso!")
        except Exception as e:
            print(f"  ❌ Erro ao salvar arquivo: {e}")
    else:
        print("  ✨ Nenhuma referência ao MAMP encontrada.")

print("==================================================")
print("🧹 REMOVEDOR DE REFERÊNCIAS DO MAMP (MOTHERSHIP)")
print("==================================================")

for file_path in files_to_check:
    clean_file(file_path)

print("\n==================================================")
print("🏁 CONCLUÍDO!")
print("⚠️  IMPORTANTE: Feche este terminal e abra um novo")
print("    para que as alterações façam efeito.")
print("==================================================")
