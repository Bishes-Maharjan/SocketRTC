import { Injectable, InternalServerErrorException } from '@nestjs/common';

const REQUEST_TIMEOUT_MS = 15_000;
// Translated strings are deterministic for a given text+language, and the chat
// window re-requests them every time the user flips the language toggle.
const CACHE_TTL_MS = 30 * 60 * 1000;
const CACHE_MAX_ENTRIES = 500;

/** `host:port` (Render private services) has no scheme, fetch needs one. */
function normalizeBaseUrl(raw: string): string {
  const value = raw.trim().replace(/\/+$/, '');
  return /^https?:\/\//i.test(value) ? value : `http://${value}`;
}

@Injectable()
export class TranslateService {
  private readonly baseUrl = normalizeBaseUrl(
    process.env.LIBRETRANSLATE_URL || 'http://localhost:5009',
  );
  private readonly apiKey = process.env.LIBRETRANSLATE_API_KEY || '';
  private readonly cache = new Map<
    string,
    { translatedText: string; expiresAt: number }
  >();

  // Language name to code mapping based on LibreTranslate /languages endpoint
  private readonly languageMap: Record<string, string> = {
    'english': 'en',
    'albanian': 'sq',
    'arabic': 'ar',
    'azerbaijani': 'az',
    'basque': 'eu',
    'bengali': 'bn',
    'bulgarian': 'bg',
    'catalan': 'ca',
    'chinese': 'zh-Hans',
    'chinese (traditional)': 'zh-Hant',
    'czech': 'cs',
    'danish': 'da',
    'dutch': 'nl',
    'esperanto': 'eo',
    'estonian': 'et',
    'finnish': 'fi',
    'french': 'fr',
    'galician': 'gl',
    'german': 'de',
    'greek': 'el',
    'hebrew': 'he',
    'hindi': 'hi',
    'hungarian': 'hu',
    'indonesian': 'id',
    'irish': 'ga',
    'italian': 'it',
    'japanese': 'ja',
    'korean': 'ko',
    'kyrgyz': 'ky',
    'latvian': 'lv',
    'lithuanian': 'lt',
    'malay': 'ms',
    'norwegian': 'nb',
    'persian': 'fa',
    'polish': 'pl',
    'portuguese': 'pt',
    'portuguese (brazil)': 'pt-BR',
    'romanian': 'ro',
    'russian': 'ru',
    'slovak': 'sk',
    'slovenian': 'sl',
    'spanish': 'es',
    'swedish': 'sv',
    'tagalog': 'tl',
    'thai': 'th',
    'turkish': 'tr',
    'ukrainian': 'uk',
    'urdu': 'ur',
    'vietnamese': 'vi',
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
   * Convert language name to LibreTranslate code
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
   * Translate text using LibreTranslate API
   */
  async translateText(
    text: string,
    targetLanguage: string,
  ): Promise<{ translatedText: string }> {
    const targetCode = this.getLanguageCode(targetLanguage);

    if (!targetCode) {
      throw new InternalServerErrorException(
        `Unsupported language: ${targetLanguage}`,
      );
    }

    const cacheKey = `${targetCode}:${text}`;
    const cached = this.readCache(cacheKey);
    if (cached !== null) return { translatedText: cached };

    try {
      const response = await fetch(`${this.baseUrl}/translate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        // A LibreTranslate container that is still booting (or woken from a
        // sleep) can hang forever; fail the request instead of the user's UI.
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
        body: JSON.stringify({
          q: text,
          source: 'auto',
          target: targetCode,
          api_key: this.apiKey,
        }),
      });

      if (!response.ok) {
        const error = await response.text();
        console.error('LibreTranslate API error:', error);
        throw new InternalServerErrorException('Translation failed');
      }

      const data = (await response.json()) as { translatedText?: string };
      if (typeof data.translatedText !== 'string') {
        throw new InternalServerErrorException('Translation failed');
      }

      this.writeCache(cacheKey, data.translatedText);

      return {
        translatedText: data.translatedText,
      };
    } catch (error) {
      console.error(
        `Translation error (LIBRETRANSLATE_URL=${this.baseUrl}):`,
        error,
      );
      throw new InternalServerErrorException('Failed to translate text');
    }
  }
}
