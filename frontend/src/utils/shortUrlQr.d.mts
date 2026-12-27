export function validateShortUrl(shortUrl: unknown): string | null;
export function createShortUrlQrPng(shortUrl: string): Promise<string>;
export function getShortUrlQrFilename(shortUrl: string, alias?: string): string;
