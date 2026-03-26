import Hero from '../components/Hero';
import EpisodeGrid from '../components/EpisodeGrid';
import Host from '../components/Host';
import Subscribe from '../components/Subscribe';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const Home = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      setTimeout(() => {
        const element = document.getElementById(location.hash.substring(1));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <div className="page-fade-enter-active">
      <Hero />
      <EpisodeGrid preview />
      <Host />
      <Subscribe />
    </div>
  );
};

export default Home;
