'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Lock, ChevronDown, Mail, ArrowUpRight } from 'lucide-react';
import { SOCIAL_LINKS } from '@/constants';
import { useTheme } from './theme/ThemeProvider';

/* Masked line-by-line rise. Each line slides up from behind its own mask. */
const RevealLine = ({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) => (
  <span className="reveal-mask">
    <motion.span
      className={className}
      initial={{ y: '115%' }}
      animate={{ y: 0 }}
      transition={{ duration: 1.1, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.span>
  </span>
);

const MARQUEE = [
  'React Native',
  'MERN',
  'TypeScript',
  'Computational Physics',
  'Machine Learning',
  'Next.js',
  'Cybersecurity',
  'Python',
];

const HeroSection = () => {
  const { theme } = useTheme();
  const isRetro = theme === 'retro';

  const ref = useRef<HTMLElement>(null);

  // Scroll-linked depth. Every hook stays above the retro early-return.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const yCopy = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const yCue = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const copyFade = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const yBlobs = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const blobScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  if (isRetro) {
    return (
      <section
        id="hero"
        className="min-h-[100svh] flex items-center justify-center relative overflow-hidden crt-wrap padretro-bg page-shell"
        aria-labelledby="hero-title"
      >
        <div className="crt-overlay" aria-hidden="true" />

        <div className="win-window start-welcome max-w-2xl w-full mx-4 win95-shadow" role="presentation">
          <div className="win-titlebar">
            <span className="win-title">Welcome - Abdi Desalegn</span>
            <div className="win-buttons">
              <button className="win-btn-control" aria-label="Minimize" disabled>_</button>
              <button className="win-btn-control" aria-label="Maximize" disabled>[]</button>
              <button className="win-btn-control close" aria-label="Close" disabled>X</button>
            </div>
          </div>
          <div className="win-body p-5 sm:p-7">
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mb-5">
              <div className="logo-bevel flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 bg-silver win95-inset">
                <Lock className="w-10 h-10 text-[#1084d0]" />
              </div>
              <div className="text-center sm:text-left">
                <h2 id="hero-title" className="font-terminal text-2xl sm:text-3xl font-bold text-black leading-tight">
                  Abdi Desalegn
                </h2>
                <p className="font-terminal text-[15px] text-black/80 mt-1">
                  Welcome to my portfolio. Developer, physicist &amp; cybersecurity enthusiast.
                </p>
              </div>
            </div>

            <p className="font-terminal text-[13px] text-black/85 leading-relaxed mb-5 crt-text">
              &gt; Developer / Research enthusiast<br />
              &gt; MERN full-stack, React Native, computational physics<br />
              &gt; Passwords are personal — mine: curiosity + persistence.<br />
              &gt; Click below to browse the system.
            </p>

            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
              <motion.button
                onClick={() => scrollTo('projects')}
                whileTap={{ scale: 0.95 }}
                className="win-btn btn-retro flex-1 justify-center"
              >
                Browse Projects
              </motion.button>
              <motion.button
                onClick={() => scrollTo('contact')}
                whileTap={{ scale: 0.95 }}
                className="win-btn flex-1 justify-center"
              >
                Log On&hellip;
              </motion.button>
            </div>

            <div className="mt-5 pt-4 border-t border-black/15 flex items-center justify-center gap-3">
              {SOCIAL_LINKS.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="logo-bevel w-9 h-9 bg-silver win95-inset flex items-center justify-center hover:brightness-110 transition-all"
                  aria-label={label}
                >
                  <Icon className="w-4 h-4 text-black" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2"
        >
          <motion.button
            onClick={() => scrollTo('about')}
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="flex flex-col items-center gap-1 text-black/70 hover:text-[#1084d0]"
            aria-label="Scroll to about"
          >
            <span className="font-terminal text-xs tracking-widest">ABOUT</span>
            <ChevronDown className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </section>
    );
  }

  return (
    <section
      ref={ref}
      id="hero"
      className="aurora-canvas flex items-center min-h-[100svh] relative"
      aria-labelledby="hero-title"
    >
      {/* Drifting light blooms */}
      <motion.div style={{ y: yBlobs, scale: blobScale }} className="absolute inset-0" aria-hidden="true">
        <div className="aurora-blob aurora-blob--1" />
        <div className="aurora-blob aurora-blob--2" />
        <div className="aurora-blob aurora-blob--3" />
        <div className="aurora-blob aurora-blob--4" />
      </motion.div>
      <div className="grain-overlay" aria-hidden="true" />

      <motion.div
        style={{ y: yCopy, opacity: copyFade }}
        className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-8 py-28 sm:py-32"
      >
        {/* Availability */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-9 sm:mb-12"
        >
          <span className="pill-dark">
            <span className="glow-dot" aria-hidden="true" />
            Available for new work
          </span>
        </motion.div>

        {/* Kinetic name */}
        <h1
          id="hero-title"
          className="font-bold tracking-tight leading-[0.92] text-[clamp(3rem,10.5vw,8.5rem)] mb-7 sm:mb-9"
        >
          <span className="block text-white">
            <RevealLine delay={0.05}>Abdi</RevealLine>
          </span>
          <span className="block text-shine">
            <RevealLine delay={0.17}>Desalegn</RevealLine>
          </span>
        </h1>

        {/* Role */}
        <p className="text-xl sm:text-2xl lg:text-3xl font-light text-white/90 mb-7 sm:mb-9 max-w-3xl leading-snug">
          <RevealLine delay={0.32}>Developer / Research Enthusiast</RevealLine>
        </p>

        {/* Substance + keywords */}
        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.46, ease: [0.16, 1, 0.3, 1] }}
          className="text-sm sm:text-base lg:text-lg text-white/60 leading-relaxed max-w-2xl mb-10 sm:mb-12"
        >
          Computer Science and Engineering graduate building secure, intelligent products —{' '}
          <span className="text-white/90 font-medium">mobile development</span> with React Native,{' '}
          <span className="text-white/90 font-medium">MERN full-stack</span> web apps, and{' '}
          <span className="text-white/90 font-medium">computational physics</span> using machine
          learning tools.
        </motion.p>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mb-12 sm:mb-16"
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="btn-glow"
          >
            View Projects
            <ArrowUpRight className="w-4 h-4" />
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="btn-ghost"
          >
            <Mail className="w-4 h-4" />
            Contact Me
          </motion.a>
        </motion.div>

        {/* Social */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.78 }}
          className="flex items-center gap-3 sm:gap-4 flex-wrap"
        >
          {SOCIAL_LINKS.map(({ Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -5, scale: 1.08 }}
              className="card-dark w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center text-white/70 hover:text-white"
              aria-label={label}
            >
              <Icon className="w-5 h-5" />
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      {/* Skill marquee */}
      <div className="absolute bottom-0 inset-x-0 z-10 border-t border-white/10 bg-black/20 backdrop-blur-sm py-3.5 overflow-hidden">
        <div className="marquee-track flex w-max gap-10 sm:gap-14">
          {[...MARQUEE, ...MARQUEE].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="flex items-center gap-10 sm:gap-14 text-xs sm:text-[13px] uppercase tracking-[0.2em] text-white/45 whitespace-nowrap font-medium"
            >
              {item}
              <span className="w-1 h-1 rounded-full bg-[#ff6b35]/70" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <motion.button
        style={{ y: yCue }}
        onClick={() => scrollTo('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-20 sm:bottom-24 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-white/45 hover:text-white transition-colors"
        aria-label="Scroll to about"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-4 h-4" />
        </motion.span>
      </motion.button>
    </section>
  );
};

export default HeroSection;
