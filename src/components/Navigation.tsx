'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  Folder,
  Wrench,
  FileText,
  Mail,
  Settings,
  LogOut,
} from 'lucide-react';
import { NAVIGATION_ITEMS, SOCIAL_LINKS } from '@/constants';
import { useTheme } from './theme/ThemeProvider';
import ThemeToggle from './theme/ThemeToggle';

const Navigation = () => {
  const { theme } = useTheme();
  const isRetro = theme === 'retro';

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isStartMenuOpen, setIsStartMenuOpen] = useState(false);
  const startMenuRef = useRef<HTMLDivElement>(null);
  const [clock, setClock] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);

      // Scroll-spy: the last section whose top has passed the upper third.
      const probe = window.scrollY + window.innerHeight * 0.33;
      let current = '';
      NAVIGATION_ITEMS.forEach((item) => {
        const el = document.getElementById(item.toLowerCase());
        if (el && el.offsetTop <= probe) current = item.toLowerCase();
      });
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setClock(now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }));
    };
    updateClock();
    const t = setInterval(updateClock, 30000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (!isStartMenuOpen) return;
    const close = (e: MouseEvent) => {
      if (startMenuRef.current && !startMenuRef.current.contains(e.target as Node)) {
        setIsStartMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [isStartMenuOpen]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
    setIsStartMenuOpen(false);
  };

  const goto = (href: string, id?: string) => {
    if (href.startsWith('#')) {
      scrollTo(id || href.slice(1));
    } else {
      window.location.href = href;
    }
  };

  const handleLogo = () => scrollTo('hero');
  const handleAdmin = () => {
    setIsStartMenuOpen(false);
    window.location.href = '/admin';
  };
  const handleContact = () => scrollTo('contact');

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`retro-nav ${isRetro ? '' : 'modern'}`}
      aria-label="Primary navigation"
    >
      <div
        className={`nav-inner ${isRetro ? 'retro-taskbar' : 'modern-bar'}`}
        data-scrolled={isScrolled ? 'true' : 'false'}
      >
        <div className="nav-left">
          <motion.a
            href="#hero"
            onClick={(e) => { e.preventDefault(); handleLogo(); }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="logo"
            aria-label="Abdi Desalegn home"
          >
            <span className="logo-head">Abdi</span>
            <span className="logo-dot">.</span>
          </motion.a>

          {!isRetro && (
            <div className="nav-links">
              {NAVIGATION_ITEMS.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={(e) => { e.preventDefault(); goto(`#${item.toLowerCase()}`); }}
                  className="nav-link"
                  data-active={activeSection === item.toLowerCase() ? 'true' : 'false'}
                >
                  {item}
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="nav-right">
          <ThemeToggle />

          {!isRetro ? (
            <motion.a
              href="#contact"
              onClick={(e) => { e.preventDefault(); handleContact(); }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="modern-cta"
            >
              Let&apos;s Talk
            </motion.a>
          ) : (
            <div className="retro-clock" aria-live="polite">
              {clock}
            </div>
          )}

          <motion.button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            whileTap={{ scale: 0.95 }}
            className="mobile-toggle"
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </motion.button>
        </div>
      </div>

      {/* Retro start menu */}
      <AnimatePresence>
        {isRetro && isStartMenuOpen && (
          <motion.div
            ref={startMenuRef}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.12 }}
            className="start-anchor start-menu"
            role="menu"
          >
            <div className="start-banner">
              <span className="start-banner-text">Abdi Desalegn</span>
            </div>
            <ul className="start-items">
              <li><button onClick={() => goto('#', 'projects')}><Folder className="w-6 h-6" /><span>Browse Projects</span></button></li>
              <li><button onClick={() => goto('#', 'experience')}><Wrench className="w-6 h-6" /><span>Skills &amp; Experience</span></button></li>
              <li><button onClick={() => goto('#', 'certificates')}><FileText className="w-6 h-6" /><span>Documents</span></button></li>
              <li><button onClick={() => goto('#', 'contact')}><Mail className="w-6 h-6" /><span>Contact</span></button></li>
              <li className="start-divider" />
              <li><button onClick={handleAdmin}><Settings className="w-6 h-6" /><span>Admin Panel</span></button></li>
              <li className="start-divider" />
              <li className="start-shutdown"><button onClick={() => goto('#', 'contact')}><LogOut className="w-6 h-6" /><span>Shut Down&hellip;</span></button></li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="mobile-drawer"
          >
            <div className="mobile-drawer-inner">
              {NAVIGATION_ITEMS.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={(e) => { e.preventDefault(); goto(`#${item.toLowerCase()}`); }}
                  className="mobile-link"
                >
                  {item}
                </a>
              ))}
              <a href="#contact" onClick={(e) => { e.preventDefault(); handleContact(); }} className="mobile-link">Let&apos;s Talk</a>
              <a href="/admin" onClick={(e) => { e.preventDefault(); handleAdmin(); }} className="mobile-link">Admin</a>

              <div className="mobile-social">
                {SOCIAL_LINKS.map(({ Icon, href, label }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="mobile-social-link" aria-label={label}>
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navigation;
