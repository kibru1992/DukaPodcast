import { Play, Headset } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import './Hero.css';

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section className="hero-section">
      <div className="hero-background">
        <div className="glow-orb orb-1"></div>
        <div className="glow-orb orb-2"></div>
      </div>
      
      <div className="hero-content glass-panel">
        <div className="pod-badge">
          <Headset size={16} /> <span>{t.hero.newEpisode}</span>
        </div>
        
        <h1 className="hero-title">
          {t.hero.titlePrefix} <br />
          <span className="text-gradient">{t.hero.titleName}</span>
        </h1>
        
        <p className="hero-subtitle">
          {t.hero.subtitle}
        </p>
        
        <div className="hero-buttons">
          <button className="btn-primary" onClick={() => window.open('https://www.youtube.com/@Dukapodcast-fv8h', '_blank')}>
            <Play size={20} fill="currentColor" /> {t.hero.listenBtn}
          </button>
          
          <button className="btn-secondary" onClick={() => document.getElementById('episodes')?.scrollIntoView({ behavior: 'smooth' })}>
            {t.hero.exploreBtn}
          </button>
        </div>
        
        <div className="hero-stats">
          <div className="stat-item">
            <span className="stat-value">1.2k+</span>
            <span className="stat-label">{t.hero.statSubs}</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">30+</span>
            <span className="stat-label">{t.hero.statConversations}</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">100%</span>
            <span className="stat-label">{t.hero.statInsights}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
