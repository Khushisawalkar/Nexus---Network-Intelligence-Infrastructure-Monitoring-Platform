import React from 'react';
import { motion } from 'framer-motion';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../data/constants';
import { FiAward, FiStar } from 'react-icons/fi';

const Experience = () => {
  return (
    <section id="experience" className="py-24 relative z-10 bg-beige-200/50 dark:bg-dark-card/30 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-space text-gray-900 dark:text-white mb-4">
            Experience & <span className="text-gradient">Achievements</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-sage-600 to-sage-500 dark:from-sage-500 dark:to-sage-300 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Achievements Timeline */}
          <div>
            <h3 className="text-2xl font-space font-semibold text-gray-900 dark:text-white mb-8 flex items-center">
              <FiStar className="text-sage-500 dark:text-sage-300 mr-3" />
              Extracurricular Excellence
            </h3>
            <div className="relative border-l border-beige-300 dark:border-white/10 ml-4 space-y-8">
              {ACHIEVEMENTS.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative pl-8 group"
                >
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-white dark:bg-dark-bg border-2 border-sage-600 dark:border-sage-500 group-hover:bg-sage-600 dark:group-hover:bg-sage-500 transition-colors duration-300"></div>
                  <div className="glass-card p-6 group-hover:-translate-y-1 transition-transform duration-300">
                    <h4 className="text-lg font-space font-bold text-gray-900 dark:text-white mb-2 group-hover:text-sage-500 dark:group-hover:text-sage-300 transition-colors">{item.title}</h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications & Leadership */}
          <div>
            <h3 className="text-2xl font-space font-semibold text-gray-900 dark:text-white mb-8 flex items-center">
              <FiAward className="text-sage-600 dark:text-sage-500 mr-3" />
              Certifications & Growth
            </h3>
            <div className="space-y-6">
              {CERTIFICATIONS.map((cert, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass p-5 rounded-xl border-l-4 border-l-sage-500 dark:border-l-sage-300 hover:bg-beige-100 dark:hover:bg-white/10 transition-colors flex items-start"
                >
                  <div className="flex-grow">
                    <p className="text-gray-800 dark:text-white font-medium">{cert}</p>
                  </div>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mt-12 glass-card p-8 bg-gradient-to-br from-sage-600/5 to-transparent dark:from-sage-500/10 border-sage-600/20 dark:border-sage-500/20"
              >
                <h4 className="text-xl font-space font-bold text-gray-900 dark:text-white mb-4">Leadership & Teamwork</h4>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm">
                  Whether leading a technical project or synchronizing a complex dance routine, I bring a focus on collaboration, adaptability, and high performance. My journey proves that creativity and engineering are not mutually exclusive—they enhance each other.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
