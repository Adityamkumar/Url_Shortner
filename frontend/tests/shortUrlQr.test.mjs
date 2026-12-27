import test from 'node:test';
import assert from 'node:assert/strict';
import jsQR from 'jsqr';
import { PNG } from 'pngjs';
import {
  createShortUrlQrPng,
  getShortUrlQrFilename,
  validateShortUrl,
} from '../src/utils/shortUrlQr.mjs';

function decodePng(dataUrl) {
  assert.match(dataUrl, /^data:image\/png;base64,/);
  const image = PNG.sync.read(Buffer.from(dataUrl.split(',')[1], 'base64'));
  const decoded = jsQR(new Uint8ClampedArray(image.data), image.width, image.height);
  assert.ok(decoded, 'PNG should contain a decodable QR code');
  return decoded.data;
}

test('new result preview and PNG encode the exact returned host and generated alias', async () => {
  const returnedShortUrl = 'https://shortify-com.onrender.com/r7K2qP';
  const previewPng = await createShortUrlQrPng(returnedShortUrl);
  const downloadPng = await createShortUrlQrPng(returnedShortUrl);

  assert.equal(decodePng(previewPng), returnedShortUrl);
  assert.equal(decodePng(downloadPng), returnedShortUrl);
  assert.equal(getShortUrlQrFilename(returnedShortUrl, 'r7K2qP'), 'shortify-r7K2qP.png');
});

test('history preview and PNG preserve a persisted custom alias and actual host', async () => {
  const persistedShortUrl = 'https://links.example.org/Brand_launch_26';
  const previewPng = await createShortUrlQrPng(persistedShortUrl);
  const downloadPng = await createShortUrlQrPng(persistedShortUrl);

  assert.equal(decodePng(previewPng), persistedShortUrl);
  assert.equal(decodePng(downloadPng), persistedShortUrl);
  assert.equal(getShortUrlQrFilename(persistedShortUrl, 'Brand_launch_26'), 'shortify-Brand_launch_26.png');
});

test('original URL mode preview and PNG encode the pasted URL directly', async () => {
  const pastedUrl = 'https://events.example.net/tickets/summer?via=poster%20qr';
  const previewPng = await createShortUrlQrPng(pastedUrl);
  const downloadPng = await createShortUrlQrPng(pastedUrl);

  assert.equal(decodePng(previewPng), pastedUrl);
  assert.equal(decodePng(downloadPng), pastedUrl);
  assert.equal(getShortUrlQrFilename(pastedUrl), 'shortify-summer.png');
});

test('missing and invalid short URLs return clear validation errors', async () => {
  assert.match(validateShortUrl(''), /missing/i);
  assert.match(validateShortUrl(undefined), /missing/i);
  assert.match(validateShortUrl('javascript:alert(1)'), /HTTP or HTTPS/i);
  await assert.rejects(createShortUrlQrPng('not a url'), /HTTP or HTTPS/i);
  assert.equal(getShortUrlQrFilename('not a url'), 'shortify-link.png');
});

test('legacy saved URLs without an alias derive a safe filename from their path', () => {
  assert.equal(getShortUrlQrFilename('https://short.example/a/b?source=home'), 'shortify-b.png');
});
