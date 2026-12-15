import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Maximize2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import cinematicReel from './assets/cinematic/cinematic-reel.mp4';

const displayFont: React.CSSProperties = {
  fontFamily:
    "'Neue Helvetica Georgian 55 Roman', 'Neue Helvetica Georgian', 'Helvetica Neue', Helvetica, 'Plus Jakarta Sans', Arial, sans-serif",
};

const bodyFont: React.CSSProperties = {
  fontFamily: "'Neue Montreal', 'Neue Helvetica Georgian 55 Roman', 'Helvetica Neue', Helvetica, sans-serif",
};

export const CinematicPage: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play().catch(() => {});
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const enterFullscreen = async () => {
    const video = videoRef.current as
      | (HTMLVideoElement & {
          webkitEnterFullscreen?: () => void;
          webkitRequestFullscreen?: () => Promise<void> | void;
        })
      | null;
    const frame = frameRef.current as
      | (HTMLDivElement & {
          webkitRequestFullscreen?: () => Promise<void> | void;
        })
      | null;

    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
        return;
      }
      if (frame?.requestFullscreen) {
        await frame.requestFullscreen();
        return;
      }
      if (frame?.webkitRequestFullscreen) {
        await frame.webkitRequestFullscreen();
        return;
      }
    } catch {
      // Fall back to native mobile video fullscreen
    }

    if (video?.webkitEnterFullscreen) {
      video.webkitEnterFullscreen();
    } else if (video?.requestFullscreen) {
      void video.requestFullscreen().catch(() => {});
    } else if (video?.webkitRequestFullscreen) {
      void video.webkitRequestFullscreen();
    }
  };

  return (
    <div className="bg-[#141516] text-[#f4f4f5] relative z-10">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 pt-36 sm:pt-44 pb-12 sm:pb-16 border-b border-white/10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span
              className="text-[11px] uppercase tracking-[0.22em] text-gray-400 mb-4 block font-medium"
              style={bodyFont}
            >
              Screening Room · Motion &amp; Visuals
            </span>
            <h1
              className="text-4xl sm:text-6xl md:text-7xl font-normal tracking-[-0.04em] leading-[1.02] text-[#f4f4f5]"
              style={displayFont}
            >
              Cinematic
              <br />
              studies in motion.
            </h1>
          </div>
          <p className="max-w-sm text-sm sm:text-base text-white/65 leading-relaxed" style={bodyFont}>
            Atmosphere, pacing, and visual storytelling — bringing the same artistic language into moving frames.
          </p>
        </div>
      </section>

      {/* Feature Screening */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 py-14 sm:py-20 pb-28 sm:pb-36">
        <div
          className="mb-6 flex flex-wrap items-center justify-between gap-4 text-xs uppercase tracking-[0.2em] text-gray-400"
          style={bodyFont}
        >
          <span>Reel 01 · Beyond</span>
          <span>Shot in Antigua and Barbuda</span>
        </div>

        <motion.div
          ref={frameRef}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden border border-white/10 bg-black shadow-2xl"
        >
          <div className="relative aspect-video w-full bg-black">
            <video
              ref={videoRef}
              src={cinematicReel}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              onClick={togglePlay}
              className="h-full w-full object-contain cursor-pointer"
            />
          </div>

          {/* Control bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 bg-[#141516] px-5 py-4 sm:px-7">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pause video' : 'Play video'}
                style={bodyFont}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs text-white/85 transition-colors hover:border-white/50 hover:text-white cursor-pointer"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                style={bodyFont}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs text-white/85 transition-colors hover:border-white/50 hover:text-white cursor-pointer"
              >
                {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                <span>{isMuted ? 'Unmute' : 'Mute'}</span>
              </button>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={cinematicReel}
                download="Beyond_Antigua_and_Barbuda.mp4"
                aria-label="Download video"
                style={bodyFont}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs text-white/85 transition-colors hover:border-white/50 hover:text-white cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download</span>
              </a>
              <button
                type="button"
                onClick={enterFullscreen}
                aria-label="Toggle fullscreen"
                style={bodyFont}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs text-white/85 transition-colors hover:border-white/50 hover:text-white cursor-pointer"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>Fullscreen</span>
              </button>
            </div>
          </div>
        </motion.div>

        <div className="mt-8 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-gray-400" style={bodyFont}>
              Antigua and Barbuda
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-normal tracking-tight text-white" style={displayFont}>
              Beyond.
            </h2>
          </div>
          <p className="text-sm sm:text-base leading-relaxed text-white/65" style={bodyFont}>
            Shot on location in Antigua and Barbuda — exploring atmosphere, light, and visual storytelling in motion.
          </p>
        </div>
      </section>
    </div>
  );
};

export default CinematicPage;
