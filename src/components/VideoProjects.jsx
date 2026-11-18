// src/components/VideoProjects.jsx
import { useState, useEffect, useRef } from 'react';
import { videoProjects, videoCategories } from '../data/videoProjects';

const formatDuration = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = String(seconds % 60).padStart(2, '0');
  return `${mins}:${secs}`;
};

const VideoProjects = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const videoRef = useRef(null);

  // Filter projects based on selected category
  const filteredProjects = activeCategory === 'All'
    ? videoProjects
    : videoProjects.filter((p) => p.category === activeCategory);

  // Close modal on Escape key and lock body scroll
  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="video-projects" className="py-20 lg:py-32 border-t border-light-border dark:border-dark-border transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-4 mb-3">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-light-text dark:text-dark-text transition-colors">
                Video Editing & Motion.
              </h2>
              <div className="flex-grow h-px bg-light-border dark:bg-dark-border max-w-xs transition-colors"></div>
            </div>
            <p className="font-sans text-sm md:text-base text-light-muted dark:text-dark-muted max-w-2xl">
              A curated collection of short-form promotional edits, podcast clipping, kinetic typography, and motion design studies.
            </p>
          </div>

          <span className="font-mono text-xs text-brand-green bg-brand-green/10 border border-brand-green/20 px-3 py-1.5 rounded-full self-start md:self-end">
            {filteredProjects.length} {filteredProjects.length === 1 ? 'Project' : 'Projects'}
          </span>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-10" role="tablist" aria-label="Filter video projects">
          {videoCategories.map((cat) => {
            const count = cat === 'All'
              ? videoProjects.length
              : videoProjects.filter((p) => p.category === cat).length;
            const isActive = activeCategory === cat;

            return (
              <button
                key={cat}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat)}
                className={`flex items-center gap-2 px-4 py-2 rounded-md font-mono text-xs md:text-sm font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-brand-green text-dark-bg font-semibold shadow-sm'
                    : 'bg-light-card dark:bg-dark-card text-light-muted dark:text-dark-muted border border-light-border dark:border-dark-border hover:border-brand-green/50 hover:text-brand-green'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    isActive
                      ? 'bg-dark-bg/20 text-dark-bg'
                      : 'bg-light-bg dark:bg-dark-bg text-light-muted dark:text-dark-muted'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProjects.map((project) => {
            return (
              <div
                key={project.id}
                className="rounded-lg p-4 flex flex-col h-full transition-all duration-300 border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card hover:border-brand-green/50 group"
              >
                {/* Thumbnail / Cover */}
                <div
                  onClick={() => setSelectedProject(project)}
                  className="relative overflow-hidden rounded-md bg-black mb-4 cursor-pointer aspect-[9/13] group-hover:shadow-md transition-all duration-300"
                >
                  <img
                    src={`/media/${project.id}.jpg`}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

                  {/* Play Button Indicator */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-brand-green/90 text-dark-bg flex items-center justify-center transform scale-90 opacity-80 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300 shadow-lg">
                      <svg className="w-5 h-5 translate-x-0.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>

                  {/* Duration Badge */}
                  <span className="absolute bottom-2.5 right-2.5 font-mono text-[11px] font-medium bg-black/75 backdrop-blur-sm text-white px-2 py-0.5 rounded border border-white/10">
                    {formatDuration(project.duration)}
                  </span>

                  {/* Landscape indicator if applicable */}
                  {project.landscape && (
                    <span className="absolute top-2.5 left-2.5 font-mono text-[10px] font-medium bg-brand-green text-dark-bg px-2 py-0.5 rounded font-semibold">
                      16:9
                    </span>
                  )}
                </div>

                {/* Card Content */}
                <div className="flex flex-col flex-grow">
                  {/* Meta: Category */}
                  <div className="flex items-center justify-between font-mono text-[11px] text-brand-green mb-1.5">
                    <span className="uppercase tracking-wider font-semibold">{project.category}</span>
                  </div>

                  {/* Title */}
                  <h3
                    onClick={() => setSelectedProject(project)}
                    className="font-display text-lg font-bold text-light-text dark:text-dark-text group-hover:text-brand-green transition-colors cursor-pointer mb-1"
                  >
                    {project.title}
                  </h3>

                  {/* Subtitle */}
                  <p className="font-sans text-xs text-light-muted dark:text-dark-muted mb-3">
                    {project.subtitle}
                  </p>

                  {/* Description snippet */}
                  <p className="font-sans text-xs text-light-muted dark:text-dark-muted leading-relaxed mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Techniques Tags */}
                  <div className="mt-auto pt-3 border-t border-light-border/50 dark:border-dark-border/50 flex flex-wrap gap-1.5">
                    {project.techniques.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[10px] px-2 py-0.5 rounded text-light-muted dark:text-dark-muted bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Watch Button */}
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="mt-4 w-full text-xs font-mono font-medium py-2 rounded border transition-all duration-300 border-brand-green/50 text-brand-green hover:bg-brand-green hover:text-dark-bg flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                    Watch Video
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Video Player Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-video-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/85 backdrop-blur-md transition-opacity animate-in fade-in duration-200"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProject(null);
          }}
        >
          <div
            className={`relative w-full bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border rounded-xl shadow-2xl overflow-hidden flex flex-col ${
              selectedProject.landscape
                ? 'max-w-3xl max-h-[92vh]'
                : 'max-w-4xl max-h-[90vh] md:flex-row'
            }`}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-3 right-3 z-30 p-2 rounded-full bg-black/60 text-white hover:bg-brand-green hover:text-dark-bg transition-colors cursor-pointer"
              aria-label="Close video player"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Media Player Container */}
            <div
              className={`bg-black flex items-center justify-center ${
                selectedProject.landscape
                  ? 'w-full aspect-video max-h-[55vh]'
                  : 'w-full md:w-[48%] flex-shrink-0 bg-black flex items-center justify-center p-2 md:p-0'
              }`}
            >
              <video
                ref={videoRef}
                src={`/media/${selectedProject.id}.mp4`}
                poster={`/media/${selectedProject.id}.jpg`}
                controls
                controlsList="nodownload"
                onContextMenu={(e) => e.preventDefault()}
                autoPlay
                playsInline
                preload="metadata"
                className={`w-full object-contain ${
                  selectedProject.landscape ? 'max-h-[55vh]' : 'max-h-[55vh] md:max-h-[80vh]'
                }`}
              >
                Your browser does not support the video tag.
              </video>
            </div>

            {/* Project Details */}
            <div
              className={`p-6 md:p-8 flex flex-col justify-between overflow-y-auto ${
                selectedProject.landscape ? 'w-full' : 'w-full md:w-[52%]'
              }`}
            >
              <div>
                {/* Category & Duration */}
                <div className="flex items-center justify-between font-mono text-xs text-brand-green mb-2 pr-10">
                  <span className="uppercase tracking-wider font-semibold">
                    Portfolio Study · {selectedProject.category}
                  </span>
                  <span className="bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border px-2 py-0.5 rounded text-light-muted dark:text-dark-muted">
                    {formatDuration(selectedProject.duration)}
                  </span>
                </div>

                {/* Title */}
                <h3 id="modal-video-title" className="font-display text-2xl md:text-3xl font-bold text-light-text dark:text-dark-text mb-1">
                  {selectedProject.title}
                </h3>

                {/* Subtitle */}
                <p className="font-sans text-sm text-light-muted dark:text-dark-muted mb-4 font-medium">
                  {selectedProject.subtitle}
                </p>

                {/* Description */}
                <p className="font-sans text-sm md:text-base leading-relaxed text-light-text/90 dark:text-dark-text/90 mb-6">
                  {selectedProject.description}
                </p>

                {/* Techniques */}
                <div className="mb-6">
                  <span className="font-mono text-xs text-light-muted dark:text-dark-muted block mb-2 font-medium">
                    Techniques & Highlights:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.techniques.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-xs px-2.5 py-1 rounded bg-light-bg dark:bg-dark-bg text-brand-green border border-brand-green/30"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Study Note / Disclaimer */}
              <div className="pt-4 border-t border-light-border dark:border-dark-border">
                <p className="font-sans text-xs italic text-light-muted dark:text-dark-muted">
                  {selectedProject.note}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default VideoProjects;
