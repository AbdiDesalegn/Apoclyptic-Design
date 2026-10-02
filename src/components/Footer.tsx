'use client';

import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { SOCIAL_LINKS } from '@/constants';
import { useTheme } from '@/components/theme/ThemeProvider';

const Footer = () => {
  const { theme } = useTheme();
  const isRetro = theme === 'retro';

  if (isRetro) {
    return (
      <footer className="padretro-bg font-terminal border-t-2 border-[#808080] mt-16 md:mt-32 py-6">
        <div className="max-w-3xl mx-auto px-4">
          <div className="win-body p-2">
            <p className="text-[11px] mb-1">
              C:\\WINDOWS&gt; <span className="crt-text">shutdown /s</span>
            </p>
            <p className="text-[11px] mb-2">
              Abdi.Desalegn Portfolio has shut down. <span className="crt-text">Safe to close window.</span>
            </p>
            <div className="win-body p-2 win95-shadow">
              <p className="text-[11px] font-bold">
                Abdi<span className="crt-text">.</span>
              </p>
              <p className="text-[10px] opacity-80 mt-0.5">
                Passionate about technology, physics, and creating innovative solutions that
                bridge the gap between science and software.
              </p>
              <div className="flex justify-center gap-1 mt-2 flex-wrap">
                {SOCIAL_LINKS.map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="btn-retro win95-inset w-6 h-6 inline-flex items-center justify-center"
                  >
                    <Icon className="w-3 h-3" />
                  </a>
                ))}
                <a
                  href="mailto:abdidesalegn00@gmail.com"
                  aria-label="Email"
                  className="btn-retro win95-inset w-6 h-6 inline-flex items-center justify-center"
                >
                  <Mail className="w-3 h-3" />
                </a>
              </div>
              <div className="text-center mt-2 pt-1 border-t border-[#808080]">
                <p className="text-[10px] opacity-70">
                  © {new Date().getFullYear()} Abdi Desalegn. Crafted with passion and precision.
                </p>
                <p className="text-[9px] opacity-60">
                  Built with Next.js, TypeScript, and Framer Motion
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="footer-card relative mt-24 md:mt-36 overflow-hidden">
      <div className="aurora-orb aurora-orb--warm" aria-hidden="true" />
      <div className="aurora-orb aurora-orb--rose" aria-hidden="true" />
      <div className="grain-overlay" aria-hidden="true" />

      <div className="center-section">
        <div className="relative z-10 w-full max-w-3xl mx-auto px-6 sm:px-8 py-16 sm:py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="mb-5"
          >
            <motion.a
              href="#hero"
              whileHover={{ scale: 1.05 }}
              className="inline-block text-[clamp(2rem,5vw,3rem)] font-bold tracking-tight leading-none"
            >
              <span className="text-white">Abdi</span>
              <span className="text-shine">.</span>
            </motion.a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="text-white/60 mb-9 sm:mb-11 text-sm sm:text-base leading-relaxed max-w-xl mx-auto font-light"
          >
            Passionate about technology, physics, and creating innovative solutions that
            bridge the gap between science and software.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="flex justify-center gap-2.5 sm:gap-3 mb-10 sm:mb-12 flex-wrap"
          >
            {SOCIAL_LINKS.map(({ Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -4 }}
                className="footer-social-btn card-dark w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center"
                aria-label={label}
              >
                <Icon className="w-5 h-5" />
              </motion.a>
            ))}
            <motion.a
              href="mailto:abdidesalegn00@gmail.com"
              whileHover={{ scale: 1.1, y: -4 }}
              className="footer-social-btn card-dark w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.36 }}
            viewport={{ once: true }}
          >
            <div className="hairline mb-5" />
            <p className="text-white/45 text-xs sm:text-sm font-medium">
              © {new Date().getFullYear()} Abdi Desalegn. Crafted with passion and precision.
            </p>
            <p className="text-white/28 text-xs mt-1.5">
              Built with Next.js, TypeScript, and Framer Motion
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
