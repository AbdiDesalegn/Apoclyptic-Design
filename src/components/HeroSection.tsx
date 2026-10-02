'use client';
import { motion } from 'framer-motion';
import { Lock, ChevronDown } from 'lucide-react';
import { SOCIAL_LINKS } from '@/constants';
import { useTheme } from './theme/ThemeProvider';

const HeroSection = () => {
  const { theme } = useTheme();
  const isRetro = theme === 'retro';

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
    <section className="hero-modern flex items-center justify-center min-h-screen text-center px-6" id="hero">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-4xl"
      >
        <div className="text-sm font-medium text-gray-500 mb-6 tracking-wide">
          Hi, I&apos;m
        </div>
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-4">
          <span className="text-gradient">Abdi Desalegn</span>
        </h1>
        <p className="text-xl sm:text-2xl text-gray-600 mb-3">Developer / Research Enthusiast</p>
        <p className="text-gray-500 mb-8 text-lg">
          Building secure, intelligent full-stack apps and exploring the physics behind them.
        </p>

        <div className="flex justify-center gap-3 flex-wrap">
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            className="btn-primary"
          >
            View Projects
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            className="btn-secondary"
          >
            Contact Me
          </motion.a>
        </div>

        <div className="flex justify-center gap-5 mt-12">
          {SOCIAL_LINKS.map(({ Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.15, y: -3 }}
              className="text-gray-500 hover:text-orange-500 transition-colors"
              aria-label={label}
            >
              <Icon className="w-6 h-6" />
            </motion.a>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
