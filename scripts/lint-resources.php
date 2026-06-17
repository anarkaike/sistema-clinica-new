<?php
/**
 * Script de Linting para Resources e Collections
 *
 * Verifica conformidade de novos ou modificados Resources ao padrão:
 * - Herança de BaseResource
 * - Uso de iso() para timestamps
 * - Return type declaration
 * - Estrutura padrão de Collections
 */

$resourcesDir = 'app/Http/Resources';

if (!is_dir($resourcesDir)) {
    echo "❌ Diretório de Resources não encontrado: $resourcesDir\n";
    exit(1);
}

echo "🔍 Linting Resources e Collections\n";
echo "════════════════════════════════════════════════════════════════\n\n";

$files = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($resourcesDir));
$violations = [];
$warnings = [];
$passed = [];

foreach ($files as $file) {
    if (!$file->isFile() || !str_ends_with($file->getFilename(), '.php')) {
        continue;
    }

    $content = file_get_contents($file->getPathname());
    $filename = $file->getFilename();
    $relativePath = 'app/Http/Resources/' . substr($file->getPathname(), strlen($resourcesDir) + 1);

    // Skip BaseResource itself
    if ($filename === 'BaseResource.php') {
        continue;
    }

    $fileViolations = [];

    // REGRA 1: Resources devem estender BaseResource
    if (!str_contains($filename, 'Collection')) {
        if (!str_contains($content, 'extends BaseResource')) {
            $fileViolations[] = "❌ VIOLAÇÃO: Deve estender BaseResource (extends JsonResource encontrado)";
        } else {
            // REGRA 2: Timestamps devem usar iso()
            if (str_contains($content, 'created_at') || str_contains($content, 'updated_at')) {
                if (str_contains($content, "'created_at'") && !str_contains($content, "'created_at' => \$this->iso(")) {
                    $fileViolations[] = "⚠️  AVISO: 'created_at' deveria usar iso()";
                }
                if (str_contains($content, "'updated_at'") && !str_contains($content, "'updated_at' => \$this->iso(")) {
                    $fileViolations[] = "⚠️  AVISO: 'updated_at' deveria usar iso()";
                }
            }
        }

        // REGRA 3: Return type em toArray
        if (!str_contains($content, 'public function toArray($request): array')) {
            $fileViolations[] = "⚠️  AVISO: toArray() deveria ter return type ':array'";
        }
    }

    // REGRA 4: Collections devem ter $collects ou toArray customizado
    if (str_contains($filename, 'Collection')) {
        if (!str_contains($content, 'public $collects')) {
            if (!str_contains($content, 'public function toArray(')) {
                $fileViolations[] = "❌ VIOLAÇÃO: Collection deve ter '\$collects' ou método toArray()";
            }
        }
    }

    if (!empty($fileViolations)) {
        $violations[$relativePath] = $fileViolations;
    } else {
        $passed[] = $relativePath;
    }
}

// Exibir resultados
echo "✅ CONFORMES: " . count($passed) . " recursos\n";

if (!empty($violations)) {
    echo "❌ VIOLAÇÕES: " . count($violations) . " recursos\n\n";

    foreach ($violations as $file => $issues) {
        echo "📄 $file\n";
        foreach ($issues as $issue) {
            echo "   $issue\n";
        }
        echo "\n";
    }
}

echo "════════════════════════════════════════════════════════════════\n";

if (empty($violations)) {
    echo "\n✅ Linting Completo: NENHUMA VIOLAÇÃO ENCONTRADA\n";
    exit(0);
} else {
    echo "\n❌ Linting Completo: " . count($violations) . " arquivo(s) com problemas\n";
    exit(1);
}
