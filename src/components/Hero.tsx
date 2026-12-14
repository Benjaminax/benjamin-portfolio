import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Globe3D } from './Globe3D';
import heroTower from './assets/hero-tower.png';

interface HeroProps {
  isSplashDone?: boolean;
  onReplayIntro?: () => void;
  onToggleMenu?: () => void;
  isMenuOpen?: boolean;
}

const heroEase = [0.76, 0, 0.24, 1] as const;

export const Hero: React.FC<HeroProps> = ({ isSplashDone = true }) => {
  const textsRef = useRef<(HTMLParagraphElement | null)[]>([]);
  const sliderContainerRef = useRef<HTMLDivElement>(null);

  const [timeData, setTimeData] = useState({ formatted: '00:00:00' });

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatter = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Africa/Accra',
        hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
      });
      const parts = formatter.formatToParts(now);
      const h = parts.find((p) => p.type === 'hour')?.value ?? '00';
      const m = parts.find((p) => p.type === 'minute')?.value ?? '00';
      const s = parts.find((p) => p.type === 'second')?.value ?? '00';
      setTimeData({ formatted: `${h}:${m}:${s}` });
    };
    updateTime();
    const id = setInterval(updateTime, 1000);
    return () => clearInterval(id);
  }, []);

  // Marquee
  useEffect(() => {
    let xPercent = 0;
    const baseSpeed = 0.016;
    let direction = -1;
    let scrollBoost = 0;
    let currentVelocity = -baseSpeed;
    let lastTime = performance.now();
    let rafId: number;

    textsRef.current.forEach((el) => {
      if (el) el.style.willChange = 'transform';
    });

    const animate = (now: number) => {
      const dt = Math.min((now - lastTime) / 16.667, 3);
      lastTime = now;

      scrollBoost *= Math.pow(0.92, dt);
      if (scrollBoost < 0.0003) scrollBoost = 0;

      const targetVelocity = direction * (baseSpeed + scrollBoost);
      currentVelocity += (targetVelocity - currentVelocity) * Math.min(0.1 * dt, 1);
      xPercent += currentVelocity * dt;

      if (xPercent <= -100) xPercent += 100;
      else if (xPercent >= 0) xPercent -= 100;

      const transform = `translate3d(${xPercent}%, 0, 0)`;
      textsRef.current.forEach((el) => {
        if (el) el.style.transform = transform;
      });
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    let lastScrollY = window.scrollY;
    let isScrolling = false;
    let scrollTimer: ReturnType<typeof setTimeout>;

    const handleDelta = (delta: number, sy?: number) => {
      if (Math.abs(delta) < 0.5) return;
      if (delta < 0 && (sy ?? window.scrollY) <= 0) return;
      direction = delta > 0 ? 1 : -1;
      scrollBoost = Math.min(scrollBoost + Math.min(Math.abs(delta) * 0.0005, 0.06), 0.12);
    };

    const onScroll = () => {
      isScrolling = true;
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => { isScrolling = false; }, 80);
      const sy = window.scrollY;
      handleDelta(sy - lastScrollY, sy);
      lastScrollY = sy;
    };
    const onWheel = (e: WheelEvent) => {
      if (!isScrolling) handleDelta(e.deltaY, window.scrollY);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(scrollTimer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', onWheel);
    };
  }, []);

  const marqueeText = 'Benjamin Acheampong\u00A0–\u00A0'.repeat(4);

  return (
    <section className="relative h-[115dvh] min-h-[760px] md:h-screen md:min-h-[760px] lg:min-h-[640px] w-full overflow-hidden bg-[#999d9e] select-none">
      {/* ── Background tower image on gray backdrop, behind text & marquee ── */}
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={isSplashDone ? { y: 0, opacity: 1 } : { y: 40, opacity: 0 }}
        transition={{ duration: 0.9, ease: heroEase, delay: 0.2 }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex h-[90%] sm:h-[92%] md:h-[94%] items-end justify-center"
        aria-hidden="true"
      >
        <img
          src={heroTower}
          alt=""
          loading="eager"
          decoding="sync"
          className="h-full w-auto max-w-none object-contain object-bottom select-none"
        />
      </motion.div>

      <div className="relative z-20 h-screen min-h-[620px] md:h-full w-full flex flex-col justify-between">

      {/* ── Clock — large desktop only ───────────────────────────── */}
      <div className="hidden xl:block absolute left-14 top-32 z-30 pointer-events-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isSplashDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7, ease: heroEase, delay: 0.75 }}
          className="flex items-center gap-3.5 px-5 py-2.5 rounded-full
                     bg-[#1c1d20]/90 backdrop-blur-md border border-white/20 text-white shadow-2xl"
        >
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <span className="text-[15px] text-gray-300 tracking-tight"
            style={{ fontFamily: "'Helvetica Neue', sans-serif" }}>Accra, Ghana</span>
          <span className="text-[15px] text-white font-semibold tracking-wider"
            style={{ fontFamily: "'Helvetica Neue', sans-serif", fontVariantNumeric: 'tabular-nums' }}>
            {timeData.formatted}
          </span>
        </motion.div>
      </div>

      {/* ── Location badge — tablet & desktop ──────────────────── */}
      <div className="hidden md:block absolute left-0 top-[52%] -translate-y-1/2 z-30 pointer-events-auto lg:top-1/2">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={isSplashDone ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
          transition={{ duration: 0.85, ease: heroEase, delay: 0.5 }}
          className="rounded-r-full bg-[#1c1d20] flex items-center pl-5 pr-3 py-3 gap-3 shadow-2xl md:pl-6 md:pr-3 md:gap-4 lg:pl-12 lg:pr-4 lg:gap-8 lg:py-4 xl:pl-14 xl:pr-5 xl:gap-10"
        >
          <div className="flex flex-col text-white text-base lg:text-lg xl:text-[20px]"
            style={{ fontFamily: "'Neue Montreal', 'Helvetica Neue', sans-serif", fontWeight: 450, lineHeight: 1.2, letterSpacing: '-0.02em' }}>
            <span>Located</span><span>in Accra,</span><span>Ghana</span>
          </div>
          <motion.div animate={{ x: [-4, 4, -4], y: [-4, 4, -4] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-14 h-14 rounded-full bg-[#999d9e] flex items-center justify-center shrink-0 shadow-inner md:w-16 md:h-16 lg:w-20 lg:h-20 xl:w-[88px] xl:h-[88px]">
            <Globe3D size={48} color="#ffffff" speed={0.016} />
          </motion.div>
        </motion.div>
      </div>

      {/* ── Job title — tablet & desktop right-aligned ─────────── */}
      <div className="hidden md:block absolute right-4 top-[52%] -translate-y-1/2 z-30 text-white md:right-6 lg:right-[10%] xl:right-[14%] lg:top-1/2">
        <motion.div
          initial={{ y: 60, opacity: 0 }}
          animate={isSplashDone ? { y: 0, opacity: 1 } : { y: 60, opacity: 0 }}
          transition={{ duration: 0.85, ease: heroEase, delay: 0.65 }}
        >
          <div className="mb-3 lg:mb-6">
            <svg className="w-7 h-7 lg:w-11 lg:h-11" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <line x1="7" y1="7" x2="17" y2="17" /><polyline points="17 7 17 17 7 17" />
            </svg>
          </div>
          <div className="text-lg md:text-2xl lg:text-3xl xl:text-[38px] font-normal leading-[1.2] tracking-tight"
            style={{ fontFamily: "'Neue Montreal', 'Helvetica Neue', Helvetica, sans-serif" }}>
            <p className="m-0">Software Engineer</p>
            <p className="m-0">&amp; Systems Developer</p>
          </div>
        </motion.div>
      </div>

      {/* ── Mobile bottom elements — exactly matching Dennis Snellenberg layout ── */}
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={isSplashDone ? { y: 0, opacity: 1 } : { y: 60, opacity: 0 }}
        transition={{ duration: 0.85, ease: heroEase, delay: 0.65 }}
        className="md:hidden absolute bottom-10 left-5 sm:left-7 z-30 text-white flex flex-col items-start"
      >
        <div className="mb-4">
          <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <line x1="7" y1="7" x2="17" y2="17" /><polyline points="17 7 17 17 7 17" />
          </svg>
        </div>
        <div className="text-[28px] sm:text-[32px] font-normal leading-[1.12] tracking-tight"
          style={{ fontFamily: "'Neue Montreal', 'Helvetica Neue', Helvetica, sans-serif" }}>
          <p className="m-0">Software Engineer</p>
          <p className="m-0">&amp; Systems Developer</p>
        </div>
      </motion.div>

      {/* Mobile bottom-right rotating wireframe Globe */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={isSplashDone ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
        transition={{ duration: 0.85, ease: heroEase, delay: 0.5 }}
        className="md:hidden absolute bottom-9 right-4 z-30 pointer-events-auto"
      >
        <Globe3D size={54} color="#ffffff" speed={0.016} />
      </motion.div>

      {/* ── Marquee ────────────────────────────────────────────── */}
      <motion.div
        ref={sliderContainerRef}
        initial={{ y: 80, opacity: 0 }}
        animate={isSplashDone ? { y: 0, opacity: 1 } : { y: 80, opacity: 0 }}
        transition={{ duration: 0.9, ease: heroEase, delay: 0.35 }}
        className="absolute bottom-[18%] sm:bottom-[14%] md:bottom-[12%] lg:bottom-8 left-0 w-full
                   overflow-hidden pointer-events-none z-20 whitespace-nowrap py-2 md:py-4"
      >
        <div className="flex whitespace-nowrap will-change-transform select-none">
          {[0, 1, 2, 3].map((i) => (
            <p key={i} ref={(el) => { textsRef.current[i] = el; }}
              className="m-0 inline-block text-[34vw] sm:text-[26vw] md:text-[15vw] lg:text-[15.5vw] font-normal text-white
                         leading-[1.02] tracking-[-0.04em] shrink-0 pb-4 md:pb-6"
              style={{ fontFamily: "'Neue Helvetica Georgian 55 Roman', 'Helvetica Neue', Helvetica, sans-serif" }}>
              {marqueeText}
            </p>
          ))}
        </div>
      </motion.div>

      <div className="h-4" />
      </div>
    </section>
  );
};

export default Hero;
