import { Video, Camera, MessageCircle, Mail, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import './Footer.css';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-brand">
          <h2 className="footer-logo">Duka <span className="text-gradient">Podcast</span></h2>
          <p className="footer-desc">{t.footer.desc}</p>
        </div>

        <div className="footer-links-container">
          <div className="footer-col">
            <h3>{t.footer.links}</h3>
            <a href="/">{t.nav.home}</a>
            <a href="/episodes">{t.nav.episodes}</a>
            <a href="/#about">{t.nav.host}</a>
          </div>

          <div className="footer-col">
            <h3>{t.footer.connect}</h3>
            <div className="social-links">
              <a href="https://www.youtube.com/@Dukapodcast-fv8h" target="_blank" rel="noreferrer" className="social-icon" title="YouTube">
                <Video size={20} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-icon" title="Instagram"><Camera size={20} /></a>
              <a href="https://t.me/dukapodcast" target="_blank" rel="noreferrer" className="social-icon" title="Telegram"><Send size={20} /></a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-icon" title="Twitter"><MessageCircle size={20} /></a>
              <a href="#" className="social-icon" title="Email"><Mail size={20} /></a>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} {t.footer.rights}</p>
      </div>
    </footer>
  );
};

export default Footer;
