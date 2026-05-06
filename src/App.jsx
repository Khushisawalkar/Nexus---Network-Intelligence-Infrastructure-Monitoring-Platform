import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [loading, setLoading] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [theme, setTheme] = useState('dark');

  // Theme toggle logic
  useEffect(() => {
    // Check local storage or system preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme) {
      setTheme(savedTheme);
    } else if (prefersDark) {
      setTheme('dark');
    } else {
      setTheme('light');
    }
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 2000);

    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', updateMousePosition);
    return () => window.removeEventListener('mousemove', updateMousePosition);
  }, []);

  return (
    <div className="min-h-screen overflow-hidden relative transition-colors duration-500">
      {/* Global Artistic Background Mesh */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="artistic-blob bg-sage-300 dark:bg-sage-500 w-[500px] h-[500px] top-[-10%] left-[-10%]"></div>
        <div className="artistic-blob bg-beige-300 dark:bg-sage-300 w-[600px] h-[600px] top-[40%] right-[-20%] animation-delay-2000"></div>
        <div className="artistic-blob bg-sage-400 dark:bg-sage-600 w-[400px] h-[400px] bottom-[-10%] left-[20%] animation-delay-4000"></div>
      </div>

      {/* Custom Cursor Glow */}
      <div 
        className="fixed w-[600px] h-[600px] rounded-full pointer-events-none z-0 transform -translate-x-1/2 -translate-y-1/2 hidden md:block"
        style={{
          background: theme === 'dark' 
            ? 'radial-gradient(circle, rgba(132, 169, 140, 0.05) 0%, rgba(0, 0, 0, 0) 70%)'
            : 'radial-gradient(circle, rgba(82, 121, 111, 0.03) 0%, rgba(255, 255, 255, 0) 70%)',
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
          transition: 'transform 0.1s ease-out'
        }}
      ></div>

      <AnimatePresence>
        {loading ? (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white dark:bg-dark-bg transition-colors duration-500"
          >
            <div className="w-24 h-24 border-t-2 border-sage-600 dark:border-sage-300 border-r-2 border-r-sage-500 dark:border-r-sage-500 rounded-full animate-spin"></div>
            <h2 className="mt-8 font-space text-2xl font-bold tracking-widest text-gradient">INITIALIZING</h2>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="relative z-10"
          >
            <Navbar theme={theme} toggleTheme={toggleTheme} />
            <main>
              <Hero />
              <About />
              <Skills />
              <Projects />
              <Experience />
              <Contact />
            </main>
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
