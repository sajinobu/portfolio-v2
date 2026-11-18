// src/pages/VideosPage.jsx
import { useState } from 'react';
import { videoProjects, videoCategories } from '../data/videoProjects';

const formatDuration = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = String(seconds % 60).padStart(2, '0');
  return `${mins}:${secs}`;
};

const VideosPage = ({ onBack, onOpenVideo }) => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredVideos = activeCategory === 'All'
    ? videoProjects
    : videoProjects.filter((p) => p.category === activeCategory);

  return (
    <div className="pt-24 pb-16 lg:pt-28 lg:pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Back Link */}
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 font-mono text-xs text-brand-green mb-6 hover:underline cursor-pointer"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Home
        </button>

        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-4 mb-2">
              <h1 className="font-display text-2xl md:text-3xl font-bold text-light-text dark:text-dark-text transition-colors">
                Video Editing & Motion.
              </h1>
              <div className="flex-grow h-px bg-light-border dark:bg-dark-border max-w-xs transition-colors"></div>
            </div>
            <p className="font-sans text-xs md:text-sm text-light-muted dark:text-dark-muted max-w-2xl">
              A curated collection of short-form promotional edits, podcast clipping, kinetic typography, and motion design studies.
            </p>
          </div>

          <span className="font-mono text-xs text-brand-green bg-brand-green/10 border border-brand-green/20 px-2.5 py-1 rounded-full self-start md:self-end">
            {filteredVideos.length} {filteredVideos.length === 1 ? 'Study' : 'Studies'}
          </span>
        </div>

        {/* Sub-Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-8" role="tablist" aria-label="Filter video categories">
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
                className={`flex items-center gap-1.5 px-3 py-1 rounded-md font-mono text-xs font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-brand-green text-dark-bg font-semibold shadow-sm'
                    : 'bg-light-card dark:bg-dark-card text-light-muted dark:text-dark-muted border border-light-border dark:border-dark-border hover:border-brand-green/50 hover:text-brand-green'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`text-[9.5px] px-1.5 py-0.5 rounded-full ${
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

        {/* Video Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredVideos.map((project) => {
            return (
              <div
                key={project.id}
                className="rounded-lg p-3.5 flex flex-col h-full transition-all duration-300 border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card hover:border-brand-green/50 group shadow-sm"
              >
                {/* Thumbnail / Cover */}
                <div
                  onClick={() => onOpenVideo(project)}
                  className="relative overflow-hidden rounded-md bg-black mb-3 cursor-pointer aspect-[9/13] group-hover:shadow-md transition-all duration-300"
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
                    <div className="w-10 h-10 rounded-full bg-brand-green text-dark-bg flex items-center justify-center transform scale-90 opacity-90 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300 shadow-lg">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M7 5.5v13l11-6.5z" />
                      </svg>
                    </div>
                  </div>

                  {/* Duration Badge */}
                  <span className="absolute bottom-2 right-2 font-mono text-[10px] font-medium bg-black/75 backdrop-blur-sm text-white px-1.5 py-0.5 rounded border border-white/10">
                    {formatDuration(project.duration)}
                  </span>

                  {/* Landscape indicator */}
                  {project.landscape && (
                    <span className="absolute top-2 left-2 font-mono text-[9px] font-medium bg-brand-green text-dark-bg px-1.5 py-0.5 rounded font-semibold">
                      16:9
                    </span>
                  )}
                </div>

                {/* Card Content */}
                <div className="flex flex-col flex-grow">
                  {/* Meta: Category */}
                  <div className="flex items-center justify-between font-mono text-[10px] text-brand-green mb-1">
                    <span className="uppercase tracking-wider font-semibold">{project.category}</span>
                  </div>

                  {/* Title */}
                  <h3
                    onClick={() => onOpenVideo(project)}
                    className="font-display text-base font-bold text-light-text dark:text-dark-text group-hover:text-brand-green transition-colors cursor-pointer mb-1"
                  >
                    {project.title}
                  </h3>

                  {/* Subtitle */}
                  <p className="font-sans text-[11px] text-light-muted dark:text-dark-muted mb-2.5">
                    {project.subtitle}
                  </p>

                  {/* Description snippet */}
                  <p className="font-sans text-[11px] text-light-muted dark:text-dark-muted leading-relaxed mb-3 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Techniques Tags */}
                  <div className="mt-auto pt-2.5 border-t border-light-border/50 dark:border-dark-border/50 flex flex-wrap gap-1">
                    {project.techniques.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[9.5px] px-1.5 py-0.5 rounded text-light-muted dark:text-dark-muted bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Watch Button */}
                  <button
                    onClick={() => onOpenVideo(project)}
                    className="mt-3 w-full text-[11px] font-mono font-medium py-1.5 rounded border transition-all duration-300 border-brand-green/50 text-brand-green hover:bg-brand-green hover:text-dark-bg flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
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
    </div>
  );
};

export default VideosPage;
