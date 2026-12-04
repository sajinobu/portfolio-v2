// src/App.jsx
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import ProjectsPreview from './components/ProjectsPreview';
import Skills from './components/Skills';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';
import SoftwarePage from './pages/SoftwarePage';
import VideosPage from './pages/VideosPage';
import VideoModal from './components/VideoModal';
import SoftwareModal from './components/SoftwareModal';

function App() {
  const [currentView, setCurrentView] = useState(() => {
    const path = window.location.pathname;
    const hash = window.location.hash;
    if (path.includes('software') || hash.includes('software')) return 'software';
    if (path.includes('videos') || hash.includes('videos')) return 'videos';
    return 'home';
  });

  const [selectedVideo, setSelectedVideo] = useState(null);
  const [selectedSoftware, setSelectedSoftware] = useState(null);

  // Sync with browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      const hash = window.location.hash;
      if (path.includes('software') || hash.includes('software')) {
        setCurrentView('software');
      } else if (path.includes('videos') || hash.includes('videos')) {
        setCurrentView('videos');
      } else {
        setCurrentView('home');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Lock body scroll when either video or software modal is open
  useEffect(() => {
    if (!selectedVideo && !selectedSoftware) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedVideo(null);
        setSelectedSoftware(null);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedVideo, selectedSoftware]);

  const navigateTo = (view, targetSection) => {
    setCurrentView(view);
    const targetUrl = view === 'home' ? '/' : `/${view}`;
    window.history.pushState({}, '', targetUrl);

    if (view === 'home' && targetSection) {
      setTimeout(() => {
        const el = document.getElementById(targetSection);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen font-sans transition-colors duration-300 bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text selection:bg-brand-green selection:text-light-bg dark:selection:text-dark-bg">
      <CustomCursor />
      <Navbar currentView={currentView} onNavigate={navigateTo} />
      
      <main>
        {currentView === 'home' && (
          <>
            <Hero onOpenVideo={setSelectedVideo} />
            <Experience />
            <ProjectsPreview 
              onNavigate={navigateTo} 
              onOpenVideo={setSelectedVideo} 
              onOpenSoftware={setSelectedSoftware}
            />
            <Skills />
            <Contact />
          </>
        )}

        {currentView === 'software' && (
          <SoftwarePage 
            onBack={() => navigateTo('home', 'projects')} 
            onOpenSoftware={setSelectedSoftware}
          />
        )}

        {currentView === 'videos' && (
          <VideosPage 
            onBack={() => navigateTo('home', 'projects')} 
            onOpenVideo={setSelectedVideo}
          />
        )}
      </main>

      {/* Global Video Modal */}
      <VideoModal 
        project={selectedVideo} 
        onClose={() => setSelectedVideo(null)} 
      />

      {/* Global Software Modal */}
      <SoftwareModal 
        project={selectedSoftware} 
        onClose={() => setSelectedSoftware(null)} 
      />
    </div>
  );
}

export default App;
