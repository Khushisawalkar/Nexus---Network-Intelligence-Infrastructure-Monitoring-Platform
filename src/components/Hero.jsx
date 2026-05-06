import React from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { PERSONAL_INFO } from '../data/constants';
import { FiDownload, FiArrowRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { Link } from 'react-scroll';

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20">
      
      {/* Background Artistic Elements (Digital Art Vibe) */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sage-300 dark:bg-sage-500/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] opacity-60 animate-blob"></div>
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-beige-300 dark:bg-sage-300/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] opacity-60 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-32 left-1/2 w-96 h-96 bg-sage-400 dark:bg-sage-500/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] opacity-60 animate-blob animation-delay-4000"></div>

      <div className="max-w-5xl mx-auto px-6 lg:px-8 relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center space-y-6 w-full"
        >
          <p className="text-sage-600 dark:text-sage-300 font-space tracking-[0.3em] uppercase text-sm md:text-base font-semibold">
            Digital Artist • Creative Engineer
          </p>
          
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold font-space text-gray-900 dark:text-white leading-tight tracking-tighter">
            {PERSONAL_INFO.name}
          </h1>
          
          <div className="h-16 text-2xl md:text-4xl text-gray-700 dark:text-gray-300 font-medium mt-4">
            <TypeAnimation
              sequence={[
                'Electronics & Telecommunication Engineer',
                1000,
                'AI & Software Developer',
                1000,
                'Embedded Systems Enthusiast',
                1000,
                'Creative Performer',
                1000
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="text-gradient font-bold"
            />
          </div>
          
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl leading-relaxed text-lg md:text-xl mt-6">
            Building Technology With Creativity. I blend software development, embedded systems, machine learning, and performance arts to create impactful, real-world solutions.
          </p>

          <div className="flex flex-wrap justify-center gap-6 pt-10">
            <Link
              to="projects"
              smooth={true}
              duration={500}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-sage-600 to-sage-500 dark:from-sage-500 dark:to-sage-300 text-white font-semibold hover-glow flex items-center space-x-2 transition-all cursor-pointer shadow-lg"
            >
              <span>View Projects</span>
              <FiArrowRight />
            </Link>
            <a
              href="#"
              className="px-8 py-4 rounded-full glass text-gray-900 dark:text-white font-semibold hover:bg-beige-200 dark:hover:bg-white/10 transition-all flex items-center space-x-2"
            >
              <span>Download Resume</span>
              <FiDownload />
            </a>
          </div>

          <div className="flex space-x-8 pt-12">
            {[
              { icon: <FiGithub size={28} />, href: "https://github.com/Khushisawalkar" },
              { icon: <FiLinkedin size={28} />, href: "https://www.linkedin.com/in/khushi-sawalkar/" },
              { icon: <FiMail size={28} />, href: "mailto:contact.khushi@example.com" }
            ].map((social, idx) => (
              <a
                key={idx}
                href={social.href}
                className="text-gray-500 dark:text-gray-400 hover:text-sage-600 dark:hover:text-sage-300 hover:-translate-y-1 transition-all duration-300"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-500 dark:text-gray-500"
      >
        <Link to="about" smooth={true} duration={500} className="cursor-pointer flex flex-col items-center">
          <span className="text-xs uppercase tracking-widest mb-2 font-space font-medium">Explore</span>
          <div className="w-5 h-8 border-2 border-gray-400 dark:border-gray-500 rounded-full flex justify-center p-1">
            <motion.div className="w-1 h-2 bg-gray-400 dark:bg-beige-1000 rounded-full" />
          </div>
        </Link>
      </motion.div>
    </section>
  );
};

export default Hero;
