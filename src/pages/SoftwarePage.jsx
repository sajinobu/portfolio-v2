// src/pages/SoftwarePage.jsx
import { softwareProjects } from '../data/softwareProjects';

const SoftwarePage = ({ onBack, onOpenSoftware }) => {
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
                Software Projects.
              </h1>
              <div className="flex-grow h-px bg-light-border dark:bg-dark-border max-w-xs transition-colors"></div>
            </div>
            <p className="font-sans text-xs md:text-sm text-light-muted dark:text-dark-muted max-w-2xl">
              Production-grade web applications, computer vision systems, mobile platforms, and embedded architectures built with ReactJS, Python, Kotlin, and Firebase.
            </p>
          </div>

          <span className="font-mono text-xs text-brand-green bg-brand-green/10 border border-brand-green/20 px-2.5 py-1 rounded-full self-start md:self-end">
            {softwareProjects.length} Projects
          </span>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {softwareProjects.map((project) => (
            <div 
              key={project.id} 
              className="rounded-xl p-4 flex flex-col h-full transition-all duration-300 border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card hover:border-brand-green/50 dark:hover:border-brand-green/50 shadow-sm group"
            >
              {/* Preview Thumbnail Cover */}
              <div 
                onClick={() => onOpenSoftware && onOpenSoftware(project)}
                className="relative overflow-hidden rounded-lg bg-black aspect-[16/10] mb-3.5 border border-light-border/60 dark:border-dark-border/60 cursor-pointer group/thumb"
                title={`Open ${project.title} multi-page overview`}
              >
                <img
                  src={project.pages?.[0]?.image || '/media/software-placeholder.svg'}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover/thumb:scale-105 transition-transform duration-500"
                />

                {/* Hover overlay with button */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover/thumb:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-xs">
                  <div className="px-3 py-1.5 rounded-full bg-brand-green text-dark-bg font-mono text-[11px] font-semibold flex items-center gap-1.5 shadow-lg transform translate-y-1 group-hover/thumb:translate-y-0 transition-transform">
                    <span>
                      {project.pages?.length === 1 && project.pages[0]?.youtubeId
                        ? 'View Overview (Video Demo)'
                        : `View Overview (${project.pages?.length || 3} ${(project.pages?.length || 3) === 1 ? 'Page' : 'Pages'})`}
                    </span>
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </div>
                </div>

                {/* Page count pill */}
                <span className="absolute top-2 right-2 font-mono text-[9.5px] font-semibold bg-black/80 backdrop-blur-sm text-brand-green border border-brand-green/30 px-2 py-0.5 rounded">
                  {project.pages?.length === 1 && project.pages[0]?.youtubeId
                    ? 'Video Demo'
                    : `${project.pages?.length || 3} ${(project.pages?.length || 3) === 1 ? 'Page' : 'Pages'}`}
                </span>
              </div>

              {/* Title & Role */}
              <div className="mb-2.5">
                <h2 
                  onClick={() => onOpenSoftware && onOpenSoftware(project)}
                  className="font-display text-lg font-bold text-light-text dark:text-dark-text group-hover:text-brand-green transition-colors cursor-pointer mb-0.5"
                >
                  {project.title}
                </h2>
                <p className="font-mono text-xs text-brand-green font-medium">{project.role}</p>
                {project.award && (
                  <p className="font-sans text-[11px] text-yellow-600 dark:text-yellow-400 font-semibold mt-1 transition-colors">
                    {project.award}
                  </p>
                )}
              </div>

              {/* Description */}
              <p className="font-sans text-light-muted dark:text-dark-muted text-xs leading-relaxed mb-4 transition-colors line-clamp-3">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-1.5 mb-5">
                {project.techStack.map((tech) => (
                  <span 
                    key={tech} 
                    className="font-mono text-[10px] px-2 py-0.5 rounded transition-colors text-light-muted dark:text-dark-muted bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="mt-auto flex flex-wrap gap-2 justify-between items-center pt-3 border-t border-light-border/40 dark:border-dark-border/40">
                <button
                  onClick={() => onOpenSoftware && onOpenSoftware(project)}
                  className="text-[11px] font-mono font-medium text-brand-green hover:underline cursor-pointer flex items-center gap-1"
                >
                  <span>Overview & Architecture</span>
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </button>

                <div className="flex flex-wrap gap-1.5 justify-end">
                  {project.links && project.links.map((link, idx) => (
                    <a 
                      key={idx}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[10.5px] font-mono font-medium px-2.5 py-1 rounded border transition-all duration-300 border-brand-green/40 text-brand-green hover:bg-brand-green hover:text-dark-bg shadow-sm"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default SoftwarePage;
