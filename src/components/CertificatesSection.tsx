'use client';

import { motion } from 'framer-motion';
import { CERTIFICATES } from '@/constants';
import { ExternalLink, Award } from 'lucide-react';
import { useTheme } from '@/components/theme/ThemeProvider';

const CertificatesSection = () => {
  const { theme } = useTheme();
  const isRetro = theme === 'retro';

  if (isRetro) {
    return (
      <section
        id="certificates"
        className="padretro-bg crt-wrap relative min-h-screen overflow-hidden font-terminal pt-28 pb-20 my-32"
      >
        <div className="crt-overlay absolute inset-0 pointer-events-none z-0"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 py-6">
          <div className="win-window win95-shadow w-full">
            <div className="win-titlebar flex items-center justify-between px-2 py-1">
              <div className="flex items-center gap-1.5">
                <Award className="w-4 h-4" />
                <span className="win-title text-xs">CERTIFICATES - Control Panel</span>
              </div>
              <div className="win-buttons flex gap-1">
                <span className="btn-retro win95-inset inline-flex items-center justify-center w-5 h-5 text-[10px]">
                  _
                </span>
                <span className="btn-retro win95-inset inline-flex items-center justify-center w-5 h-5 text-[10px]">
                  []
                </span>
                <span className="btn-retro win95-inset inline-flex items-center justify-center w-5 h-5 text-[10px] bg-[#ff0000] text-white">
                  X
                </span>
              </div>
            </div>

            <div className="win-body win95-inset mx-2 my-1 p-1">
              <div className="flex flex-wrap gap-1 px-1 pt-1">
                <button className="btn-retro win95-inset px-1.5 py-0.5 text-[10px] font-bold">
                  Settings
                </button>
                <button className="btn-retro win95-inset px-1.5 py-0.5 text-[10px] font-bold">
                  Help
                </button>
              </div>

              <div className="win-body p-1.5 win95-shadow mt-1">
                {CERTIFICATES.map((cert) => (
                  <motion.a
                    key={cert.title}
                    href={`https://${cert.url}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-2 p-1.5 border-b border-[#808080] last:border-b-0 hover:bg-[#000080] hover:text-white transition-colors cursor-pointer group"
                  >
                    <Award className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#000080] group-hover:text-white" />
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-bold truncate">{cert.title}</p>
                      <p className="text-[10px] crt-text truncate">{cert.issuer}</p>
                      <p className="text-[10px] truncate opacity-80">{cert.description}</p>
                    </div>
                    <ExternalLink className="w-3 h-3 mt-0.5 flex-shrink-0 group-hover:text-white" />
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="text-[10px] px-2 py-1 text-right">
              {CERTIFICATES.length} package(s) installed
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="certificates" className="aurora-light aurora-light--tight pt-32 pb-24 sm:pt-40 sm:pb-32 md:pt-48 md:pb-40 lg:pt-56 lg:pb-48 xl:pt-64 xl:pb-56 relative my-32 sm:my-40 md:my-48 lg:my-64 xl:my-72">
      <div className="aurora-orb aurora-orb--warm" aria-hidden="true" />
      <div className="center-section">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="section-header"
          >
            <span className="section-eyebrow">Credentials</span>
            <h2 className="section-title">Certificates</h2>
            <div className="section-divider"></div>
            <p className="section-subtitle">
              Professional certifications and specialized training
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
            {CERTIFICATES.map((cert, index) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="glass-card rounded-2xl sm:rounded-3xl p-6 sm:p-8 border-2 border-gray-100 hover:border-orange-500 transition-all group cursor-pointer h-full flex flex-col"
              >
                <div className="space-y-5 sm:space-y-6 flex-1 flex flex-col">
                  {/* Certificate Icon */}
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl sm:rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                      <Award className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                    <motion.a
                      href={`https://${cert.url}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-7 h-7 sm:w-8 sm:h-8 bg-gray-100 hover:bg-orange-500 rounded-full flex items-center justify-center transition-colors group-hover:bg-orange-500 shadow-sm"
                    >
                      <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4 text-gray-600 group-hover:text-white transition-colors" />
                    </motion.a>
                  </div>

                  {/* Certificate Content */}
                  <div className="space-y-4 sm:space-y-5 flex-1 flex flex-col">
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-black group-hover:text-orange-600 transition-colors leading-tight">
                      {cert.title}
                    </h3>

                    <div className="flex items-center gap-2">
                      <span className="text-sm sm:text-base text-orange-500 font-semibold bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
                        {cert.issuer}
                      </span>
                    </div>

                    <p className="text-gray-600 text-sm sm:text-base leading-relaxed group-hover:text-gray-800 transition-colors flex-1">
                      {cert.description}
                    </p>
                  </div>

                  {/* Hover Effect Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent rounded-2xl sm:rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default CertificatesSection;
