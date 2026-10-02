'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Code, Folder } from 'lucide-react';
import Image from 'next/image';
import { PROJECTS, PROJECT_CATEGORIES } from '@/constants';
import { useTheme } from '@/components/theme/ThemeProvider';

const ProjectsSection = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const { theme } = useTheme();
  const isRetro = theme === 'retro';

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  if (isRetro) {
    return (
      <section
        id="projects"
        className="padretro-bg crt-wrap relative min-h-screen overflow-hidden font-terminal pt-28 pb-20 my-32"
      >
        <div className="crt-overlay absolute inset-0 pointer-events-none z-0"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 py-6">
          <div className="win-window win95-shadow w-full">
            <div className="win-titlebar flex items-center justify-between px-2 py-1">
              <div className="flex items-center gap-1.5">
                <span className="win95-inset inline-flex items-center justify-center w-4 h-4 text-[10px] font-bold">
                  +
                </span>
                <span className="win-title text-xs">PROJECTS.EXE</span>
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
                  File
                </button>
                <button className="btn-retro win95-inset px-1.5 py-0.5 text-[10px] font-bold">
                  View
                </button>
                <button className="btn-retro win95-inset px-1.5 py-0.5 text-[10px] font-bold">
                  Help
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5 p-1.5 mt-0.5">
                {PROJECT_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveFilter(cat)}
                    className={`btn-retro win95-inset px-2 py-0.5 text-[10px] font-bold ${
                      cat === activeFilter ? 'btn-retro-primary' : ''
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="win-body p-1.5 win95-shadow">
                {filteredProjects.map((project) => (
                  <motion.a
                    key={project.title}
                    href={project.github || project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-2 p-1.5 border-b border-[#808080] last:border-b-0 hover:bg-[#000080] hover:text-white transition-colors cursor-pointer group"
                  >
                    <Folder className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#000080] group-hover:text-white" />
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-bold truncate">{project.title}</p>
                      <p className="text-[10px] truncate opacity-80">{project.description}</p>
                      <div className="flex flex-wrap gap-1 mt-0.5">
                        {project.stack.slice(0, 3).map((tech) => (
                          <span key={tech} className="text-[9px] opacity-70">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <ExternalLink className="w-3 h-3 mt-0.5 flex-shrink-0 group-hover:text-white" />
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="text-[10px] px-2 py-1 text-right">
              {PROJECT_CATEGORIES.length} item(s)
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="aurora-light pt-32 pb-24 sm:pt-40 sm:pb-32 md:pt-48 md:pb-40 lg:pt-56 lg:pb-48 xl:pt-64 xl:pb-56 relative my-32 sm:my-40 md:my-48 lg:my-64 xl:my-72">
      <div className="aurora-orb aurora-orb--warm" aria-hidden="true" />
      <div className="aurora-orb aurora-orb--rose" aria-hidden="true" />
      <div className="center-section">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="section-header"
          >
            <span className="section-eyebrow">Selected Work</span>
            <h2 className="section-title">Featured Projects</h2>
            <div className="section-divider"></div>
            <p className="section-subtitle mb-12 sm:mb-16 md:mb-20">
              Explore my diverse portfolio spanning multiple domains
            </p>

            <div className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6 mt-8 sm:mt-10 md:mt-12">
              {PROJECT_CATEGORIES.map((category) => (
                <motion.button
                  key={category}
                  onClick={() => setActiveFilter(category)}
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className={`filter-btn ${activeFilter === category ? 'active' : ''}`}
                >
                  {category}
                </motion.button>
              ))}
            </div>
          </motion.div>

          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10 lg:gap-16"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="relative group cursor-pointer"
              >
                <div className="glass-card rounded-2xl sm:rounded-3xl overflow-hidden h-full flex flex-col border-2 border-transparent group-hover:border-orange-500 transition-all duration-300">
                  <div
                    className={`h-40 sm:h-48 md:h-56 relative overflow-hidden ${
                      project.image ? '' : `bg-gradient-to-br ${project.gradient}`
                    }`}
                  >
                    {project.image ? (
                      <>
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          className={`transition-transform duration-300 group-hover:scale-110 ${
                            project.title.toLowerCase().includes('baby') ||
                            project.title.toLowerCase().includes('mobile') ||
                            project.title.toLowerCase().includes('app')
                              ? 'object-contain bg-gray-50'
                              : 'object-cover'
                          }`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <motion.div
                          initial={{ scale: 1, rotate: 0 }}
                          whileHover={{ scale: 1.15, rotate: 5 }}
                          transition={{ duration: 0.3 }}
                          className="absolute top-4 right-4 z-10"
                        >
                          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/30">
                            <Code className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                          </div>
                        </motion.div>
                      </>
                    ) : (
                      <>
                        <motion.div
                          initial={{ scale: 1, rotate: 0 }}
                          whileHover={{ scale: 1.15, rotate: 5 }}
                          transition={{ duration: 0.3 }}
                          className="relative z-10 flex items-center justify-center h-full"
                        >
                          <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl flex items-center justify-center border border-white/20">
                            <Code className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-white" />
                          </div>
                        </motion.div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      </>
                    )}
                  </div>

                  <div className="p-5 sm:p-6 md:p-8 flex-1 flex flex-col">
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-4 sm:mb-5 text-black group-hover:text-orange-500 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm sm:text-base text-gray-600 mb-5 sm:mb-6 leading-relaxed flex-1">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 sm:gap-3 mb-5 sm:mb-6">
                      {project.stack.map((tech) => (
                        <span key={tech} className="tech-stack-btn">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-2 sm:gap-3 md:gap-4 pt-4 sm:pt-5 border-t-2 border-gray-100">
                      <motion.a
                        href={project.github}
                        whileHover={{ scale: 1.05, y: -2 }}
                        className="flex items-center gap-1 sm:gap-2 text-black hover:text-orange-500 transition-all duration-300 font-bold px-3 py-2 sm:px-4 sm:py-2 rounded-full hover:bg-orange-50 text-sm sm:text-base"
                      >
                        <Github className="w-3 h-3 sm:w-4 sm:h-4" />
                        Code
                      </motion.a>
                      <motion.a
                        href={project.demo}
                        whileHover={{ scale: 1.05, y: -2 }}
                        className="flex items-center gap-1 sm:gap-2 text-black hover:text-orange-500 transition-all duration-300 font-bold px-3 py-2 sm:px-4 sm:py-2 rounded-full hover:bg-orange-50 text-sm sm:text-base"
                      >
                        <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4" />
                        Demo
                      </motion.a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
