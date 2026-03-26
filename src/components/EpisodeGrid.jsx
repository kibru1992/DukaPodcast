import { useLanguage } from '../context/LanguageContext';
import './EpisodeGrid.css';
import { PlayCircle } from 'lucide-react';

const episodes = [
  {
    id: 1,
    titleEn: "'schizophrenia bipolar autism ምንድናቸው?'",
    titleAm: "'ስኪዞፈሪንያ፣ ባይፖላር እና ኦቲዝም ምንድናቸው?'",
    descriptionEn: 'Dr. Abigiya Getu dives into the realities of mental health conditions.',
    descriptionAm: 'ዶ/ር አቢጊያ ጌቱ የአእምሮ ጤና ሁኔታዎችን እውነታ በጥልቀት ይመረምራሉ።',
    duration: '45:20',
    date: 'Oct 15, 2025',
    image: '/src/assets/episode_thumb.png'
  },
  {
    id: 2,
    titleEn: "'እብድ አይባልም' - Breaking the Stigma",
    titleAm: "'እብድ አይባልም' - የተሳሳተ ግንዛቤን መስበር",
    descriptionEn: 'Understanding why the language we use around mental health matters.',
    descriptionAm: 'በአእምሮ ጤና ዙሪያ የምንጠቀመው ቋንቋ ለምን አስፈላጊ እንደሆነ መረዳት።',
    duration: '38:15',
    date: 'Oct 08, 2025',
    image: '/src/assets/episode_thumb.png'
  },
  {
    id: 3,
    titleEn: 'The Psychology of Modern Stress',
    titleAm: 'የዘመናዊ ጭንቀት ስነ-ልቦና',
    descriptionEn: 'How to navigate anxiety in a fast-paced world.',
    descriptionAm: 'በተጨናነቀው ዓለም ውስጥ ጭንቀትን እንዴት መቋቋም እንደሚቻል።',
    duration: '52:10',
    date: 'Oct 01, 2025',
    image: '/src/assets/episode_thumb.png'
  }
];

const EpisodeGrid = ({ preview }) => {
  const { language, t } = useLanguage();
  const displayEpisodes = preview ? episodes.slice(0, 3) : episodes;

  return (
    <section className="episodes-section" id="episodes">
      <div className="section-header">
        <h2 className="section-title">{t.episodesGrid.latestTitle} <span className="text-gradient">{t.episodesGrid.latestSubtitle}</span></h2>
        {preview && <a href="/episodes" className="view-all">{t.episodesGrid.viewAll}</a>}
      </div>
      
      <div className="episodes-grid">
        {displayEpisodes.map(ep => (
          <div key={ep.id} className="episode-card glass-panel">
            <div className="card-image-wrapper">
              <img src={ep.image} alt={language === 'en' ? ep.titleEn : ep.titleAm} className="card-image" />
              <div className="play-overlay">
                <PlayCircle size={48} className="play-icon" />
              </div>
            </div>
            
            <div className="card-content">
              <div className="card-meta">
                <span>{ep.date}</span>
                <span>•</span>
                <span>{ep.duration}</span>
              </div>
              <h3 className="card-title">{language === 'en' ? ep.titleEn : ep.titleAm}</h3>
              <p className="card-desc">{language === 'en' ? ep.descriptionEn : ep.descriptionAm}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default EpisodeGrid;
