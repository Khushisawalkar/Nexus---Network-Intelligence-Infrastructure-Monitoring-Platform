import React from 'react';
import { FiHeart } from 'react-icons/fi';
import { PERSONAL_INFO } from '../data/constants';

const Footer = () => {
  return (
    <footer className="relative z-10 border-t border-beige-200 dark:border-white/10 bg-white dark:bg-dark-bg pt-12 pb-8 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col items-center">
        <div className="text-3xl font-bold font-space text-gradient mb-6">KS.</div>
        
        <p className="text-gray-600 dark:text-gray-400 text-center mb-8 max-w-xl">
          "Engineering Ideas Into Reality. Code • Create • Innovate"
        </p>
        
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <span>Built with</span>
          <FiHeart className="text-sage-600 dark:text-sage-500" />
          <span>by {PERSONAL_INFO.name} &copy; {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
