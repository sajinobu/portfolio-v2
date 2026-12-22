// src/components/SoftwareModal.jsx
import { useState, useEffect } from 'react';

const SoftwareModal = ({ project, onClose }) => {
  const [currentPage, setCurrentPage] = useState(0);

  // Reset to first page when project changes
  useEffect(() => {
    setCurrentPage(0);
  }, [project]);

  // Keyboard navigation: Escape to close, Left/Right arrows to flip pages
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        setCurrentPage((prev) => (prev > 0 ? prev - 1 : (project.pages?.length || 1) - 1));
      } else if (e.key === 'ArrowRight') {
        setCurrentPage((prev) => (prev < (project.pages?.length || 1) - 1 ? prev + 1 : 0));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const pages = project.pages || [
    {
      pageNumber: 1,
      title: 'Project Overview',
      caption: 'Main system interface and feature overview.',
      image: '/media/software-placeholder.svg',
    },
  ];

  const currentView = pages[currentPage] || pages[0];

  const handlePrev = (e) => {
    e.stopPropagation();
    setCurrentPage((prev) => (prev > 0 ? prev - 1 : pages.length - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setCurrentPage((prev) => (prev < pages.length - 1 ? prev + 1 : 0));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-software-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-6 bg-black/85 backdrop-blur-md transition-opacity animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-5xl max-h-[92vh] bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border rounded-xl shadow-2xl overflow-hidden flex flex-col lg:flex-row">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-30 p-2 rounded-full bg-black/70 text-white hover:bg-brand-green hover:text-dark-bg transition-colors cursor-pointer shadow-md"
          aria-label="Close project modal"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Left Side: Multi-Page Screenshot Stage */}
        <div className="w-full lg:w-[58%] bg-[#080d1a] border-b lg:border-b-0 lg:border-r border-light-border dark:border-dark-border flex flex-col justify-between relative group/carousel">
          
          {/* Top Carousel Bar: Page Header & Counter */}
          <div className="px-4 pr-12 lg:pr-4 py-2.5 bg-black/50 backdrop-blur-sm border-b border-white/10 flex items-center justify-between text-xs font-mono">
            <div className="flex items-center gap-2 truncate pr-2">
              <span className="w-2 h-2 rounded-full bg-brand-green"></span>
              <span className="text-brand-green font-semibold truncate">
                {currentView.title}
              </span>
            </div>
            <span className="px-2 py-0.5 rounded bg-white/10 text-white/90 text-[10.5px] font-semibold flex-shrink-0">
              {pages.length === 1 && currentView.youtubeId
                ? 'Video Demo'
                : `Page ${currentPage + 1} of ${pages.length}`}
            </span>
          </div>

          {/* Media Display Area (Video Embed or Screenshot) with Left/Right Arrows */}
          <div className="relative w-full aspect-[16/10] sm:aspect-[16/10] bg-black/60 flex items-center justify-center overflow-hidden p-2">
            {currentView.youtubeId ? (
              <iframe
                src={`https://www.youtube.com/embed/${currentView.youtubeId}?rel=0`}
                title={`${project.title} - ${currentView.title}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full rounded-md border-0"
              />
            ) : (
              <img
                src={currentView.image}
                alt={`${project.title} - ${currentView.title}`}
                className="w-full h-full object-contain rounded-md shadow-inner transition-opacity duration-300"
              />
            )}

            {/* Prev Arrow */}
            {pages.length > 1 && (
              <button
                onClick={handlePrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/70 text-white hover:bg-brand-green hover:text-dark-bg transition-all cursor-pointer opacity-80 group-hover/carousel:opacity-100 shadow-lg"
                aria-label="Previous screenshot"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            )}

            {/* Next Arrow */}
            {pages.length > 1 && (
              <button
                onClick={handleNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/70 text-white hover:bg-brand-green hover:text-dark-bg transition-all cursor-pointer opacity-80 group-hover/carousel:opacity-100 shadow-lg"
                aria-label="Next screenshot"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            )}
          </div>

          {/* Bottom Carousel Navigation: Caption + Dots */}
          <div className="p-3 bg-black/40 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="font-sans text-[11.5px] text-slate-300 line-clamp-1 text-center sm:text-left">
              {currentView.caption}
            </p>

            {/* Pagination Dots */}
            {pages.length > 1 && (
              <div className="flex items-center gap-1.5 flex-shrink-0">
                {pages.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentPage(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      currentPage === idx
                        ? 'w-5 bg-brand-green'
                        : 'w-2 bg-slate-600 hover:bg-slate-400'
                    }`}
                    aria-label={`Go to screenshot page ${idx + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Project Specification & Details */}
        <div className="w-full lg:w-[42%] p-5 sm:p-6 md:p-7 flex flex-col justify-between overflow-y-auto">
          <div>
            {/* Category / Role Badge */}
            <div className="flex items-center justify-between font-mono text-[11px] text-brand-green mb-1.5 pr-8">
              <span className="uppercase tracking-wider font-semibold">
                Software Engineering
              </span>
              <span className="px-2 py-0.5 rounded bg-brand-green/10 border border-brand-green/20">
                Study #{project.id}
              </span>
            </div>

            {/* Title */}
            <h2
              id="modal-software-title"
              className="font-display text-2xl md:text-3xl font-bold text-light-text dark:text-dark-text mb-1"
            >
              {project.title}
            </h2>

            {/* Role */}
            <p className="font-mono text-xs text-brand-green mb-1 font-medium">
              {project.role}
            </p>

            {/* Award badge if any */}
            {project.award && (
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-600 dark:text-yellow-400 font-sans text-xs font-semibold mb-3">
                <span>{project.award}</span>
              </div>
            )}

            {/* Description */}
            <p className="font-sans text-xs sm:text-sm leading-relaxed text-light-muted dark:text-dark-muted mb-4 mt-2">
              {project.description}
            </p>

            {/* Architecture Highlights / Key Features */}
            {project.features && project.features.length > 0 && (
              <div className="mb-5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-light-text dark:text-dark-text block mb-2 font-semibold">
                  Technical Architecture:
                </span>
                <ul className="space-y-1.5">
                  {project.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="font-sans text-xs text-light-muted dark:text-dark-muted flex items-start gap-2"
                    >
                      <span className="text-brand-green mt-0.5 font-bold">›</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tech Stack */}
            <div className="mb-6">
              <span className="font-mono text-[11px] uppercase tracking-wider text-light-text dark:text-dark-text block mb-2 font-semibold">
                Technologies & Tools:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[10px] px-2 py-0.5 rounded bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text border border-light-border dark:border-dark-border"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Action Links */}
          <div className="pt-4 border-t border-light-border dark:border-dark-border flex flex-wrap gap-2.5 justify-end">
            {project.links && project.links.length > 0 ? (
              project.links.map((link, idx) => (
                <a
                  key={idx}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-lg font-mono text-xs font-semibold border border-brand-green text-brand-green bg-brand-green/10 hover:bg-brand-green hover:text-dark-bg transition-all duration-300 flex items-center gap-1.5 shadow-sm"
                >
                  <span>{link.label}</span>
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              ))
            ) : (
              <span className="font-mono text-xs text-light-muted dark:text-dark-muted italic">
                Source repository private
              </span>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};

export default SoftwareModal;
