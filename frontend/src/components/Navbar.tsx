import { History, Moon, Sun } from 'lucide-react';

interface NavbarProps {
  onHistoryToggle: () => void;
  historyCount: number;
  theme: 'light' | 'dark';
  onThemeToggle: () => void;
}

export default function Navbar({ onHistoryToggle, historyCount, theme, onThemeToggle }: NavbarProps) {
  return (
    <header className="site-header">
      <nav className="nav-inner" aria-label="Main navigation">
        <a className="brand" href="/" aria-label="Shortify home">
          <img src="/shortify_icon.png" alt="" />
          <span>shortify<span className="brand-period">.</span></span>
        </a>
        <div className="nav-actions">
        <button type="button" onClick={onThemeToggle} className="history-button theme-button" aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`} title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
          {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
        </button>
        <button type="button" onClick={onHistoryToggle} className="history-button" aria-label={`Open link history, ${historyCount} saved links`}>
          <History size={16} /><span>History</span>
          {historyCount > 0 && <span className="history-count">{historyCount}</span>}
        </button>
        </div>
      </nav>
    </header>
  );
}
