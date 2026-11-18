// src/components/Experience.jsx
import { useState } from 'react';

const Experience = () => {
  // First item open by default
  const [openIds, setOpenIds] = useState([1]);

  const toggleAccordion = (id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const experiences = [
    {
      id: 1,
      role: 'Freelance Short-Form Video Editor',
      company: 'Independent Contractor',
      duration: 'November 2026 – Present',
      description: [
        <>
          Edited high-retention promotional and short-form video content for a furniture brand, driving viewer engagement and brand awareness across social media channels.
        </>,
        <>
          Leveraged <strong className="text-light-text dark:text-dark-text font-medium">CapCut</strong>, <strong className="text-light-text dark:text-dark-text font-medium">Remotion</strong>, and <strong className="text-light-text dark:text-dark-text font-medium">Antigravity</strong> to produce dynamic cuts, animated text, sound design, and custom visual graphics.
        </>,
        <>
          Crafted compelling opening hooks, synchronized kinetic captioning, and applied tight pacing and vertical reframing (9:16) optimized for Facebook and Instagram.
        </>
      ],
      techStack: ['CapCut', 'Remotion', 'Antigravity', 'Short-Form Video', 'Motion Graphics']
    },
    {
      id: 2,
      role: 'Freelance Data Entry Specialist',
      company: 'Independent Contractor',
      duration: 'June 2026 – Present',
      description: [
        <>
          Accurately transcribe, structure, and verify records from physical and digital source files into spreadsheets with high data integrity.
        </>,
        <>
          Format and clean datasets, ensuring zero transcription discrepancies while maintaining strict client confidentiality.
        </>,
        <>
          Manage independent project schedules to consistently deliver processed documentation ahead of scheduled deadlines.
        </>
      ],
      techStack: ['Spreadsheets', 'Data Cleaning', 'Verification', 'Quality Assurance']
    },
    {
      id: 3,
      role: 'Software Engineer Intern',
      company: 'AppCase Inc.',
      duration: 'March 2026 – May 2026',
      description: [
        <>
          Developed the "NeuraSense" real-time traffic monitoring system to analyze vehicle flow, improving automated traffic data extraction accuracy utilizing <strong className="text-light-text dark:text-dark-text font-medium">Python</strong> and the <strong className="text-light-text dark:text-dark-text font-medium">YOLOv8</strong> object detection model.
        </>,
        <>
          Engineered "Clocket," a real-time attendance portal to modernize workforce monitoring, streamlining employee time-tracking workflows using <strong className="text-light-text dark:text-dark-text font-medium">ReactJS</strong> and <strong className="text-light-text dark:text-dark-text font-medium">Firebase</strong>.
        </>,
        <>
          Executed production-grade QA testing across mobile and web platforms to identify software defects, tracking issues and ensuring system stability.
        </>,
        <>
          Designed high-fidelity mockups and responsive UI components to guide development phases using <strong className="text-light-text dark:text-dark-text font-medium">Figma</strong>.
        </>
      ],
      techStack: ['ReactJS', 'Python', 'YOLOv8', 'Firebase', 'Figma']
    }
  ];

  return (
    <section id="experience" className="py-14 lg:py-20 border-t border-light-border dark:border-dark-border transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="max-w-5xl">
          
          {/* Section Header */}
          <div className="flex items-center gap-4 mb-3">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-light-text dark:text-dark-text transition-colors">
              Experience.
            </h2>
            <div className="flex-grow h-px bg-light-border dark:bg-dark-border max-w-xs transition-colors"></div>
          </div>
          <p className="font-sans text-xs md:text-sm text-light-muted dark:text-dark-muted mb-8">
            Click any role to expand and explore key responsibilities, deliverables, and toolsets.
          </p>

          {/* Accordion Container - Expanded width for single line fit */}
          <div className="space-y-3.5">
            {experiences.map((exp) => {
              const isOpen = openIds.includes(exp.id);

              return (
                <div
                  key={exp.id}
                  className={`rounded-lg border transition-all duration-300 bg-light-card dark:bg-dark-card overflow-hidden ${
                    isOpen
                      ? 'border-brand-green/60 shadow-sm'
                      : 'border-light-border dark:border-dark-border hover:border-brand-green/40'
                  }`}
                >
                  {/* Accordion Header Button */}
                  <button
                    onClick={() => toggleAccordion(exp.id)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 md:px-6 md:py-4.5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <span
                        className={`h-2 w-2 rounded-full flex-shrink-0 transition-colors ${
                          isOpen ? 'bg-brand-green' : 'bg-light-muted/40 dark:bg-dark-muted/40'
                        }`}
                      />
                      <h3 className="font-display text-sm md:text-base font-bold text-light-text dark:text-dark-text transition-colors truncate">
                        {exp.role}{' '}
                        <span className="text-brand-green font-medium">@ {exp.company}</span>
                      </h3>
                    </div>

                    <div className="flex items-center gap-3 flex-shrink-0">
                      <span className="font-mono text-[11px] md:text-xs text-brand-green bg-brand-green/10 border border-brand-green/20 px-2.5 py-0.5 rounded whitespace-nowrap">
                        {exp.duration}
                      </span>
                      <svg
                        className={`w-4 h-4 text-light-muted dark:text-dark-muted transform transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-brand-green' : ''
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </button>

                  {/* Smooth Grid Accordion Body */}
                  <div
                    className="grid transition-all duration-300 ease-in-out"
                    style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 pb-5 pt-2 md:px-6 md:pb-6 border-t border-light-border/50 dark:border-dark-border/50">
                        {/* Bullets */}
                        <ul className="space-y-2.5 mt-2">
                          {exp.description.map((item, index) => (
                            <li
                              key={index}
                              className="font-sans text-xs md:text-sm leading-relaxed flex items-start text-light-muted dark:text-dark-muted transition-colors"
                            >
                              <span className="text-brand-green flex-shrink-0 mr-2 mt-0.5">▹</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Tech Stack */}
                        <div className="mt-4 pt-3.5 border-t border-light-border/40 dark:border-dark-border/40 flex flex-wrap gap-1.5">
                          {exp.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="font-mono text-[11px] px-2 py-0.5 rounded transition-colors text-light-text dark:text-dark-text bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Experience;
