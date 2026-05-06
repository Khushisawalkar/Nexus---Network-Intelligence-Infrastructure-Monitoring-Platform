import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS } from '../data/constants';
import { FiGithub, FiExternalLink, FiX, FiActivity, FiCpu, FiDatabase, FiLayout, FiMonitor, FiCloud } from 'react-icons/fi';

const getProjectIcon = (title) => {
  const t = title.toLowerCase();
  if (t.includes('prediction') || t.includes('analytics') || t.includes('cloud')) return <FiCloud className="w-20 h-20 text-sage-500 opacity-60" />;
  if (t.includes('monitoring') || t.includes('tracker')) return <FiActivity className="w-20 h-20 text-sage-500 opacity-60" />;
  if (t.includes('hvac') || t.includes('power') || t.includes('arduino') || t.includes('embedded') || t.includes('hardware')) return <FiCpu className="w-20 h-20 text-sage-500 opacity-60" />;
  if (t.includes('management') || t.includes('workflow') || t.includes('attendance')) return <FiDatabase className="w-20 h-20 text-sage-500 opacity-60" />;
  if (t.includes('gui') || t.includes('game') || t.includes('tool') || t.includes('optimizer')) return <FiLayout className="w-20 h-20 text-sage-500 opacity-60" />;
  return <FiMonitor className="w-20 h-20 text-sage-500 opacity-60" />;
};

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-24 relative z-10 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-space text-gray-900 dark:text-white mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-sage-600 to-sage-400 dark:from-sage-500 dark:to-sage-300 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card group hover:-translate-y-2 transition-all duration-300 overflow-hidden flex flex-col h-full cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              <div className="h-48 bg-beige-200 dark:bg-dark-card relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-sage-600/10 to-sage-400/10 dark:from-sage-500/20 dark:to-sage-300/20 group-hover:scale-110 transition-transform duration-500"></div>
                
                {/* Large Project Icon */}
                <div className="z-10 transform group-hover:scale-110 group-hover:text-sage-600 dark:group-hover:text-sage-300 transition-all duration-500">
                  {getProjectIcon(project.title)}
                </div>

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 dark:bg-black/50 backdrop-blur-sm z-20">
                  <span className="px-6 py-2 rounded-full border border-white dark:border-sage-300 text-white dark:text-sage-300 font-medium shadow-lg">View Details</span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-space font-bold text-gray-900 dark:text-white mb-3 group-hover:text-sage-600 dark:group-hover:text-sage-300 transition-colors">{project.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3 flex-grow">{project.description}</p>
                <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-beige-200 dark:border-white/10">
                  {project.techStack.slice(0, 3).map((tech, techIdx) => (
                    <span key={techIdx} className="text-xs font-medium text-sage-600 dark:text-sage-500 bg-sage-600/10 dark:bg-sage-500/10 px-2 py-1 rounded">
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 3 && (
                    <span className="text-xs font-medium text-gray-500 px-2 py-1">+{project.techStack.length - 3}</span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 dark:bg-black/80 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white dark:bg-dark-bg border border-beige-200 dark:border-white/10 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="h-64 bg-beige-200 dark:bg-dark-card relative">
                <div className="absolute inset-0 bg-gradient-to-br from-sage-600/20 to-sage-500/20 dark:from-sage-500/30 dark:to-sage-300/30"></div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2 bg-white/50 dark:bg-black/50 text-gray-900 dark:text-white rounded-full hover:bg-white dark:hover:bg-black transition-colors shadow-sm"
                >
                  <FiX size={24} />
                </button>
              </div>
              <div className="p-8">
                <h3 className="text-3xl font-space font-bold text-gray-900 dark:text-white mb-4">{selectedProject.title}</h3>
                <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-6">{selectedProject.description}</p>
                
                <div className="mb-8">
                  <h4 className="text-sm font-space text-sage-600 dark:text-sage-300 uppercase tracking-widest mb-3 font-semibold">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.techStack.map((tech, techIdx) => (
                      <span key={techIdx} className="px-3 py-1 bg-beige-200 dark:bg-white/5 border border-beige-200 dark:border-white/10 rounded-full text-sm text-gray-700 dark:text-gray-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-black font-semibold rounded-full hover:bg-gray-700 dark:hover:bg-beige-300 transition-colors shadow-md"
                  >
                    <FiGithub size={20} />
                    <span>View Code</span>
                  </a>
                  <a
                    href={selectedProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-6 py-3 border border-sage-600 dark:border-sage-300 text-sage-600 dark:text-sage-300 font-semibold rounded-full hover:bg-sage-600/10 dark:hover:bg-sage-300/10 transition-colors"
                  >
                    <FiExternalLink size={20} />
                    <span>Live Demo</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
