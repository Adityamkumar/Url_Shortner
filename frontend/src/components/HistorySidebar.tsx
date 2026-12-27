import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, ExternalLink, History, Link2, Trash2, X } from 'lucide-react';
import { RecentLink } from '../hooks/useShortener';
import ConfirmationModal from './ConfirmationModal';
import QRCodeActions from './QRCodeActions';

interface HistorySidebarProps {
  isOpen: boolean;
  onClose: () => void;
  links: RecentLink[];
  onClearHistory: () => void;
  onLinkClick: (shortId: string) => void;
}

export default function HistorySidebar({ isOpen, onClose, links, onClearHistory, onLinkClick }: HistorySidebarProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const handleCopy = async (url: string, id: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch { setCopiedId(null); }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && <>
          <motion.button aria-label="Close history" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="history-backdrop" />
          <motion.aside role="dialog" aria-modal="true" aria-labelledby="history-title" initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'spring', damping: 26, stiffness: 220 }} className="history-panel">
            <div className="history-panel-head">
              <div className="history-panel-title"><History size={18} /><h2 id="history-title">Your links</h2></div>
              <button type="button" onClick={onClose} className="icon-button" aria-label="Close history"><X size={19} /></button>
            </div>
            <div className="history-list">
              {links.length === 0 ? <div className="history-empty"><History size={28} /><p>Your shortened links will appear here.</p></div> : links.map((link) => (
                <article className="history-item" key={link.shortId}>
                  <p className="history-original" title={link.originalUrl}><Link2 size={13} />{link.originalUrl}</p>
                  <a href={link.shortUrl} target="_blank" rel="noopener noreferrer" onClick={() => onLinkClick(link.shortId)} className="history-short">{link.shortUrl.replace(/^https?:\/\//, '')}</a>
                  <div className="history-item-bottom"><span>{link.visitCount || 0} {(link.visitCount || 0) === 1 ? 'visit' : 'visits'}</span><span>{link.isCustom ? 'Custom' : 'Short link'}</span></div>
                  <div className="history-item-actions">
                    <a href={link.shortUrl} target="_blank" rel="noopener noreferrer" onClick={() => onLinkClick(link.shortId)}><ExternalLink size={14} /> Open</a>
                    <button type="button" onClick={() => handleCopy(link.shortUrl, link.shortId)}>{copiedId === link.shortId ? <Check size={14} /> : <Copy size={14} />}{copiedId === link.shortId ? 'Copied' : 'Copy'}</button>
                  </div>
                  <QRCodeActions shortUrl={link.shortUrl} alias={link.shortId} label={`history-${link.shortId || 'saved'}`} />
                </article>
              ))}
            </div>
            {links.length > 0 && <div className="history-panel-foot"><button type="button" onClick={() => setIsConfirmOpen(true)}><Trash2 size={15} />Clear history</button></div>}
          </motion.aside>
        </>}
      </AnimatePresence>
      <ConfirmationModal isOpen={isConfirmOpen} onClose={() => setIsConfirmOpen(false)} onConfirm={onClearHistory} title="Clear link history?" message="This will remove all saved links from this device." confirmText="Clear history" cancelText="Keep links" type="danger" />
    </>
  );
}
