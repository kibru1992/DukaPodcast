import { Mic2, Heart, Brain } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import './Host.css';
import hostImage from '../assets/host_portrait.png';

const Host = () => {
  const { t } = useLanguage();

  return (
    <section className="host-section" id="about">
      <div className="host-container glass-panel">
        <div className="host-image-col">
          <div className="image-wrapper">
            <img src={hostImage} alt="Dr. Abigiya Getu" className="host-img" />
            <div className="glow-accents"></div>
          </div>
        </div>
        
        <div className="host-content-col">
          <div className="badge-small">{t.host.badge}</div>
          <h2 className="host-name">{t.host.namePrefix} <span className="text-gradient">{t.host.nameSuffix}</span></h2>
          <p className="host-bio">
            {t.host.bio1}
          </p>
          <p className="host-bio">
            {t.host.bio2}
          </p>
          
          <div className="host-features">
            <div className="feature-item">
              <div className="feature-icon"><Brain size={24} /></div>
              <span>{t.host.feature1}</span>
            </div>
            <div className="feature-item">
              <div className="feature-icon"><Heart size={24} /></div>
              <span>{t.host.feature2}</span>
            </div>
            <div className="feature-item">
              <div className="feature-icon"><Mic2 size={24} /></div>
              <span>{t.host.feature3}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Host;
