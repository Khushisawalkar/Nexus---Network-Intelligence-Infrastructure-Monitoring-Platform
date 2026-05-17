import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiMapPin, FiSend } from 'react-icons/fi';
import { PERSONAL_INFO } from '../data/constants';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would connect to EmailJS or a backend
    alert('Message sent successfully!');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 relative z-10 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-space text-gray-900 dark:text-white mb-4">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-sage-600 to-sage-500 dark:from-sage-500 dark:to-sage-300 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h3 className="text-3xl font-space font-bold text-gray-900 dark:text-white mb-6">Let's build something together</h3>
            <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
              Whether you have a question, an internship opportunity, or just want to say hi, I'll try my best to get back to you!
            </p>
            
            <div className="space-y-6 mt-8">
              <div className="flex items-center space-x-4 text-gray-700 dark:text-gray-300">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-sage-500 dark:text-sage-300">
                  <FiMapPin size={24} />
                </div>
                <div>
                  <h4 className="text-sm font-space text-gray-500 uppercase tracking-wider">Location</h4>
                  <p className="font-medium text-lg text-gray-900 dark:text-white">{PERSONAL_INFO.location}</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 text-gray-700 dark:text-gray-300">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-sage-600 dark:text-sage-500">
                  <FiMail size={24} />
                </div>
                <div>
                  <h4 className="text-sm font-space text-gray-500 uppercase tracking-wider">Email</h4>
                  <p className="font-medium text-lg text-gray-900 dark:text-white">khushi27sawalkar@gmail.com</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="glass-card p-8 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-beige-100 dark:bg-dark-bg border border-beige-200 dark:border-white/10 rounded-lg px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:border-sage-500 dark:focus:border-sage-300 focus:ring-1 focus:ring-sage-500 dark:focus:ring-sage-300 transition-colors"
                  placeholder="Khushi Sawalkar"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-beige-100 dark:bg-dark-bg border border-beige-200 dark:border-white/10 rounded-lg px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:border-sage-500 dark:focus:border-sage-300 focus:ring-1 focus:ring-sage-500 dark:focus:ring-sage-300 transition-colors"
                  placeholder="khushi27sawalkar@gmail.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Message</label>
                <textarea
                  required
                  rows="4"
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-beige-100 dark:bg-dark-bg border border-beige-200 dark:border-white/10 rounded-lg px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:border-sage-500 dark:focus:border-sage-300 focus:ring-1 focus:ring-sage-500 dark:focus:ring-sage-300 transition-colors resize-none"
                  placeholder="Your message here..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full py-4 rounded-lg bg-gradient-to-r from-sage-600 to-sage-500 dark:from-sage-500 dark:to-sage-300 text-white font-bold text-lg hover-glow transition-all flex items-center justify-center space-x-2 group shadow-md"
              >
                <span>Send Message</span>
                <FiSend className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
