import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Sprung zum Inhalt für Tastatur und Vorleseprogramme (main bekommt kurz den Fokus)
function zumInhalt(e) {
  const main = document.querySelector('main');
  if (!main) return;
  e.preventDefault();
  main.setAttribute('tabindex', '-1');
  main.focus();
  main.scrollIntoView();
}

function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const location = useLocation();

  function handleLogout() {
    if (window.confirm('Wirklich abmelden?')) logout();
  }

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <nav className="navbar" aria-label="Hauptnavigation">
      <a href="#inhalt" className="skip-link" onClick={zumInhalt}>Zum Inhalt springen</a>
      <div className="container">
        <Link to={!user ? '/' : user.role === 'coordinator' ? '/koordination' : '/dashboard'} className="navbar-brand">
          <span className="navbar-medaillon"><img src="/logo-zeichen.png" alt="" className="navbar-logo" /></span>
          <span className="navbar-wort">Zeitnest</span>
        </Link>

        <button
          className={`navbar-burger ${open ? 'active' : ''}`}
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Menü schließen' : 'Menü öffnen'}
          aria-expanded={open}
        >
          <span /><span /><span />
        </button>

        <div className={`navbar-links ${open ? 'open' : ''}`}>
          <NavLink to="/leitfaden">Leitfaden</NavLink>
          {user ? (
            user.role === 'coordinator' ? (
              <>
                <NavLink to="/koordination">Koordination</NavLink>
                <NavLink to="/konto">Konto</NavLink>
                {user.is_admin && <NavLink to="/admin">Admin</NavLink>}
                <button onClick={handleLogout}>Abmelden</button>
              </>
            ) : (
              <>
                <NavLink to="/suche">Suche</NavLink>
                <NavLink to="/anfragen">Anfragen</NavLink>
                <NavLink to="/kalender">Kalender</NavLink>
                <NavLink to="/profil/bearbeiten">Profil</NavLink>
                <NavLink to="/konto">Konto</NavLink>
                {user.is_admin && <NavLink to="/admin">Admin</NavLink>}
                <button onClick={handleLogout}>Abmelden</button>
              </>
            )
          ) : (
            <>
              <NavLink to="/login">Anmelden</NavLink>
              <NavLink to="/register" className="btn-primary">Registrieren</NavLink>
            </>
          )}
        </div>

        {open && <div className="navbar-overlay" onClick={() => setOpen(false)} />}
      </div>
    </nav>
  );
}

export default Navbar;
