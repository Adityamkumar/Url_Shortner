import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, ExternalLink, Link2 } from 'lucide-react';
import toast from 'react-hot-toast';
import QRCodeActions from './QRCodeActions';

interface ResultCardProps {
  shortId: string;
  shortUrl: string;
  originalUrl: string;
  isCustom: boolean;
  visitCount: number;
  onVisit: (id: string) => void;
}

export default function ResultCard({ shortId, shortUrl, originalUrl, isCustom, visitCount, onVisit }: ResultCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopied(true);
      toast.success('Link copied');
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      toast.error('Could not copy this link. Please copy it manually.');
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.32 }}
      className="result-card" aria-labelledby="result-heading" aria-live="polite"
    >
      <div className="result-topline">
        <div className="result-label"><span className="result-mark"><Check size={14} /></span><span id="result-heading">Your short link is ready</span></div>
        <span className="result-kind">{isCustom ? 'Custom' : 'Short link'}</span>
      </div>
      <a className="result-url" href={shortUrl} target="_blank" rel="noopener noreferrer" onClick={() => onVisit(shortId)}>
        {shortUrl.replace(/^https?:\/\//, '')}
      </a>
      <div className="result-bottom">
        <p className="original-url" title={originalUrl}><Link2 size={14} /> <span>{originalUrl}</span></p>
        <p className="visit-count">{visitCount.toLocaleString()} {visitCount === 1 ? 'visit' : 'visits'}</p>
      </div>
      <div className="result-actions">
        <button type="button" onClick={handleCopy} className={`copy-button ${copied ? 'is-copied' : ''}`} aria-live="polite">
          {copied ? <Check size={17} /> : <Copy size={17} />}{copied ? 'Copied' : 'Copy'}
        </button>
        <a href={shortUrl} target="_blank" rel="noopener noreferrer" onClick={() => onVisit(shortId)} className="open-button">
          <ExternalLink size={16} /> Open
        </a>
      </div>
      <QRCodeActions shortUrl={shortUrl} alias={shortId} label={`result-${shortId}`} />
    </motion.section>
  );
}
