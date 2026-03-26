import { Video, Camera, Send, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import './Subscribe.css';

const Subscribe = () => {
  const { t } = useLanguage();

  return (
    <section className="subscribe-section">
      <div className="subscribe-container glass-panel">
        <h2 className="subscribe-title">{t.subscribe.titlePrefix} <span className="text-gradient">{t.subscribe.titleSuffix}</span></h2>
        <p className="subscribe-desc">
          {t.subscribe.desc}
        </p>
        
        <div className="platform-links">
          <a href="https://www.youtube.com/@Dukapodcast-fv8h" target="_blank" rel="noreferrer" className="platform-btn youtube">
            <Video size={28} />
            <div className="platform-info">
              <span className="platform-sub">{t.subscribe.listenOn}</span>
              <span className="platform-name">YouTube</span>
            </div>
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="platform-btn">
            <Camera size={28} />
            <div className="platform-info">
              <span className="platform-sub">{t.subscribe.followOn}</span>
              <span className="platform-name">Instagram</span>
            </div>
          </a>
          <a href="https://t.me" target="_blank" rel="noreferrer" className="platform-btn">
            <Send size={28} />
            <div className="platform-info">
              <span className="platform-sub">{t.subscribe.joinOn}</span>
              <span className="platform-name">Telegram</span>
            </div>
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" className="platform-btn">
            <MessageCircle size={28} />
            <div className="platform-info">
              <span className="platform-sub">{t.subscribe.followOn}</span>
              <span className="platform-name">Twitter</span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Subscribe;
