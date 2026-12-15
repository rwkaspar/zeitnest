import React from 'react';

// i18n minimal: pick locale from <html lang> if set, default to DE
function getLocale() {
  if (typeof document !== 'undefined') {
    const lang = (document.documentElement.lang || '').toLowerCase();
    if (lang.startsWith('en')) return 'en';
  }
  return 'de';
}

const STRINGS = {
  de: {
    madeBy: 'Ein Projekt von NeoTactIQ →',
  },
  en: {
    madeBy: 'A project by NeoTactIQ →',
  },
};

function Footer() {
  const locale = getLocale();
  const t = STRINGS[locale] || STRINGS.de;

  return (
    <footer className="footer">
      <div className="container footer-raster">
        <div className="footer-marke">
          <a href="/" className="footer-brand">
            <span className="navbar-medaillon"><img src="/logo-zeichen.png" alt="" /></span>
            <span>Zeitnest</span>
          </a>
          <p className="footer-motto">Zeit schenken. <em>Zeit gewinnen.</em></p>
          <p>
            Kostenlose, gemeinn&uuml;tzige Plattform f&uuml;r freiwillige Kinderbetreuung &ndash;
            Wunschgro&szlig;eltern, Studierende, Nachbarschaftshilfe und Patenfamilien.
          </p>
        </div>
        <nav className="footer-links" aria-label="Zeitnest">
          <span className="augenbraue">Zeitnest</span>
          <a href="/leitfaden">Kennenlern-Leitfaden</a>
          <a href="mailto:info@zeitnest.org">info@zeitnest.org</a>
        </nav>
        <nav className="footer-links" aria-label="Rechtliches">
          <span className="augenbraue">Rechtliches</span>
          <a href="/agb">AGB</a>
          <a href="/datenschutz">Datenschutz</a>
          <a href="/impressum">Impressum</a>
        </nav>
      </div>
      <div className="container footer-unten">
        <p>&copy; 2026 Zeitnest &middot; Zeit schenken. Zeit gewinnen.</p>
        <p className="footer-attribution">
          <a
            href="https://neotactiq.ai"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.madeBy}
          </a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
