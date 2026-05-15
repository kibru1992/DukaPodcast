import { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import './EpisodeGrid.css';
import { PlayCircle, Loader2 } from 'lucide-react';
import { fetchRecentVideos } from '../services/youtube';

const episodes = [
  {
    youtubeLink: 'https://youtu.be/wsumU53YHbo',
    titleAm: "ወንድና ሴት best friend መሆን ይችላሉ ? ''ከዶ/ር ጌርሳም አበራ",
    titleEn: "Can men and women be best friends? - Dr. Gersam Abera",
    descriptionAm: "[Please paste the exact description from YouTube here]",
    descriptionEn: "[Please paste the exact description from YouTube here]"
  },
  {
    youtubeLink: 'https://www.youtube.com/watch?v=LJSlAL5NB48',
    titleAm: "3ቱ የፖርን ሱሰኛ ዐይነቶች ከምናሴ ይርጉ",
    titleEn: "The 3 types of porn addicts - Menase Yirgu",
    descriptionAm: "[Please paste the exact description from YouTube here]",
    descriptionEn: "[Please paste the exact description from YouTube here]"
  },
  {
    youtubeLink: 'https://www.youtube.com/watch?v=JQ6mFIK3koo&t=13s',
    titleAm: "ቶሎ መጋባት ብዙ ጥቅም አለው | Dr. Kumale Tolosa",
    titleEn: "Early marriage has many benefits | Dr. Kumale Tolosa",
    descriptionAm: "[Please paste the exact description from YouTube here]",
    descriptionEn: "[Please paste the exact description from YouTube here]"
  }
];

const getYouTubeVideoId = (url) => {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
};

const EpisodeGrid = ({ preview }) => {
  const { language, t } = useLanguage();
  const [youtubeVideos, setYoutubeVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadVideos = async () => {
      setLoading(true);
      
      try {
        const videos = await fetchRecentVideos(preview ? 3 : 50);
        if (videos && videos.length > 0) {
          setYoutubeVideos(videos);
          setLoading(false);
          return;
        }
      } catch (error) {
        console.error('Error fetching videos:', error);
      }
      
      // Fallback to static data if API fails or keys are missing
      const staticVideos = preview ? episodes.slice(0, 3) : episodes;
      setYoutubeVideos(staticVideos.map((ep, index) => {
        const videoId = getYouTubeVideoId(ep.youtubeLink);
        const thumbnailUrl = videoId
          ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`
          : (ep.image || '/src/assets/episode_thumb.png');

        return {
          id: ep.id || index,
          title: language === 'en' ? (ep.titleEn || '') : (ep.titleAm || ''),
          description: language === 'en' ? (ep.descriptionEn || '') : (ep.descriptionAm || ''),
          thumbnail: thumbnailUrl,
          date: ep.date || '',
          duration: ep.duration || '',
          link: ep.youtubeLink || '#'
        };
      }));
      
      setLoading(false);
    };

    loadVideos();
  }, [preview, language]);

  const displayEpisodes = youtubeVideos;

  return (
    <section className="episodes-section" id="episodes">
      <div className="section-header">
        <h2 className="section-title">{t.episodesGrid.latestTitle} <span className="text-gradient">{t.episodesGrid.latestSubtitle}</span></h2>
        {preview && <a href="/episodes" className="view-all">{t.episodesGrid.viewAll}</a>}
      </div>

      <div className="episodes-grid">
        {loading ? (
          <div className="loading-state">
            <Loader2 className="animate-spin" size={48} />
            <p>Loading episodes...</p>
          </div>
        ) : (
          displayEpisodes.map(ep => (
            <div key={ep.id} className="episode-card glass-panel" onClick={() => ep.link !== '#' && window.open(ep.link, '_blank')}>
              <div className="card-image-wrapper">
                <img src={ep.thumbnail} alt={ep.title} className="card-image" />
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
                <h3 className="card-title">{ep.title}</h3>
                <p className="card-desc">{ep.description}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default EpisodeGrid;
