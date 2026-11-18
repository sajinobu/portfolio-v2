// src/components/Navbar.jsx
import { useState, useEffect } from 'react';

const Navbar = ({ currentView, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  
  // 1. Theme State (Defaults to dark mode)
  const [isDarkMode, setIsDarkMode] = useState(true);

  // 2. Apply the 'dark' class to the HTML tag whenever the state changes
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  // Scroll Spy Logic (only active on home page)
  useEffect(() => {
    if (currentView !== 'home') {
      setActiveSection('');
      return;
    }

    const handleScroll = () => {
      // 1. If at or near the bottom of the page, activate Contact (last section)
      const isAtBottom =
        window.innerHeight + Math.ceil(window.scrollY) >=
        document.documentElement.scrollHeight - 80;

      if (isAtBottom) {
        setActiveSection('contact');
        return;
      }

      // 2. Otherwise determine which section is in the viewport focal zone (just below the 80px navbar)
      const focalPoint = 140;
      for (const link of navLinks) {
        const sectionId = link.href.substring(1);
        const section = document.getElementById(sectionId);

        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= focalPoint && rect.bottom > focalPoint) {
            setActiveSection(sectionId);
            return;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentView]);

  const handleLinkClick = (e, link) => {
    setIsOpen(false);
    setActiveSection(link.href.substring(1));
    if (currentView !== 'home') {
      e.preventDefault();
      onNavigate('home', link.href.substring(1));
    }
  };

  const handleLogoClick = (e) => {
    if (currentView !== 'home') {
      e.preventDefault();
      onNavigate('home', 'about');
    }
  };

  return (
    <nav className="fixed w-full top-0 z-50 transition-all duration-300 backdrop-blur-md bg-light-bg/80 dark:bg-dark-bg/80 border-b border-light-border dark:border-dark-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo / Brand Name (Matching Image 4) */}
          <div className="flex-shrink-0">
            <a
              href="#about"
              onClick={handleLogoClick}
              className="flex items-center gap-3.5 group cursor-pointer"
            >
              <span className="font-mono text-xl font-bold tracking-tighter">
                <span className="text-light-text dark:text-dark-text">&lt;</span>
                <span className="text-brand-green">JS</span>
                <span className="text-light-text dark:text-dark-text">/&gt;</span>
              </span>
              <div className="h-7 w-px bg-light-border dark:bg-dark-border"></div>
              <div className="flex flex-col text-left">
                <span className="font-sans text-[11px] font-bold tracking-wider text-light-text dark:text-dark-text leading-tight group-hover:text-brand-green transition-colors">
                  JENNELLE SALVA
                </span>
                <span className="font-mono text-[8px] font-medium tracking-widest text-light-muted dark:text-dark-muted leading-tight">
                  DEVELOPER & VIDEO EDITOR
                </span>
              </div>
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-6">
              {navLinks.map((link) => {
                const sectionId = link.href.substring(1);
                const isActive = currentView === 'home' && activeSection === sectionId;

                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link)}
                    className={`font-sans text-sm font-medium transition-colors duration-200 cursor-pointer ${
                      isActive 
                        ? 'text-brand-green' 
                        : 'text-dark-muted hover:text-brand-green'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
              
              {/* Theme Toggle Button (Desktop) */}
              <button 
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="text-dark-muted hover:text-brand-green transition-colors p-2 cursor-pointer"
                aria-label="Toggle Theme"
              >
                {isDarkMode ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
                )}
              </button>

              <a
                href="/Resume.pdf" 
                target="_blank"
                rel="noreferrer"
                className="font-mono text-xs font-bold text-brand-green border border-brand-green px-4 py-2 rounded hover:bg-brand-green/10 transition-colors duration-200"
              >
                Resume
              </a>
            </div>
          </div>

          {/* Mobile Actions (Toggle + Hamburger) */}
          <div className="md:hidden flex items-center gap-4">
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="text-dark-muted hover:text-brand-green transition-colors"
            >
              {isDarkMode ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
              )}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-dark-muted hover:text-brand-green focus:outline-none cursor-pointer"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden border-b transition-colors duration-300 bg-light-bg dark:bg-dark-bg border-light-border dark:border-dark-border">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => {
              const sectionId = link.href.substring(1);
              const isActive = currentView === 'home' && activeSection === sectionId;

              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`block px-3 py-2 font-sans text-base font-medium rounded-md transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? 'text-brand-green bg-brand-green/10'
                      : 'text-dark-muted hover:text-brand-green hover:bg-dark-card'
                  }`}
                  onClick={(e) => handleLinkClick(e, link)}
                >
                  {link.name}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
