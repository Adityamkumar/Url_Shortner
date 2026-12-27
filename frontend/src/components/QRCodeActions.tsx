import { useId, useState } from 'react';
import { AlertCircle, Download, QrCode } from 'lucide-react';
import { createShortUrlQrPng, getShortUrlQrFilename } from '../utils/shortUrlQr.mjs';

interface QRCodeActionsProps {
  shortUrl: string;
  alias?: string;
  label: string;
  initialPreviewPng?: string;
}

export default function QRCodeActions({ shortUrl, alias, label, initialPreviewPng }: QRCodeActionsProps) {
  const reactId = useId().replace(/:/g, '');
  const [previewData, setPreviewData] = useState<string | null>(initialPreviewPng || null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createQr = async () => {
    return createShortUrlQrPng(shortUrl);
  };

  const handlePreview = async () => {
    setError(null);
    if (previewData) {
      setPreviewData(null);
      return;
    }

    setIsGenerating(true);
    try {
      setPreviewData(await createQr());
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'The QR code could not be created.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = async () => {
    setError(null);
    setIsGenerating(true);
    try {
      const pngDataUrl = previewData || await createQr();
      const downloadLink = document.createElement('a');
      downloadLink.href = pngDataUrl;
      downloadLink.download = getShortUrlQrFilename(shortUrl, alias);
      document.body.appendChild(downloadLink);
      downloadLink.click();
      downloadLink.remove();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'The QR code could not be downloaded.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="qr-actions">
      <div className="qr-button-row">
        <button type="button" className="qr-action-button" onClick={handlePreview} disabled={isGenerating} aria-expanded={!!previewData} aria-controls={`qr-preview-${reactId}`}>
          <QrCode size={15} />{previewData ? 'Hide QR' : 'Preview QR'}
        </button>
        <button type="button" className="qr-action-button" onClick={handleDownload} disabled={isGenerating}>
          <Download size={15} />Download PNG
        </button>
      </div>
      {isGenerating && <p className="qr-status" role="status">Preparing QR code…</p>}
      {error && <p className="qr-error" role="alert"><AlertCircle size={14} />{error}</p>}
      {previewData && <div id={`qr-preview-${reactId}`} className="qr-preview" aria-label={`QR code preview for ${label}`}>
        <img src={previewData} alt={`QR code for ${shortUrl}`} width="192" height="192" />
        <p>Scan to open this URL</p>
      </div>}
    </div>
  );
}
