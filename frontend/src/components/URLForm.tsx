import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, ArrowRight, AtSign, Link as LinkIcon, Loader2, QrCode, SlidersHorizontal, Scissors } from 'lucide-react';
import QRCodeActions from './QRCodeActions';
import { createShortUrlQrPng } from '../utils/shortUrlQr.mjs';

interface URLFormProps {
  onShorten: (url: string, alias: string) => void;
  isLoading: boolean;
  error: string | null;
}

type WorkspaceMode = 'short' | 'qr';

export default function URLForm({ onShorten, isLoading, error }: URLFormProps) {
  const [mode, setMode] = useState<WorkspaceMode>('short');
  const [url, setUrl] = useState('');
  const [alias, setAlias] = useState('');
  const [aliasError, setAliasError] = useState<string | null>(null);
  const [urlError, setUrlError] = useState<string | null>(null);
  const [qrError, setQrError] = useState<string | null>(null);
  const [customiseOpen, setCustomiseOpen] = useState(false);
  const [generatedQr, setGeneratedQr] = useState<{ url: string; png: string } | null>(null);
  const [qrLoading, setQrLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => { inputRef.current?.focus(); }, []);

  const validateAlias = (value: string) => {
    if (value.length > 20) return 'Alias must be 20 characters or less.';
    if (value && !/^[a-zA-Z0-9_-]+$/.test(value)) return 'Use letters, numbers, hyphens, or underscores.';
    return null;
  };

  const validateUrl = (value: string) => {
    if (!value.trim()) return 'Enter a URL to get started.';
    try {
      const parsed = new URL(value.trim());
      if ((parsed.protocol !== 'http:' && parsed.protocol !== 'https:') || !parsed.hostname) {
        return 'Use a complete URL beginning with http:// or https://.';
      }
      return null;
    } catch {
      return 'Enter a complete URL, including http:// or https://.';
    }
  };

  const selectMode = (nextMode: WorkspaceMode) => {
    setMode(nextMode);
    setUrlError(null);
    setQrError(null);
  };

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const currentIndex = mode === 'short' ? 0 : 1;
    const nextIndex = event.key === 'Home' ? 0 : event.key === 'End' ? 1 : (currentIndex + 1) % 2;
    const nextMode: WorkspaceMode = nextIndex === 0 ? 'short' : 'qr';
    selectMode(nextMode);
    tabRefs.current[nextIndex]?.focus();
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextUrlError = validateUrl(url);
    setUrlError(nextUrlError);
    if (nextUrlError) return;

    if (mode === 'short') {
      const nextAliasError = validateAlias(alias);
      setAliasError(nextAliasError);
      if (!nextAliasError) onShorten(url.trim(), alias.trim());
      return;
    }

    setQrLoading(true);
    setQrError(null);
    setGeneratedQr(null);
    try {
      const value = url.trim();
      const png = await createShortUrlQrPng(value);
      setGeneratedQr({ url: value, png });
    } catch (reason) {
      setQrError(reason instanceof Error ? reason.message : 'The QR code could not be created.');
    } finally {
      setQrLoading(false);
    }
  };

  const currentError = mode === 'short' ? (error && !aliasError ? error : null) : qrError;

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.42 }}
      className="workspace-card" aria-label="Link and QR workspace"
    >
      <div className="workspace-tabs" role="tablist" aria-label="Choose what to create">
        <button
          ref={(element) => { tabRefs.current[0] = element; }} id="short-link-tab" type="button" role="tab"
          aria-selected={mode === 'short'} aria-controls="workspace-panel" tabIndex={mode === 'short' ? 0 : -1}
          className={`workspace-tab ${mode === 'short' ? 'is-active' : ''}`}
          onClick={() => selectMode('short')} onKeyDown={handleTabKeyDown}
        >
          <Scissors size={17} /> Short link
        </button>
        <button
          ref={(element) => { tabRefs.current[1] = element; }} id="qr-code-tab" type="button" role="tab"
          aria-selected={mode === 'qr'} aria-controls="workspace-panel" tabIndex={mode === 'qr' ? 0 : -1}
          className={`workspace-tab ${mode === 'qr' ? 'is-active' : ''}`}
          onClick={() => selectMode('qr')} onKeyDown={handleTabKeyDown}
        >
          <QrCode size={17} /> QR code
        </button>
      </div>

      <div id="workspace-panel" role="tabpanel" aria-labelledby={mode === 'short' ? 'short-link-tab' : 'qr-code-tab'} tabIndex={0} className="workspace-panel">
        <div className="workspace-heading">
          <div className="workspace-heading-icon">{mode === 'short' ? <LinkIcon size={18} /> : <QrCode size={18} />}</div>
          <div>
            <h2>{mode === 'short' ? 'Shorten a long link' : 'Make a QR code'}</h2>
            <p>{mode === 'short' ? 'Your destination, in a link that’s easy to share.' : 'Create a scannable code for any web address.'}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate aria-label={mode === 'short' ? 'Shorten a URL' : 'Generate a QR code'}>
          <label htmlFor="long-url" className="field-label">Long URL <span className="required-mark">Required</span></label>
          <div className={`url-entry mt-2 ${urlError || currentError ? 'field-invalid' : ''}`}>
            <LinkIcon aria-hidden="true" className="entry-icon" size={19} />
            <input
              ref={inputRef} id="long-url" name="url" type="url" inputMode="url" autoComplete="url"
              placeholder="https://example.com/your-long-link"
              value={url}
              onChange={(event) => { setUrl(event.target.value); setUrlError(null); setQrError(null); setGeneratedQr(null); }}
              aria-invalid={!!urlError || !!currentError}
              aria-describedby={urlError || currentError ? 'url-error' : undefined}
              disabled={isLoading || qrLoading}
            />
            <button type="submit" disabled={isLoading || qrLoading} className="primary-button">
              {(isLoading || qrLoading) ? <><Loader2 size={17} className="animate-spin" /><span>{mode === 'short' ? 'Shortening' : 'Generating'}</span></> : <><span>{mode === 'short' ? 'Shorten link' : 'Generate QR'}</span><ArrowRight size={17} /></>}
            </button>
          </div>
          {(urlError || currentError) && (
            <p id="url-error" role="alert" className="inline-error"><AlertCircle size={15} />{urlError || currentError}</p>
          )}

          {mode === 'short' && <div className="workspace-options">
            <button
              type="button" className="customise-toggle" aria-expanded={customiseOpen}
              aria-controls="custom-alias" onClick={() => setCustomiseOpen((open) => !open)}
            >
              <SlidersHorizontal size={15} />
              <span>{customiseOpen ? 'Hide custom alias' : 'Customise link'}</span>
              <span className="optional-note">Optional</span>
            </button>
            {customiseOpen && <div id="custom-alias" className="alias-field">
              <label htmlFor="custom-alias-input" className="field-label">Custom alias</label>
              <div className={`alias-entry mt-2 ${aliasError ? 'field-invalid' : ''}`}>
                <AtSign aria-hidden="true" size={16} className="alias-at" />
                <input
                  id="custom-alias-input" name="alias" type="text" autoComplete="off" maxLength={21}
                  placeholder="your-name" value={alias} disabled={isLoading}
                  onChange={(event) => { setAlias(event.target.value); setAliasError(validateAlias(event.target.value)); }}
                  aria-invalid={!!aliasError} aria-describedby={aliasError ? 'alias-error' : 'alias-hint'}
                />
              </div>
              {aliasError ? <p id="alias-error" role="alert" className="inline-error"><AlertCircle size={15} />{aliasError}</p> : <p id="alias-hint" className="field-hint">Up to 20 characters. Letters, numbers, - and _.</p>}
            </div>}
          </div>}
        </form>

        {mode === 'qr' && generatedQr && <div className="original-qr-result">
          <div className="original-qr-copy">
            <p className="result-label"><span className="result-mark"><QrCode size={14} /></span>QR code ready</p>
            <p className="original-qr-url" title={generatedQr.url}>{generatedQr.url}</p>
            <p className="original-qr-note">This code points directly to the URL above.</p>
          </div>
          <QRCodeActions key={generatedQr.url} shortUrl={generatedQr.url} label="original-url" initialPreviewPng={generatedQr.png} />
        </div>}
      </div>
    </motion.section>
  );
}
