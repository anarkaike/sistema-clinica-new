<?php
declare(strict_types=1);

namespace App\Exports\Services;

use Illuminate\Support\Facades\Storage;

final class ExportStorageService
{
    /**
     * Armazena o conteúdo no disco especificado (padrão s3) e retorna a URL.
     *
     * @param string $contents Conteúdo binário do arquivo
     * @param string $path Caminho relativo no bucket (ex: exports/1/2024/doc.pdf)
     * @param string $disk Disco do filesystem (s3, local, public)
     * @return string URL pública ou temporária do arquivo
     */
    public function store(string $contents, string $path, string $disk = 's3'): string
    {
        Storage::disk($disk)->put($path, $contents);

        // Se for S3, podemos retornar url temporária se for privado, ou url pública se for público.
        // Assumindo bucket privado por padrão para dados médicos, usaremos temporaryUrl.
        // Mas se o disco for 'public', usamos url().
        
        if ($disk === 's3') {
            // Verifica se o driver suporta temporaryUrl (S3 suporta)
            // Para simplicidade, vamos tentar temporaryUrl por 5 minutos, 
            // mas se o bucket for configurado como publico, url() seria melhor.
            // Dado o contexto "sistema-clinica", assumo PRIVACIDADE -> temporaryUrl.
            return Storage::disk($disk)->temporaryUrl($path, now()->addMinutes(30));
        }

        return Storage::disk($disk)->url($path);
    }

    /**
     * Gera um caminho padronizado para exportação
     */
    public function generatePath(int $businessId, string $filename): string
    {
        $date = date('Y/m/d');
        return "exports/{$businessId}/{$date}/{$filename}";
    }
}
