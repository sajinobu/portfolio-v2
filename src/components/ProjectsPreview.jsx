// src/components/ProjectsPreview.jsx
import { softwareProjects } from '../data/softwareProjects';
import { videoProjects } from '../data/videoProjects';

const ProjectsPreview = ({ onNavigate, onOpenVideo, onOpenSoftware }) => {
  const featuredSoftware = softwareProjects.slice(0, 3);
  const featuredVideos = [
    videoProjects.find((p) => p.id === 'green-sahara') || videoProjects[0],
    videoProjects.find((p) => p.id === 'akon') || videoProjects[1],
    videoProjects.find((p) => p.id === 'anker-maggo') || videoProjects[3],
  ];

  return (
    <section id="projects" className="py-14 lg:py-20 border-t border-light-border dark:border-dark-border transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-2">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-light-text dark:text-dark-text transition-colors">
            Featured Projects.
          </h2>
          <div className="flex-grow h-px bg-light-border dark:bg-dark-border max-w-xs transition-colors"></div>
        </div>
        
        <p className="font-sans text-xs md:text-sm text-light-muted dark:text-dark-muted max-w-2xl mb-8">
          Explore my production software engineering builds and short-form video editing work. Click into each discipline for the full catalog.
        </p>

        {/* 2-Column Portal Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* ========================================================================= */}
          {/* PORTAL 1: SOFTWARE DEVELOPMENT                                            */}
          {/* ========================================================================= */}
          <div className="rounded-xl p-5 md:p-6 border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card hover:border-brand-green/50 transition-all duration-300 flex flex-col justify-between group shadow-sm">
            <div>
              {/* Header Badge */}
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs uppercase tracking-wider text-brand-green font-semibold">
                  Software Engineering
                </span>
                <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-brand-green/10 text-brand-green border border-brand-green/20">
                  {softwareProjects.length} Projects
                </span>
              </div>

              {/* Title */}
              <h3 className="font-display text-xl md:text-2xl font-bold text-light-text dark:text-dark-text mb-2 group-hover:text-brand-green transition-colors">
                Full-Stack & Intelligent Systems
              </h3>

              <p className="font-sans text-xs sm:text-sm text-light-muted dark:text-dark-muted leading-relaxed mb-5">
                Web platforms, AI computer vision systems, and mobile applications built with ReactJS, Python, Kotlin, and Firebase.
              </p>

              {/* Mini Preview Highlights */}
              <div className="space-y-2.5 mb-6">
                {featuredSoftware.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => onOpenSoftware && onOpenSoftware(item)}
                    className="p-3 rounded-lg border border-light-border/60 dark:border-dark-border/60 bg-light-bg dark:bg-dark-bg/60 flex items-center justify-between gap-3 cursor-pointer hover:border-brand-green/50 dark:hover:border-brand-green/50 transition-all duration-200 group/item"
                    title={`View ${item.title} multi-page overview`}
                  >
                    <div>
                      <h4 className="font-display text-xs md:text-sm font-bold text-light-text dark:text-dark-text group-hover/item:text-brand-green transition-colors">
                        {item.title}
                      </h4>
                      <p className="font-sans text-[11px] text-light-muted dark:text-dark-muted line-clamp-1">
                        {item.role}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1 justify-end">
                      {item.techStack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-light-card dark:bg-dark-card text-light-muted dark:text-dark-muted border border-light-border dark:border-dark-border"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Button */}
            <button
              onClick={() => onNavigate('software')}
              className="w-full py-2.5 px-4 rounded-lg font-mono text-xs font-semibold border border-brand-green/50 text-brand-green hover:bg-brand-green hover:text-dark-bg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-sm"
            >
              <span>Explore All Software Projects ({softwareProjects.length})</span>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>

          {/* ========================================================================= */}
          {/* PORTAL 2: VIDEO EDITING & MOTION                                          */}
          {/* ========================================================================= */}
          <div className="rounded-xl p-5 md:p-6 border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card hover:border-brand-green/50 transition-all duration-300 flex flex-col justify-between group shadow-sm">
            <div>
              {/* Header Badge */}
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs uppercase tracking-wider text-brand-green font-semibold">
                  Video Editing & Motion
                </span>
                <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-brand-green/10 text-brand-green border border-brand-green/20">
                  {videoProjects.length} Studies
                </span>
              </div>

              {/* Title */}
              <h3 className="font-display text-xl md:text-2xl font-bold text-light-text dark:text-dark-text mb-2 group-hover:text-brand-green transition-colors">
                Short-Form, Clips & Motion
              </h3>

              <p className="font-sans text-xs sm:text-sm text-light-muted dark:text-dark-muted leading-relaxed mb-5">
                Animated documentary shorts, podcast clipping, promotional reels, and AI UGC studies created with CapCut, Remotion, and Antigravity.
              </p>

              {/* Mini Video Thumbnails Preview */}
              <div className="grid grid-cols-3 gap-2.5 mb-6">
                {featuredVideos.map((video) => (
                  <div
                    key={video.id}
                    onClick={() => onOpenVideo && onOpenVideo(video)}
                    className="relative rounded-lg overflow-hidden bg-black aspect-[9/13] border border-light-border/60 dark:border-dark-border/60 group/card cursor-pointer"
                    title={`Watch ${video.title}`}
                  >
                    <img
                      src={`/media/${video.id}.jpg`}
                      alt={video.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover/card:bg-black/20 transition-colors flex items-center justify-center">
                      <div className="w-8 h-8 rounded-full bg-brand-green text-dark-bg flex items-center justify-center shadow-md group-hover/card:scale-110 transition-transform">
                        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M7 5.5v13l11-6.5z" />
                        </svg>
                      </div>
                    </div>
                    {/* Category badge */}
                    <span className="absolute top-1.5 left-1.5 font-mono text-[7.5px] text-brand-green bg-black/85 px-1.5 py-0.5 rounded border border-brand-green/20 backdrop-blur-xs">
                      {video.category}
                    </span>
                    <span className="absolute bottom-1 left-1 right-1 text-center font-mono text-[8.5px] text-white bg-black/80 px-1 py-0.5 rounded truncate">
                      {video.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Button */}
            <button
              onClick={() => onNavigate('videos')}
              className="w-full py-2.5 px-4 rounded-lg font-mono text-xs font-semibold border border-brand-green/50 text-brand-green hover:bg-brand-green hover:text-dark-bg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-sm"
            >
              <span>Explore All Video Projects ({videoProjects.length})</span>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ProjectsPreview;
