import QRCode from 'qrcode';

const options = {
  errorCorrectionLevel: 'M',
  type: 'image/png',
  width: 512,
  margin: 4,
  color: { dark: '#000000', light: '#FFFFFF' },
};

export function validateShortUrl(shortUrl) {
  if (typeof shortUrl !== 'string' || !shortUrl.trim()) {
    return 'This short link is missing, so its QR code cannot be created.';
  }
  try {
    const parsed = new URL(shortUrl);
    if ((parsed.protocol !== 'http:' && parsed.protocol !== 'https:') || !parsed.hostname) {
      return 'This short link is invalid. A valid HTTP or HTTPS link is required.';
    }
    return null;
  } catch {
    return 'This short link is invalid. A valid HTTP or HTTPS link is required.';
  }
}

export async function createShortUrlQrPng(shortUrl) {
  const error = validateShortUrl(shortUrl);
  if (error) throw new Error(error);
  // Keep the server-returned or persisted URL byte-for-byte; validation must not rewrite it.
  return QRCode.toDataURL(shortUrl, options);
}

export function getShortUrlQrFilename(shortUrl, alias) {
  let candidate = typeof alias === 'string' ? alias.trim() : '';
  if (!candidate) {
    try {
      const segments = new URL(shortUrl).pathname.split('/').filter(Boolean);
      candidate = segments[segments.length - 1] || '';
    } catch {
      candidate = '';
    }
  }

  const safeAlias = candidate.replace(/[^a-zA-Z0-9_-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48);
  return `shortify-${safeAlias || 'link'}.png`;
}
