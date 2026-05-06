import React from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '../data/constants';

const About = () => {
  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-space text-gray-900 dark:text-white mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-sage-600 to-sage-500 dark:from-sage-500 dark:to-sage-300 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Story Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-space font-semibold text-gray-900 dark:text-white">The Engineering & Creative Blend</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
              {PERSONAL_INFO.shortIntro}
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
              Beyond the circuits and code, I am a competitive dancer and digital artist. Balancing high-pressure engineering academics with demanding creative pursuits has taught me discipline, teamwork, and the importance of synchronization—skills that translate perfectly into building robust software and beautiful, intuitive interfaces.
            </p>

            {/* Education Card */}
            <div className="glass-card p-6 mt-8 relative overflow-hidden group border-l-4 border-l-sage-600 dark:border-l-sage-500">
              <h4 className="text-xl font-space font-semibold text-gray-900 dark:text-white mb-2">Education</h4>
              <p className="text-sage-600 dark:text-sage-300 font-medium">{PERSONAL_INFO.education.degree}</p>
              <p className="text-gray-600 dark:text-gray-400 mt-1">{PERSONAL_INFO.education.minor}</p>
              <p className="text-gray-500 text-sm mt-2 font-medium">{PERSONAL_INFO.education.cgpa}</p>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 gap-6"
          >
            {PERSONAL_INFO.stats.map((stat, idx) => (
              <div key={idx} className="glass-card p-8 text-center group hover:-translate-y-2 transition-transform duration-300">
                <div className="text-4xl font-bold font-space text-transparent bg-clip-text bg-gradient-to-r from-gray-700 to-gray-500 dark:from-white dark:to-gray-400 group-hover:from-sage-600 group-hover:to-sage-500 dark:group-hover:from-sage-500 dark:group-hover:to-sage-300 transition-all duration-300 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 dark:text-gray-400 font-medium tracking-wide">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
