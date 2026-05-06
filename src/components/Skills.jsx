import React from 'react';
import { motion } from 'framer-motion';
import { SKILLS_CATEGORIES } from '../data/constants';

const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="skills" className="py-24 relative z-10 bg-beige-100 dark:bg-dark-card/50 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-space text-gray-900 dark:text-white mb-4">
            Technical <span className="text-gradient">Arsenal</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-sage-600 to-sage-500 dark:from-sage-500 dark:to-sage-300 mx-auto rounded-full"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 gap-8"
        >
          {SKILLS_CATEGORIES.map((category, idx) => (
            <motion.div key={idx} variants={itemVariants} className="glass-card p-8 group hover:border-sage-600/50 dark:hover:border-sage-500/50 transition-colors duration-500">
              <h3 className="text-2xl font-space font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
                <span className="w-2 h-8 bg-sage-500 dark:bg-sage-300 rounded-full mr-3 group-hover:bg-sage-600 dark:group-hover:bg-sage-500 transition-colors duration-300"></span>
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIdx) => (
                  <span
                    key={skillIdx}
                    className="px-4 py-2 rounded-full glass text-gray-700 dark:text-gray-300 text-sm font-medium hover:text-white dark:hover:text-white hover:bg-gradient-to-r hover:from-sage-600 hover:to-sage-500 dark:hover:from-sage-500/80 dark:hover:to-sage-300/80 transition-all duration-300 cursor-default hover:scale-105"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
