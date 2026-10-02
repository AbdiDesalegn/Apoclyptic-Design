'use client';

import { motion } from 'framer-motion';
import { Download, FileText, ArrowDown } from 'lucide-react';
import { SKILLS, INTERESTS } from '@/constants';
import { useTheme } from '@/components/theme/ThemeProvider';

const AboutSection = () => {
  const { theme } = useTheme();
  const isRetro = theme === 'retro';

  if (isRetro) {
    return (
      <section id="about" className="padretro-bg crt-wrap min-h-screen py-16 relative overflow-hidden font-terminal">
        <div className="crt-overlay absolute inset-0 pointer-events-none z-0"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-16 relative z-10 py-12">
          <div className="win-window win95-shadow w-full">
            <div className="win-titlebar flex items-center justify-between px-2 py-1">
              <div className="flex items-center gap-1.5">
                <span className="win95-inset inline-block w-4 h-4 text-center leading-4 text-[10px]">+</span>
                <span className="win-title text-xs font-bold">INV01 - About</span>
              </div>
              <div className="win-buttons flex gap-1">
                <span className="win-btn-control win95-inset w-5 h-5 text-[10px] flex items-center justify-center">_</span>
                <span className="win-btn-control win95-inset w-5 h-5 text-[10px] flex items-center justify-center">[ ]</span>
                <span className="win-btn-control win95-inset w-5 h-5 text-[10px] flex items-center justify-center bg-red-600 text-white">X</span>
              </div>
            </div>
            <div className="win-body p-0">
              <div className="win95-inset bg-silver p-4 mx-2 mt-2 mb-1">
                <div className="flex items-center gap-3 mb-3">
                  <div className="logo-logo logo-bevel win95-inset bg-silver w-10 h-10 flex items-center justify-center">
                    <FileText className="w-5 h-5 text-[#000080]" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-[#000080]">Core Expertise</h2>
                    <p className="text-[10px] text-black">5.25&quot; FLOPPY - DOUBLE SIDED</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-px bg-silver">
                  {SKILLS.map(({ Icon, label }) => (
                    <div key={label} className="win95-inset bg-silver px-2 py-1 flex items-center gap-1">
                      <Icon className="w-3 h-3 text-black" />
                      <span className="text-xs font-bold text-black">{label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="win95-inset bg-silver p-4 mx-2 mt-2 mb-1">
                <h3 className="text-sm font-bold text-[#000080] mb-2">My Interests</h3>
                <ul className="space-y-1">
                  {INTERESTS.map((interest) => (
                    <li key={interest} className="flex items-start gap-2 text-xs text-black">
                      <span className="text-[#000080] mt-0.5">*</span>
                      {interest}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex justify-center gap-2 py-3 mx-2">
                <a
                  href="/Abdi-Desalegn-Resume.pdf"
                  download="Abdi-Desalegn-Resume.pdf"
                  className="btn-retro win95-inset px-4 py-1 text-xs font-bold flex items-center gap-1"
                >
                  <Download className="w-3 h-3" /> Download
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="about" className="aurora-light pt-32 pb-24 sm:pt-40 sm:pb-32 md:pt-48 md:pb-40 lg:pt-56 lg:pb-48 xl:pt-64 xl:pb-56 relative my-32 sm:my-40 md:my-48 lg:my-64 xl:my-72">
      <div className="aurora-orb aurora-orb--warm" aria-hidden="true" />
      <div className="aurora-orb aurora-orb--rose" aria-hidden="true" />
      <motion.div className="center-section">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <span className="section-eyebrow">Profile</span>
          <h2 className="section-title">About Me</h2>
          <div className="section-divider"></div>
          <p className="section-subtitle">
            Passionate Computer Science and Engineering graduate with strong expertise in mobile development,
            MERN full-stack web development, and computational physics using machine learning tools.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 sm:gap-16 md:gap-20 lg:gap-24 xl:gap-40 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8 sm:space-y-10"
          >
            <div className="glass-card rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 lg:p-12 border-2 border-gray-100 hover:border-orange-500 transition-all">
              <h3 className="text-2xl sm:text-3xl font-bold mb-7 sm:mb-8 md:mb-10 text-center">Core Expertise</h3>
              <div className="grid grid-cols-2 gap-4 sm:gap-5 md:gap-6">
                {SKILLS.map(({ Icon, label, color }, index) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.08, y: -5 }}
                    className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 text-center cursor-pointer group border-2 border-gray-200 hover:border-orange-500 transition-all shadow-sm"
                  >
                    <div
                      className={`w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 mx-auto mb-3 sm:mb-4 md:mb-5 rounded-xl sm:rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all shadow-lg`}
                    >
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-white" />
                    </div>
                    <p className="font-bold text-gray-900 text-sm sm:text-base md:text-lg">{label}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8 sm:space-y-10"
          >
            <div className="glass-card rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 lg:p-12 border-2 border-gray-100 hover:border-orange-500 transition-all">
              <h3 className="text-2xl sm:text-3xl font-bold mb-7 sm:mb-8 md:mb-10 text-center">My Interests</h3>
              <ul className="space-y-5 sm:space-y-6">
                {INTERESTS.map((interest, index) => (
                  <motion.li
                    key={interest}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ x: 10 }}
                    className="flex items-start gap-4 sm:gap-5 group cursor-pointer bg-white rounded-lg sm:rounded-xl p-4 sm:p-5 border-2 border-transparent hover:border-orange-500 transition-all"
                  >
                    <div className="mt-1 sm:mt-1.5 w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-orange-500 group-hover:scale-150 flex-shrink-0 transition-transform"></div>
                    <span className="text-gray-700 text-sm sm:text-base md:text-lg group-hover:text-black transition-colors font-medium">
                      {interest}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 sm:mt-20 md:mt-24"
        >
          <div className="glass-card rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 lg:p-12 border-2 border-orange-500 bg-gradient-to-br from-orange-50 to-white relative overflow-hidden group">
            <div className="relative z-10 text-center">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3 }}
                className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300"
              >
                <FileText className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
              </motion.div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
                Ready to Learn More?
              </h3>
              <p className="text-gray-600 text-sm sm:text-base md:text-lg mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed">
                Download my detailed resume to explore my complete professional journey, technical expertise, and project portfolio.
              </p>
              <motion.a
                href="/Abdi-Desalegn-Resume.pdf"
                download="Abdi-Desalegn-Resume.pdf"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary px-3 py-1.5 sm:px-8 sm:py-4 text-xs sm:text-lg flex items-center gap-1 sm:gap-3 mx-auto w-fit font-semibold shadow-lg group-hover:shadow-xl transition-all duration-300"
              >
                <Download className="w-3 h-3 sm:w-6 sm:h-6" />
                Download Resume
                <ArrowDown className="w-3 h-3 sm:w-5 sm:h-5 group-hover:translate-y-1 transition-transform duration-300" />
              </motion.a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default AboutSection;
