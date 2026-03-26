import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { language, toggleLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <img src="/logo.png" alt="Duka Podcast Logo" className="logo-image" onError={(e) => { e.target.style.display='none'; e.target.nextSibling.style.display='block'; }} />
          <span className="logo-fallback" style={{display: 'none', fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 800}}>
            <span style={{color: 'var(--accent-primary)'}}>DUKA</span> <span style={{color: '#fff'}}>PODCAST</span>
          </span>
        </Link>

        <div className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>{t.nav.home}</Link>
          <Link to="/episodes" className={`nav-link ${location.pathname === '/episodes' ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>{t.nav.episodes}</Link>
          <Link to="/#about" className="nav-link" onClick={() => {
            setMobileMenuOpen(false);
            if (location.pathname === '/') {
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
            }
          }}>
            {t.nav.host}
          </Link>
          
          <button className="btn-primary mobile-only" onClick={() => window.open('https://www.youtube.com/@Dukapodcast-fv8h', '_blank')}>
            {t.nav.subscribe}
          </button>
        </div>

        <div className="nav-actions">
          <button onClick={toggleLanguage} className="lang-toggle-btn" aria-label="Toggle language">
            <Globe size={18} />
            <span style={{ fontWeight: 600 }}>{language === 'en' ? 'AM' : 'EN'}</span>
          </button>
          
          <button className="btn-primary desktop-only" onClick={() => window.open('https://www.youtube.com/@Dukapodcast-fv8h', '_blank')}>
            {t.nav.subscribe}
          </button>
          
          <button className="mobile-toggle" onClick={toggleMenu} aria-label="Toggle menu">
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
