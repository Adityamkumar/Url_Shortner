import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import URLForm from '../components/URLForm';
import ResultCard from '../components/ResultCard';
import HistorySidebar from '../components/HistorySidebar';
import { useShortener } from '../hooks/useShortener';

export default function Home() {
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const savedTheme = localStorage.getItem('shortify_theme');
    return savedTheme === 'dark' ? 'dark' : 'light';
  });
  const { loading, error, result, originalUrl, recentLinks, handleShorten, clearHistory, incrementVisitCount } = useShortener();

  useEffect(() => {
    localStorage.setItem('shortify_theme', theme);
  }, [theme]);

  return (
    <div className="app-shell" data-theme={theme}>
      <Navbar onHistoryToggle={() => setIsHistoryOpen(true)} historyCount={recentLinks.length} theme={theme} onThemeToggle={() => setTheme((current) => current === 'light' ? 'dark' : 'light')} />
      <HistorySidebar
        isOpen={isHistoryOpen} onClose={() => setIsHistoryOpen(false)} links={recentLinks}
        onClearHistory={clearHistory} onLinkClick={incrementVisitCount}
      />

      <main className="landing-main">
        <section className="hero-copy" aria-labelledby="hero-title">
          <p className="eyebrow">Shortify <span>/</span> share with ease</p>
          <h1 id="hero-title" className="hero-title">Make it easy<br />to <em>share.</em></h1>
          <p className="hero-description">Shorten a link or make a QR code from a URL. Choose the format that fits the moment.</p>
          <div className="hero-signature"><span className="hero-rule" /><span>Links, made lighter.</span></div>
        </section>

        <section className="workspace-column" aria-label="Shortify workspace">
        <URLForm key={result?.shortId || 'new'} onShorten={handleShorten} isLoading={loading} error={error} />
        <div className="result-wrap">
          {result && (
            <ResultCard
              shortId={result.shortId} shortUrl={result.shortUrl} originalUrl={originalUrl}
              isCustom={result.isCustom}
              visitCount={recentLinks.find((link) => link.shortId === result.shortId)?.visitCount || result.visitCount || 0}
              onVisit={incrementVisitCount}
            />
          )}
        </div>
        </section>
      </main>
      <footer className="site-footer"><span>SHORTIFY</span><span>Thoughtfully made for sharing.</span></footer>
    </div>
  );
}
