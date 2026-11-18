// src/components/Projects.jsx
import { useState } from 'react';
import { videoProjects, videoCategories } from '../data/videoProjects';

const softwareProjects = [
  {
    id: 1,
    title: 'NeuraSense',
    role: 'Full-Stack Developer & AI Engineer',
    description: 'A real-time traffic monitoring system engineered to analyze vehicle flow. Improved automated traffic data extraction accuracy using advanced object detection models.',
    techStack: ['ReactJS', 'Python', 'YOLOv8', 'OpenCV'],
    links: [
      { label: 'Live Demo', url: 'https://neurasense-web.vercel.app/dashboard' }
    ]
  },
  {
    id: 2,
    title: 'Clocket',
    role: 'Full Stack Developer',
    description: 'A real-time attendance portal built to modernize workforce monitoring. Streamlined employee time-tracking workflows through secure database integration and a responsive UI.',
    techStack: ['ReactJS', 'Firebase', 'Figma'],
    links: [
      { label: 'Admin Demo (PDF)', url: '/Clocket Admin.pdf' },
      { label: 'Employee Demo (PDF)', url: '/Clocket Employee.pdf' }
    ]
  },
  {
    id: 3,
    title: 'AbangPH',
    role: 'Full-Stack Developer',
    award: '🏆 2nd Place, Best Thesis',
    description: 'A real-time e-jeepney tracking application built to assist commuter navigation. Integrated live location updates and dynamic route displays to map vehicle movements, providing users with accurate transit data.',
    techStack: ['Kotlin', 'Jetpack Compose', 'Firebase', 'Google Maps API'],
    links: [
      { label: 'Video Demo', url: 'https://youtu.be/aQnoV9TrqbM?si=6crQcw4f791iITBt' }
    ]
  },
  {
    id: 4,
    title: 'MetroRun',
    role: 'Game Developer & Team Leader',
    description: 'A stylized 3D endless runner game set in Metro Manila. Engineered custom game mechanics, responsive lane-switching logic.',
    techStack: ['Unity', 'C#', '3D Modeling'],
    links: []
  },
  {
    id: 5,
    title: 'Concor',
    role: 'Frontend Developer & Team Leader',
    description: 'A responsive, frontend-only e-commerce web application. Designed and engineered the user interface with a focus on modern layouts, seamless product browsing, and an intuitive cart experience.',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    links: []
  },
  {
    id: 6,
    title: 'RFID Attendance System',
    role: 'Hardware/Software Engineer',
    description: 'An automated attendance tracking system engineered using RFID technology. Bridged hardware and software by syncing physical card scans with a robust backend database to log real-time entry and exit data.',
    techStack: ['Arduino', 'MySQL', 'C++'],
    links: [
      { label: 'Video Demo', url: 'https://youtu.be/x6kIVUEeyDc?si=NGomdqSAOwAXs454' }
    ]
  },
  {
    id: 7,
    title: 'F1 Telemetry Dashboard',
    role: 'Frontend Developer',
    award: '🚧 In Development',
    description: 'A data visualization platform designed to display live race analytics. Currently mapping out API endpoints to ingest and render real-time driver telemetry, lap times, and track positioning data.',
    techStack: ['ReactJS', 'OpenF1 API', 'Data Visualization'],
    links: []
  }
];

const formatDuration = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = String(seconds % 60).padStart(2, '0');
  return `${mins}:${secs}`;
};

const Projects = ({ activeTab, onTabChange, selectedVideo, onSelectVideo }) => {
  const [activeVideoCategory, setActiveVideoCategory] = useState('All');

  const filteredVideos = activeVideoCategory === 'All'
    ? videoProjects
    : videoProjects.filter((p) => p.category === activeVideoCategory);

  return (
    <section id="projects" className="py-20 lg:py-32 border-t border-light-border dark:border-dark-border transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-4 mb-3">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-light-text dark:text-dark-text transition-colors">
                Featured Work.
              </h2>
              <div className="flex-grow h-px bg-light-border dark:bg-dark-border max-w-xs transition-colors"></div>
            </div>
            <p className="font-sans text-sm md:text-base text-light-muted dark:text-dark-muted max-w-2xl">
              {activeTab === 'dev'
                ? 'Production-grade web applications, computer vision systems, mobile platforms, and interactive software.'
                : 'A curated collection of short-form promotional edits, podcast clipping, kinetic typography, and motion design studies.'}
            </p>
          </div>

          {/* Primary Tab Switcher */}
          <div className="inline-flex p-1 rounded-lg bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border self-start md:self-end">
            <button
              onClick={() => onTabChange('dev')}
              className={`flex items-center gap-2 px-4 py-2 rounded-md font-mono text-xs md:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeTab === 'dev'
                  ? 'bg-brand-green text-dark-bg shadow-sm'
                  : 'text-light-muted dark:text-dark-muted hover:text-brand-green'
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
              <span>Software</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                activeTab === 'dev' ? 'bg-dark-bg/20 text-dark-bg' : 'bg-light-bg dark:bg-dark-bg text-light-muted dark:text-dark-muted'
              }`}>
                {softwareProjects.length}
              </span>
            </button>

            <button
              onClick={() => onTabChange('video')}
              className={`flex items-center gap-2 px-4 py-2 rounded-md font-mono text-xs md:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeTab === 'video'
                  ? 'bg-brand-green text-dark-bg shadow-sm'
                  : 'text-light-muted dark:text-dark-muted hover:text-brand-green'
              }`}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
              <span>Video & Motion</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                activeTab === 'video' ? 'bg-dark-bg/20 text-dark-bg' : 'bg-light-bg dark:bg-dark-bg text-light-muted dark:text-dark-muted'
              }`}>
                {videoProjects.length}
              </span>
            </button>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* TAB 1: SOFTWARE DEVELOPMENT PROJECTS                                      */}
        {/* ========================================================================= */}
        {activeTab === 'dev' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {softwareProjects.map((project) => (
              <div 
                key={project.id} 
                className="rounded-lg p-6 flex flex-col h-full transition-colors duration-300 border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card hover:border-brand-green/50 dark:hover:border-brand-green/50"
              >
                <div className="mb-4">
                  <h3 className="font-display text-2xl font-bold text-light-text dark:text-dark-text transition-colors mb-2">
                    {project.title}
                  </h3>
                  <p className="font-mono text-sm text-brand-green">{project.role}</p>
                  {project.award && (
                    <p className="font-sans text-xs text-yellow-600 dark:text-yellow-400 font-medium mt-2 transition-colors">
                      {project.award}
                    </p>
                  )}
                </div>

                {/* Description */}
                <p className="font-sans text-light-muted dark:text-dark-muted text-sm leading-relaxed mb-6 transition-colors">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.techStack.map((tech) => (
                    <span 
                      key={tech} 
                      className="font-mono text-xs px-2 py-1 rounded transition-colors text-light-muted dark:text-dark-muted bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                {project.links && project.links.length > 0 && (
                  <div className="mt-auto flex flex-wrap gap-3 justify-end">
                    {project.links.map((link, idx) => (
                      <a 
                        key={idx}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-mono font-medium px-4 py-1.5 rounded border transition-all duration-300 border-brand-green/50 text-brand-green hover:bg-brand-green hover:text-dark-bg dark:hover:text-dark-bg shadow-sm"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 2: VIDEO EDITING & MOTION PROJECTS                                    */}
        {/* ========================================================================= */}
        {activeTab === 'video' && (
          <div>
            {/* Sub-Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2 mb-10" role="tablist" aria-label="Filter video categories">
              {videoCategories.map((cat) => {
                const count = cat === 'All'
                  ? videoProjects.length
                  : videoProjects.filter((p) => p.category === cat).length;
                const isActive = activeVideoCategory === cat;

                return (
                  <button
                    key={cat}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveVideoCategory(cat)}
                    className={`flex items-center gap-2 px-3.5 py-1.5 rounded-md font-mono text-xs md:text-sm font-medium transition-all duration-200 cursor-pointer ${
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

            {/* Video Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredVideos.map((project) => {
                return (
                  <div
                    key={project.id}
                    className="rounded-lg p-4 flex flex-col h-full transition-all duration-300 border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card hover:border-brand-green/50 group"
                  >
                    {/* Thumbnail / Cover */}
                    <div
                      onClick={() => onSelectVideo(project)}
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
                        <div className="w-12 h-12 rounded-full bg-brand-green text-dark-bg flex items-center justify-center transform scale-90 opacity-90 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300 shadow-lg">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M7 5.5v13l11-6.5z" />
                          </svg>
                        </div>
                      </div>

                      {/* Duration Badge */}
                      <span className="absolute bottom-2.5 right-2.5 font-mono text-[11px] font-medium bg-black/75 backdrop-blur-sm text-white px-2 py-0.5 rounded border border-white/10">
                        {formatDuration(project.duration)}
                      </span>

                      {/* Landscape indicator */}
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
                        onClick={() => onSelectVideo(project)}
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
                        onClick={() => onSelectVideo(project)}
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
        )}

      </div>

      {/* ========================================================================= */}
      {/* GLOBAL VIDEO PLAYER MODAL                                                 */}
      {/* ========================================================================= */}
      {selectedVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-video-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/85 backdrop-blur-md transition-opacity animate-in fade-in duration-200"
          onClick={(e) => {
            if (e.target === e.currentTarget) onSelectVideo(null);
          }}
        >
          <div
            className={`relative w-full bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border rounded-xl shadow-2xl overflow-hidden flex flex-col ${
              selectedVideo.landscape
                ? 'max-w-3xl max-h-[92vh]'
                : 'max-w-4xl max-h-[90vh] md:flex-row'
            }`}
          >
            {/* Close Button */}
            <button
              onClick={() => onSelectVideo(null)}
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
                selectedVideo.landscape
                  ? 'w-full aspect-video max-h-[55vh]'
                  : 'w-full md:w-[48%] flex-shrink-0 bg-black flex items-center justify-center p-2 md:p-0'
              }`}
            >
              <video
                src={`/media/${selectedVideo.id}.mp4`}
                poster={`/media/${selectedVideo.id}.jpg`}
                controls
                controlsList="nodownload"
                onContextMenu={(e) => e.preventDefault()}
                autoPlay
                playsInline
                preload="metadata"
                className={`w-full object-contain ${
                  selectedVideo.landscape ? 'max-h-[55vh]' : 'max-h-[55vh] md:max-h-[80vh]'
                }`}
              >
                Your browser does not support the video tag.
              </video>
            </div>

            {/* Project Details */}
            <div
              className={`p-6 md:p-8 flex flex-col justify-between overflow-y-auto ${
                selectedVideo.landscape ? 'w-full' : 'w-full md:w-[52%]'
              }`}
            >
              <div>
                {/* Category & Duration */}
                <div className="flex items-center justify-between font-mono text-xs text-brand-green mb-2 pr-10">
                  <span className="uppercase tracking-wider font-semibold">
                    Portfolio Study · {selectedVideo.category}
                  </span>
                  <span className="bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border px-2 py-0.5 rounded text-light-muted dark:text-dark-muted">
                    {formatDuration(selectedVideo.duration)}
                  </span>
                </div>

                {/* Title */}
                <h3 id="modal-video-title" className="font-display text-2xl md:text-3xl font-bold text-light-text dark:text-dark-text mb-1">
                  {selectedVideo.title}
                </h3>

                {/* Subtitle */}
                <p className="font-sans text-sm text-light-muted dark:text-dark-muted mb-4 font-medium">
                  {selectedVideo.subtitle}
                </p>

                {/* Description */}
                <p className="font-sans text-sm md:text-base leading-relaxed text-light-text/90 dark:text-dark-text/90 mb-6">
                  {selectedVideo.description}
                </p>

                {/* Techniques */}
                <div className="mb-6">
                  <span className="font-mono text-xs text-light-muted dark:text-dark-muted block mb-2 font-medium">
                    Techniques & Highlights:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {selectedVideo.techniques.map((t) => (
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
                  {selectedVideo.note}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};

export default Projects;
