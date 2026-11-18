// src/pages/SoftwarePage.jsx
import { softwareProjects } from '../data/softwareProjects';

const SoftwarePage = ({ onBack }) => {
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
              Production-grade web applications, computer vision systems, mobile platforms, and AI tools built with ReactJS, Python, Kotlin, and Firebase.
            </p>
          </div>

          <span className="font-mono text-xs text-brand-green bg-brand-green/10 border border-brand-green/20 px-2.5 py-1 rounded-full self-start md:self-end">
            {softwareProjects.length} Projects
          </span>
        </div>

        {/* 4 Cards Per Row Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {softwareProjects.map((project) => (
            <div 
              key={project.id} 
              className="rounded-lg p-5 flex flex-col h-full transition-all duration-300 border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card hover:border-brand-green/50 dark:hover:border-brand-green/50 shadow-sm"
            >
              <div className="mb-3">
                <h2 className="font-display text-lg font-bold text-light-text dark:text-dark-text transition-colors mb-1">
                  {project.title}
                </h2>
                <p className="font-mono text-xs text-brand-green">{project.role}</p>
                {project.award && (
                  <p className="font-sans text-[11px] text-yellow-600 dark:text-yellow-400 font-medium mt-1 transition-colors">
                    {project.award}
                  </p>
                )}
              </div>

              {/* Description */}
              <p className="font-sans text-light-muted dark:text-dark-muted text-xs leading-relaxed mb-4 transition-colors">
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

              {/* Buttons */}
              {project.links && project.links.length > 0 && (
                <div className="mt-auto flex flex-wrap gap-2 justify-end pt-2 border-t border-light-border/40 dark:border-dark-border/40">
                  {project.links.map((link, idx) => (
                    <a 
                      key={idx}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[11px] font-mono font-medium px-3 py-1 rounded border transition-all duration-300 border-brand-green/50 text-brand-green hover:bg-brand-green hover:text-dark-bg dark:hover:text-dark-bg shadow-sm"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default SoftwarePage;
