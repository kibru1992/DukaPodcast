import EpisodeGrid from '../components/EpisodeGrid';
import { useLanguage } from '../context/LanguageContext';
import { useEffect } from 'react';

const Episodes = () => {
  const { t } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page-fade-enter-active" style={{ padding: '6rem 2rem', maxWidth: '1400px', margin: '0 auto', minHeight: '80vh' }}>
      <h1 className="text-gradient" style={{ fontSize: '3rem', marginBottom: '2rem' }}>{t.pageEpisodes.title}</h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', marginBottom: '3rem' }}>
        {t.pageEpisodes.subtitle}
      </p>
      
      <EpisodeGrid preview={false} />
    </div>
  );
};

export default Episodes;
