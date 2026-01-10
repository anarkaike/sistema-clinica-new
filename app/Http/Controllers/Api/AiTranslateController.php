<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class AiTranslateController extends Controller
{
    public function translate(Request $request)
    {
        $validated = $request->validate([
            'prompt' => 'required|string',
            'temperature' => 'nullable|numeric|min:0|max:2',
            'max_tokens' => 'nullable|integer|min:100|max:8000',
        ]);

        $prompt = $validated['prompt'];
        $temperature = $validated['temperature'] ?? 0.3;
        $maxTokens = $validated['max_tokens'] ?? 4000;

        try {
            // Try Gemini first
            if (config('ai.gemini.api_key')) {
                $result = $this->translateWithGemini($prompt, $temperature, $maxTokens);
                if ($result) {
                    return response()->json([
                        'success' => true,
                        'translation' => $result,
                        'provider' => 'gemini',
                    ]);
                }
            }

            // Fallback to OpenAI
            if (config('ai.openai.api_key')) {
                $result = $this->translateWithOpenAI($prompt, $temperature, $maxTokens);
                if ($result) {
                    return response()->json([
                        'success' => true,
                        'translation' => $result,
                        'provider' => 'openai',
                    ]);
                }
            }

            return response()->json([
                'success' => false,
                'error' => 'No AI provider available',
            ], 503);

        } catch (\Exception $e) {
            Log::error('AI Translation error', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
            ]);

            return response()->json([
                'success' => false,
                'error' => $e->getMessage(),
            ], 500);
        }
    }

    private function translateWithGemini(string $prompt, float $temperature, int $maxTokens): ?string
    {
        try {
            $apiKey = config('ai.gemini.api_key');
            $url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key={$apiKey}";

            $response = Http::timeout(30)
                ->post($url, [
                    'contents' => [
                        [
                            'parts' => [
                                ['text' => $prompt]
                            ]
                        ]
                    ],
                    'generationConfig' => [
                        'temperature' => $temperature,
                        'maxOutputTokens' => $maxTokens,
                    ],
                ]);

            if ($response->successful()) {
                $data = $response->json();
                $text = $data['candidates'][0]['content']['parts'][0]['text'] ?? null;
                
                if ($text) {
                    // Extract JSON from markdown code blocks if present
                    if (preg_match('/```(?:json)?\s*(\{.*?\})\s*```/s', $text, $matches)) {
                        return $matches[1];
                    }
                    // Or return as is if it's already JSON
                    return $text;
                }
            }

            Log::warning('Gemini translation failed', [
                'status' => $response->status(),
                'body' => $response->body(),
            ]);

            return null;

        } catch (\Exception $e) {
            Log::error('Gemini API error', ['error' => $e->getMessage()]);
            return null;
        }
    }

    private function translateWithOpenAI(string $prompt, float $temperature, int $maxTokens): ?string
    {
        try {
            $apiKey = config('ai.openai.api_key');
            $model = config('ai.openai.model', 'gpt-3.5-turbo');

            $response = Http::timeout(30)
                ->withHeaders([
                    'Authorization' => "Bearer {$apiKey}",
                    'Content-Type' => 'application/json',
                ])
                ->post('https://api.openai.com/v1/chat/completions', [
                    'model' => $model,
                    'messages' => [
                        [
                            'role' => 'system',
                            'content' => 'You are a professional translator. Return only valid JSON without markdown formatting.',
                        ],
                        [
                            'role' => 'user',
                            'content' => $prompt,
                        ],
                    ],
                    'temperature' => $temperature,
                    'max_tokens' => $maxTokens,
                ]);

            if ($response->successful()) {
                $data = $response->json();
                $text = $data['choices'][0]['message']['content'] ?? null;
                
                if ($text) {
                    // Extract JSON from markdown code blocks if present
                    if (preg_match('/```(?:json)?\s*(\{.*?\})\s*```/s', $text, $matches)) {
                        return $matches[1];
                    }
                    return $text;
                }
            }

            Log::warning('OpenAI translation failed', [
                'status' => $response->status(),
                'body' => $response->body(),
            ]);

            return null;

        } catch (\Exception $e) {
            Log::error('OpenAI API error', ['error' => $e->getMessage()]);
            return null;
        }
    }
}
