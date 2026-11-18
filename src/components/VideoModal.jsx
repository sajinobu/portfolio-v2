// src/components/VideoModal.jsx

const formatDuration = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = String(seconds % 60).padStart(2, '0');
  return `${mins}:${secs}`;
};

const VideoModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-video-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/85 backdrop-blur-md transition-opacity animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`relative w-full bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border rounded-xl shadow-2xl overflow-hidden flex flex-col ${
          project.landscape
            ? 'max-w-3xl max-h-[92vh]'
            : 'max-w-4xl max-h-[90vh] md:flex-row'
        }`}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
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
            project.landscape
              ? 'w-full aspect-video max-h-[55vh]'
              : 'w-full md:w-[48%] flex-shrink-0 bg-black flex items-center justify-center p-2 md:p-0'
          }`}
        >
          <video
            src={`/media/${project.id}.mp4`}
            poster={`/media/${project.id}.jpg`}
            controls
            controlsList="nodownload"
            onContextMenu={(e) => e.preventDefault()}
            autoPlay
            playsInline
            preload="metadata"
            className={`w-full object-contain ${
              project.landscape ? 'max-h-[55vh]' : 'max-h-[55vh] md:max-h-[80vh]'
            }`}
          >
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Project Details */}
        <div
          className={`p-6 md:p-8 flex flex-col justify-between overflow-y-auto ${
            project.landscape ? 'w-full' : 'w-full md:w-[52%]'
          }`}
        >
          <div>
            {/* Category & Duration */}
            <div className="flex items-center justify-between font-mono text-xs text-brand-green mb-2 pr-10">
              <span className="uppercase tracking-wider font-semibold">
                Portfolio Study · {project.category}
              </span>
              <span className="bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border px-2 py-0.5 rounded text-light-muted dark:text-dark-muted">
                {formatDuration(project.duration)}
              </span>
            </div>

            {/* Title */}
            <h3 id="modal-video-title" className="font-display text-2xl md:text-3xl font-bold text-light-text dark:text-dark-text mb-1">
              {project.title}
            </h3>

            {/* Subtitle */}
            <p className="font-sans text-sm text-light-muted dark:text-dark-muted mb-4 font-medium">
              {project.subtitle}
            </p>

            {/* Description */}
            <p className="font-sans text-sm md:text-base leading-relaxed text-light-text/90 dark:text-dark-text/90 mb-6">
              {project.description}
            </p>

            {/* Techniques */}
            <div className="mb-6">
              <span className="font-mono text-xs text-light-muted dark:text-dark-muted block mb-2 font-medium">
                Techniques & Highlights:
              </span>
              <div className="flex flex-wrap gap-2">
                {project.techniques.map((t) => (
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
              {project.note}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoModal;
