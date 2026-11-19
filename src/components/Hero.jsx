// src/components/Hero.jsx
import { useState, useEffect, useRef } from 'react';

const Hero = () => {
  // Timeline playback state: 0 to 100 percentage
  const [playheadPercent, setPlayheadPercent] = useState(45);
  const [isPlaying, setIsPlaying] = useState(true);
  const trackRef = useRef(null);

  // Playhead loop animation
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setPlayheadPercent((prev) => {
        const next = prev + 0.6;
        return next > 95 ? 5 : next;
      });
    }, 80);
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Determine active frame based on playhead position (3 equal 10-second segments)
  const activeFrame = playheadPercent < 33.33 ? 0 : playheadPercent < 66.67 ? 1 : 2;

  // Format seconds based on playhead percentage (0 to 30 seconds)
  const currentSeconds = Math.round((playheadPercent / 100) * 30);
  const formattedTime = `00:${String(currentSeconds).padStart(2, '0')}`;

  const handleTrackClick = (e) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newPercent = Math.max(5, Math.min(95, (clickX / rect.width) * 100));
    setPlayheadPercent(newPercent);
  };

  return (
    <section id="about" className="relative pt-24 pb-12 lg:pt-28 lg:pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* Left Column: Bio & Tagline */}
          <div className="lg:col-span-7 text-left">
            <p className="font-mono text-brand-green text-xs mb-3 tracking-wider uppercase">
              &gt; Software Developer & Video Editor
            </p>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-3 text-light-text dark:text-dark-text transition-colors leading-[1.15]">
              Code that scales.
              <br />
              <span className="text-brand-green">Stories that move.</span>
            </h1>

            <p className="font-display text-lg sm:text-xl font-bold text-light-text dark:text-dark-text mb-2.5">
              Hi, I’m Jennelle<span className="text-brand-green">.</span>
            </p>

            <p className="font-sans text-xs sm:text-sm leading-relaxed mb-6 max-w-lg text-light-muted dark:text-dark-muted transition-colors">
              I bridge software engineering and creative media — building robust full-stack applications and AI systems, while crafting high-retention short-form videos and motion graphics. Thoughtful logic. Purposeful cuts. A reason to keep watching.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 mb-6">
              <a 
                href="#projects" 
                className="inline-flex justify-center items-center gap-1.5 px-4.5 py-2 text-xs bg-brand-green font-sans font-semibold rounded hover:bg-brand-green-hover transition-colors duration-200 text-dark-bg shadow-sm"
              >
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Explore My Work
              </a>
              <a 
                href="#contact" 
                className="inline-flex justify-center items-center gap-1.5 px-4.5 py-2 text-xs bg-transparent font-sans font-semibold rounded border transition-all duration-200 text-light-text dark:text-dark-text border-light-border dark:border-dark-border hover:border-brand-green dark:hover:border-brand-green hover:text-brand-green dark:hover:text-brand-green"
              >
                Let's Connect
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>

            {/* Availability status */}
            <p className="font-mono text-[11px] flex items-center gap-2 text-light-muted dark:text-dark-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-green animate-pulse"></span>
              Open to software roles & freelance creative collaborations
            </p>
          </div>

          {/* Right Column: Interactive Showcase Stage */}
          <div className="lg:col-span-5 w-full max-w-md mx-auto lg:max-w-none">
            <div className="hero-reel">
              
              {/* Topline with Play/Pause & Live Scrub indicator */}
              <div className="reel-topline text-light-muted dark:text-dark-muted flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-green animate-ping"></span>
                  <span className="font-mono text-[9px]">TIMELINE SCRUBBER</span>
                </div>
                
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-[9px] text-brand-green bg-brand-green/10 px-1.5 py-0.5 rounded border border-brand-green/20">
                    {formattedTime} / 00:30
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="flex items-center gap-1 text-[9px] font-mono text-light-text dark:text-dark-text hover:text-brand-green transition-colors cursor-pointer"
                    title={isPlaying ? 'Pause Timeline Loop' : 'Play Timeline Loop'}
                  >
                    {isPlaying ? (
                      <>
                        <svg className="w-2.5 h-2.5 text-brand-green" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
                        </svg>
                        <span>PAUSE</span>
                      </>
                    ) : (
                      <>
                        <svg className="w-2.5 h-2.5 text-brand-green" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z"/>
                        </svg>
                        <span>PLAY</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* 3 Fanned Frames Stage (Generic Studio Craft: Code, Timeline, Motion) */}
              <div className="frame-stage">
                
                {/* Frame 0: Code Editor / IDE Mockup */}
                <button
                  type="button"
                  className={`hero-frame frame-0 border bg-[#0B1120] text-left transition-all ${
                    activeFrame === 0
                      ? 'border-brand-green -translate-y-2 z-10 shadow-lg shadow-brand-green/10'
                      : 'border-light-border dark:border-dark-border opacity-85'
                  }`}
                  onClick={() => {
                    setPlayheadPercent(16.7);
                    const el = document.getElementById('projects');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  aria-label="View Code & Software"
                >
                  <div className="w-full h-full p-2.5 flex flex-col justify-between font-mono bg-[#0B1120] select-none">
                    {/* Window Header */}
                    <div>
                      <div className="flex items-center justify-between pb-1.5 border-b border-white/10 mb-2">
                        <div className="flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500/80"></span>
                          <span className="w-1.5 h-1.5 rounded-full bg-yellow-500/80"></span>
                          <span className="w-1.5 h-1.5 rounded-full bg-green-500/80"></span>
                        </div>
                        <span className="text-[7.5px] text-slate-400 bg-white/5 px-1.5 py-0.5 rounded">
                          app.tsx
                        </span>
                      </div>

                      {/* Code with Line Numbers */}
                      <div className="text-[7px] leading-[1.35] text-slate-300 space-y-0.5">
                        <div className="flex gap-1.5">
                          <span className="text-slate-600 select-none w-2 text-right">1</span>
                          <span><span className="text-purple-400">import</span> <span className="text-cyan-300">&#123;</span> <span className="text-yellow-300">core</span> <span className="text-cyan-300">&#125;</span> <span className="text-purple-400">from</span> <span className="text-emerald-400">'engine'</span>;</span>
                        </div>
                        <div className="flex gap-1.5">
                          <span className="text-slate-600 select-none w-2 text-right">2</span>
                          <span><span className="text-slate-500">// Modular workflow</span></span>
                        </div>
                        <div className="flex gap-1.5">
                          <span className="text-slate-600 select-none w-2 text-right">3</span>
                          <span><span className="text-blue-400">export function</span> <span className="text-yellow-300">App</span>() &#123;</span>
                        </div>
                        <div className="flex gap-1.5">
                          <span className="text-slate-600 select-none w-2 text-right">4</span>
                          <span className="pl-1"><span className="text-purple-400">const</span> [data, set] = <span className="text-blue-400">useState</span>();</span>
                        </div>
                        <div className="flex gap-1.5">
                          <span className="text-slate-600 select-none w-2 text-right">5</span>
                          <span className="pl-1"><span className="text-purple-400">const</span> flow = <span className="text-cyan-300">useTrack</span>();</span>
                        </div>
                        <div className="flex gap-1.5">
                          <span className="text-slate-600 select-none w-2 text-right">6</span>
                          <span className="pl-1"><span className="text-purple-400">return</span> (</span>
                        </div>
                        <div className="flex gap-1.5">
                          <span className="text-slate-600 select-none w-2 text-right">7</span>
                          <span className="pl-2">&lt;<span className="text-emerald-400">Canvas</span> <span className="text-cyan-300">fps</span>=&#123;<span className="text-amber-300">60</span>&#125;&gt;</span>
                        </div>
                        <div className="flex gap-1.5">
                          <span className="text-slate-600 select-none w-2 text-right">8</span>
                          <span className="pl-3">&lt;<span className="text-yellow-300">Timeline</span> /&gt;</span>
                        </div>
                        <div className="flex gap-1.5">
                          <span className="text-slate-600 select-none w-2 text-right">9</span>
                          <span className="pl-2">&lt;/<span className="text-emerald-400">Canvas</span>&gt;</span>
                        </div>
                        <div className="flex gap-1.5">
                          <span className="text-slate-600 select-none w-2 text-right">10</span>
                          <span className="pl-1">);</span>
                        </div>
                        <div className="flex gap-1.5">
                          <span className="text-slate-600 select-none w-2 text-right">11</span>
                          <span>&#125;</span>
                        </div>
                      </div>
                    </div>

                    {/* Terminal Footer */}
                    <div className="pt-1.5 border-t border-white/10">
                      <div className="flex items-center justify-between text-[6px] text-slate-400 mb-1">
                        <span className="flex items-center gap-1">
                          <span className="w-1 h-1 rounded-full bg-brand-green"></span>
                          <span>TERMINAL</span>
                        </span>
                        <span className="text-brand-green">● 200 OK</span>
                      </div>
                      <div className="text-[6px] text-brand-green bg-black/40 px-1.5 py-0.5 rounded border border-white/5 truncate">
                        &gt; build completed in 142ms ✓
                      </div>
                    </div>
                  </div>

                  {/* Caption */}
                  <span className="frame-caption">
                    <span className="text-brand-green font-semibold">CODE & DEV</span>
                    <span className="text-slate-300 font-mono">WORKSPACE</span>
                  </span>
                </button>

                {/* Frame 1: Video Editor Timeline Mockup (Center, elevated) */}
                <button
                  type="button"
                  className={`hero-frame frame-1 border bg-[#0B101D] text-left transition-all ${
                    activeFrame === 1
                      ? 'border-brand-green -translate-y-2 z-10 shadow-lg shadow-brand-green/10'
                      : 'border-light-border dark:border-dark-border opacity-90'
                  }`}
                  onClick={() => {
                    setPlayheadPercent(50);
                    const el = document.getElementById('projects');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  aria-label="View Video Editing"
                >
                  <div className="w-full h-full p-2.5 flex flex-col justify-between font-mono bg-[#0B101D] select-none">
                    {/* Window Header */}
                    <div>
                      <div className="flex items-center justify-between pb-1.5 border-b border-white/10 mb-2">
                        <div className="flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500/80"></span>
                          <span className="w-1.5 h-1.5 rounded-full bg-yellow-500/80"></span>
                          <span className="w-1.5 h-1.5 rounded-full bg-green-500/80"></span>
                        </div>
                        <span className="text-[7.5px] text-brand-green bg-brand-green/10 px-1.5 py-0.5 rounded border border-brand-green/20">
                          00:00:14:22
                        </span>
                      </div>

                      {/* Mini Video Monitor Screen */}
                      <div className="relative w-full aspect-[16/10] bg-black/80 rounded border border-white/10 mb-2 overflow-hidden flex flex-col items-center justify-center p-1.5">
                        <div className="w-10 h-full border border-dashed border-white/20 rounded-sm flex items-center justify-center relative">
                          <div className="text-[6px] text-white/80 font-sans tracking-wide text-center leading-tight">
                            HOOK CUT<br />
                            <span className="text-brand-green font-mono text-[5.5px]">00:03</span>
                          </div>
                        </div>
                        <div className="absolute bottom-1 left-1.5 right-1.5 flex justify-between text-[5.5px] text-slate-400 font-mono">
                          <span>4K · 60 FPS</span>
                          <span className="text-brand-green">9:16 VERTICAL</span>
                        </div>
                      </div>

                      {/* Multi-Track NLE Timeline */}
                      <div className="space-y-1 relative">
                        {/* Playhead vertical line through tracks */}
                        <div className="absolute left-[45%] -top-1 bottom-0 w-px bg-brand-green z-20 shadow-[0_0_6px_#00DC82]">
                          <div className="w-1.5 h-1.5 bg-brand-green rounded-full -ml-[2px] -mt-[2px]"></div>
                        </div>

                        {/* Video Track 2 */}
                        <div className="flex items-center gap-1">
                          <span className="text-[6px] text-slate-500 w-3">V2</span>
                          <div className="flex-1 flex gap-1 h-2.5 bg-white/5 rounded px-0.5 items-center overflow-hidden">
                            <span className="h-1.5 w-6 bg-purple-500/40 border border-purple-400/50 rounded-sm text-[5px] text-purple-200 px-0.5 flex items-center">B-Roll</span>
                            <span className="h-1.5 w-8 bg-cyan-500/40 border border-cyan-400/50 rounded-sm text-[5px] text-cyan-200 px-0.5 flex items-center">Captions</span>
                          </div>
                        </div>

                        {/* Video Track 1 */}
                        <div className="flex items-center gap-1">
                          <span className="text-[6px] text-slate-500 w-3">V1</span>
                          <div className="flex-1 flex gap-0.5 h-2.5 bg-white/5 rounded px-0.5 items-center overflow-hidden">
                            <span className="h-1.5 flex-1 bg-brand-green/30 border border-brand-green/40 rounded-sm text-[5px] text-brand-green px-0.5 flex items-center">A-Roll</span>
                            <span className="h-1.5 flex-1 bg-brand-green/40 border border-brand-green/50 rounded-sm text-[5px] text-brand-green px-0.5 flex items-center">Cut 02</span>
                          </div>
                        </div>

                        {/* Audio Track 1 */}
                        <div className="flex items-center gap-1">
                          <span className="text-[6px] text-slate-500 w-3">A1</span>
                          <div className="flex-1 flex h-2.5 bg-white/5 rounded px-0.5 items-center overflow-hidden">
                            <div className="w-full flex items-center justify-between gap-[1px] opacity-75">
                              {Array.from({ length: 22 }).map((_, i) => (
                                <span
                                  key={i}
                                  style={{ height: `${2 + ((i * 13 + 5) % 6)}px` }}
                                  className="w-[1px] bg-brand-green"
                                />
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Audio Track 2 */}
                        <div className="flex items-center gap-1">
                          <span className="text-[6px] text-slate-500 w-3">A2</span>
                          <div className="flex-1 flex gap-1 h-2.5 bg-white/5 rounded px-0.5 items-center overflow-hidden">
                            <span className="h-1.5 flex-1 bg-amber-500/30 border border-amber-400/40 rounded-sm text-[5px] text-amber-200 px-0.5 flex items-center">Music</span>
                            <span className="h-1.5 w-4 bg-rose-500/30 border border-rose-400/40 rounded-sm text-[5px] text-rose-200 px-0.5 flex items-center">SFX</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Footer status */}
                    <div className="pt-1.5 border-t border-white/10 flex items-center justify-between text-[6px] text-slate-400">
                      <span>CUTS: 18</span>
                      <span className="text-brand-green">RENDER: READY</span>
                    </div>
                  </div>

                  {/* Caption */}
                  <span className="frame-caption">
                    <span className="text-brand-green font-semibold">NLE TIMELINE</span>
                    <span className="text-slate-300 font-mono">PACING & CUTS</span>
                  </span>
                </button>

                {/* Frame 2: Motion Design & Keyframe Curves Mockup (Right) */}
                <button
                  type="button"
                  className={`hero-frame frame-2 border bg-[#0B1120] text-left transition-all ${
                    activeFrame === 2
                      ? 'border-brand-green -translate-y-2 z-10 shadow-lg shadow-brand-green/10'
                      : 'border-light-border dark:border-dark-border opacity-85'
                  }`}
                  onClick={() => {
                    setPlayheadPercent(83.3);
                    const el = document.getElementById('projects');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  aria-label="View Motion Design"
                >
                  <div className="w-full h-full p-2.5 flex flex-col justify-between font-mono bg-[#0B1120] select-none">
                    {/* Window Header */}
                    <div>
                      <div className="flex items-center justify-between pb-1.5 border-b border-white/10 mb-2">
                        <div className="flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500/80"></span>
                          <span className="w-1.5 h-1.5 rounded-full bg-yellow-500/80"></span>
                          <span className="w-1.5 h-1.5 rounded-full bg-green-500/80"></span>
                        </div>
                        <span className="text-[7.5px] text-cyan-300 bg-cyan-950/40 px-1.5 py-0.5 rounded border border-cyan-800/40">
                          motion-graph.aep
                        </span>
                      </div>

                      {/* Visual Canvas (Kinetic Bezier Animation) */}
                      <div className="relative w-full aspect-[16/10] bg-black/60 rounded border border-white/10 mb-2 overflow-hidden flex items-center justify-center p-1.5">
                        <svg className="w-full h-full" viewBox="0 0 100 60" fill="none">
                          {/* Grid lines */}
                          <line x1="0" y1="30" x2="100" y2="30" stroke="rgba(255,255,255,0.08)" strokeDasharray="2 2" />
                          <line x1="50" y1="0" x2="50" y2="60" stroke="rgba(255,255,255,0.08)" strokeDasharray="2 2" />
                          
                          {/* Easing Bezier Curve */}
                          <path
                            d="M 10 50 C 40 50, 45 10, 90 10"
                            stroke="#00DC82"
                            strokeWidth="2"
                            fill="none"
                          />
                          {/* Area under curve */}
                          <path
                            d="M 10 50 C 40 50, 45 10, 90 10 L 90 50 Z"
                            fill="url(#easeGradient)"
                            opacity="0.3"
                          />
                          <defs>
                            <linearGradient id="easeGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#00DC82" stopOpacity="0.8" />
                              <stop offset="100%" stopColor="#00DC82" stopOpacity="0" />
                            </linearGradient>
                          </defs>

                          {/* Keyframe control handles */}
                          <circle cx="10" cy="50" r="2.5" fill="#00DC82" />
                          <circle cx="90" cy="10" r="2.5" fill="#00DC82" />
                          <line x1="10" y1="50" x2="38" y2="50" stroke="#38bdf8" strokeWidth="0.8" />
                          <circle cx="38" cy="50" r="1.5" fill="#38bdf8" />
                          <line x1="90" y1="10" x2="48" y2="10" stroke="#38bdf8" strokeWidth="0.8" />
                          <circle cx="48" cy="10" r="1.5" fill="#38bdf8" />
                        </svg>

                        <span className="absolute top-1 left-1.5 text-[5.5px] text-brand-green font-mono">
                          bezier(0.4, 0, 0.2, 1)
                        </span>
                      </div>

                      {/* Keyframe Property Tracks */}
                      <div className="space-y-1 text-[6px] text-slate-300">
                        <div className="flex items-center justify-between">
                          <span className="text-slate-400">Position</span>
                          <div className="w-20 flex items-center justify-between text-[5.5px] text-brand-green">
                            <span>◆</span>
                            <span className="h-px flex-1 bg-white/10 mx-1"></span>
                            <span>◆</span>
                            <span className="h-px flex-1 bg-white/10 mx-1"></span>
                            <span>◆</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-slate-400">Scale</span>
                          <div className="w-20 flex items-center justify-between text-[5.5px] text-cyan-300">
                            <span>◆</span>
                            <span className="h-px flex-1 bg-white/10 mx-1"></span>
                            <span>◆</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-slate-400">Rotation</span>
                          <div className="w-20 flex items-center justify-between text-[5.5px] text-yellow-300">
                            <span className="ml-4">◆</span>
                            <span className="h-px flex-1 bg-white/10 mx-1"></span>
                            <span>◆</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-slate-400">Opacity</span>
                          <div className="w-20 flex items-center justify-between text-[5.5px] text-purple-300">
                            <span>◆</span>
                            <span className="h-px flex-1 bg-white/10 mx-1"></span>
                            <span className="mr-4">◆</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Footer status */}
                    <div className="pt-1.5 border-t border-white/10 flex items-center justify-between text-[6px] text-slate-400">
                      <span>BEZIER CURVE</span>
                      <span className="text-brand-green">60 FPS</span>
                    </div>
                  </div>

                  {/* Caption */}
                  <span className="frame-caption">
                    <span className="text-brand-green font-semibold">MOTION GRAPH</span>
                    <span className="text-slate-300 font-mono">KEYFRAMES</span>
                  </span>
                </button>

              </div>

              {/* Interactive Timeline Track Underneath */}
              <div 
                ref={trackRef}
                onClick={handleTrackClick}
                className="reel-timeline cursor-pointer group/timeline select-none" 
                title="Click anywhere to scrub timeline"
              >
                <div className="time-ruler text-light-muted dark:text-dark-muted text-[7.5px]">
                  <div className="flex items-center">
                    <span className={`transition-colors duration-200 ${activeFrame === 0 ? 'text-brand-green font-bold' : ''}`}>
                      00:00 [CODE]
                    </span>
                  </div>
                  <div className="flex items-center">
                    <span className={`transition-colors duration-200 ${activeFrame === 1 ? 'text-brand-green font-bold' : ''}`}>
                      00:10 [TIMELINE]
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className={`transition-colors duration-200 ${activeFrame === 2 ? 'text-brand-green font-bold' : ''}`}>
                      00:20 [MOTION]
                    </span>
                    <span className="text-light-muted/60 dark:text-dark-muted/60 font-mono">00:30</span>
                  </div>
                </div>

                <div className="timeline-track relative">
                  <span className={`transition-all duration-300 ${activeFrame === 0 ? '!border-brand-green !bg-brand-green/35 shadow-[0_0_10px_rgba(0,220,130,0.2)]' : ''}`} />
                  <span className={`transition-all duration-300 ${activeFrame === 1 ? '!border-brand-green !bg-brand-green/35 shadow-[0_0_10px_rgba(0,220,130,0.2)]' : ''}`} />
                  <span className={`transition-all duration-300 ${activeFrame === 2 ? '!border-brand-green !bg-brand-green/35 shadow-[0_0_10px_rgba(0,220,130,0.2)]' : ''}`} />
                  
                  {/* Dynamic Playhead Needle */}
                  <i 
                    style={{ left: `${playheadPercent}%` }} 
                    className="transition-all duration-75 shadow-[0_0_8px_#00DC82]" 
                  />
                </div>

                {/* Animated Audio Equalizer Waveform */}
                <div className="audio-track mt-1 flex items-center justify-between">
                  {Array.from({ length: 48 }, (_, i) => {
                    const baseHeight = 3 + ((i * 19 + 7) % 15);
                    const isNearPlayhead = Math.abs((i / 48) * 100 - playheadPercent) < 12;
                    const animatedHeight = isPlaying && isNearPlayhead
                      ? Math.min(18, baseHeight + 6)
                      : baseHeight;

                    return (
                      <i
                        key={i}
                        style={{ height: `${animatedHeight}px` }}
                        className={`transition-all duration-150 ${
                          isNearPlayhead ? 'bg-brand-green scale-y-110 shadow-sm' : 'bg-brand-green/60'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Bottomline */}
              <div className="reel-bottomline mt-1.5 text-light-muted dark:text-dark-muted flex items-center justify-between">
                <span className="font-mono text-[8.5px]">
                  {activeFrame === 0 && '01 / CODE ARCHITECTURE & LOGIC'}
                  {activeFrame === 1 && '02 / VIDEO TIMELINE & PACING'}
                  {activeFrame === 2 && '03 / KINETIC MOTION & KEYFRAMES'}
                </span>
                <span className="font-mono text-[8.5px] text-brand-green">
                  SCRUB TO EXPLORE
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
      
      {/* Background radial glow */}
      <div className="absolute top-1/4 right-0 -z-10 w-96 h-96 bg-brand-green/5 rounded-full blur-3xl translate-x-1/3"></div>
    </section>
  );
};

export default Hero;
