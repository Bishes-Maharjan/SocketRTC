import { Injectable } from '@nestjs/common';

const REQUEST_TIMEOUT_MS = 15_000;
// Translated strings are deterministic for a given text+language, and the chat
// window re-requests them every time the user flips the language toggle.
const CACHE_TTL_MS = 30 * 60 * 1000;
const CACHE_MAX_ENTRIES = 500;

/**
 * DeepL serves free keys from a separate host. Free keys always end in `:fx`,
 * so the suffix is a reliable way to pick the host without another env var.
 */
const FREE_ENDPOINT = 'https://api-free.deepl.com/v2/translate';
const PAID_ENDPOINT = 'https://api.deepl.com/v2/translate';

export interface TranslateResult {
  translatedText: string;
  /**
   * false when the text comes back untranslated: no API key configured, the
   * language is not supported, DeepL is unreachable, or the quota is spent.
   */
  translated: boolean;
}

@Injectable()
export class TranslateService {
  private readonly apiKey = (process.env.DEEPL_API_KEY || '').trim();
  private readonly endpoint = this.apiKey.endsWith(':fx')
    ? FREE_ENDPOINT
    : PAID_ENDPOINT;
  private readonly cache = new Map<
    string,
    { translatedText: string; expiresAt: number }
  >();

  // Language name to DeepL target code. DeepL has no per-script Chinese target
  // any more, so both Chinese entries map to the single ZH code.
  private readonly languageMap: Record<string, string> = {
    'arabic': 'AR',
    'bulgarian': 'BG',
    'chinese': 'ZH',
    'chinese (traditional)': 'ZH',
    'czech': 'CS',
    'danish': 'DA',
    'dutch': 'NL',
    'english': 'EN',
    'estonian': 'ET',
    'finnish': 'FI',
    'french': 'FR',
    'german': 'DE',
    'greek': 'EL',
    'hungarian': 'HU',
    'indonesian': 'ID',
    'italian': 'IT',
    'japanese': 'JA',
    'korean': 'KO',
    'latvian': 'LV',
    'lithuanian': 'LT',
    'norwegian': 'NB',
    'polish': 'PL',
    'portuguese': 'PT-PT',
    'portuguese (brazil)': 'PT-BR',
    'romanian': 'RO',
    'russian': 'RU',
    'slovak': 'SK',
    'slovenian': 'SL',
    'spanish': 'ES',
    'swedish': 'SV',
    'turkish': 'TR',
    'ukrainian': 'UK',
  };

  /**
   * Get list of supported languages
   */
  getSupportedLanguages(): string[] {
    return Object.keys(this.languageMap).map(
      (name) => name.charAt(0).toUpperCase() + name.slice(1)
    );
  }

  /**
   * Convert language name to DeepL target code
   */
  private getLanguageCode(languageName: string): string | null {
    return this.languageMap[languageName.toLowerCase()] || null;
  }

  private readCache(key: string): string | null {
    const entry = this.cache.get(key);
    if (!entry) return null;

    if (entry.expiresAt <= Date.now()) {
      this.cache.delete(key);
      return null;
    }

    return entry.translatedText;
  }

  private writeCache(key: string, translatedText: string): void {
    if (this.cache.size >= CACHE_MAX_ENTRIES) {
      // Cheap LRU-ish eviction: Map keeps insertion order.
      const oldest = this.cache.keys().next().value;
      if (oldest !== undefined) this.cache.delete(oldest);
    }
    this.cache.set(key, {
      translatedText,
      expiresAt: Date.now() + CACHE_TTL_MS,
    });
  }

  /**
   * Translate text with the DeepL API.
   *
   * Never throws: a chat message that cannot be translated is returned as-is so
   * the conversation keeps rendering, and the caller can tell the two apart
   * with the `translated` flag.
   */
  async translateText(
    text: string,
    targetLanguage: string,
  ): Promise<TranslateResult> {
    const targetCode = this.getLanguageCode(targetLanguage);

    if (!targetCode) {
      return { translatedText: text, translated: false };
    }

    if (!this.apiKey) {
      console.warn(
        'DEEPL_API_KEY is not set, returning messages untranslated',
      );
      return { translatedText: text, translated: false };
    }

    const cacheKey = `${targetCode}:${text}`;
    const cached = this.readCache(cacheKey);
    if (cached !== null) return { translatedText: cached, translated: true };

    try {
      const response = await fetch(this.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `DeepL-Auth-Key ${this.apiKey}`,
        },
        // A hung request must not pin the message bubble on "Translating to ..."
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
        body: JSON.stringify({
          // DeepL takes an array so a batch costs one request.
          text: [text],
          target_lang: targetCode,
          // source_lang is omitted on purpose: let DeepL detect it.
        }),
      });

      if (!response.ok) {
        const detail = await response.text();
        console.error(`DeepL API error (${response.status}):`, detail);
        return { translatedText: text, translated: false };
      }

      const data = (await response.json()) as {
        translations?: { text?: string }[];
      };
      const translatedText = data.translations?.[0]?.text;

      if (typeof translatedText !== 'string' || translatedText.length === 0) {
        console.error('DeepL returned no translation:', JSON.stringify(data));
        return { translatedText: text, translated: false };
      }

      this.writeCache(cacheKey, translatedText);

      return { translatedText, translated: true };
    } catch (error) {
      console.error('DeepL request failed:', error);
      return { translatedText: text, translated: false };
    }
  }
}
